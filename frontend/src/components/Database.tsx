import { useEffect, useState } from 'react';
import { Table, Loader, ScrollArea, Button, Modal, TextInput, NumberInput, Group, Text } from '@mantine/core';
import axios from 'axios';
import classes from './Tables.module.css';
import cx from 'clsx';
import type { Product } from '../interfaces/Product';
import { IconNotebook } from '@tabler/icons-react';

const fetchProducts = async () => {
  const response = await axios.get('http://localhost:4000/api/products/view');
  return response.data;
};

function ProductsTable() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  const [addOpened, setAddOpened] = useState(false);
  const [editOpened, setEditOpened] = useState(false);
  const [deleteOpened, setDeleteOpened] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [form, setForm] = useState({
    productName: '',
    description: '',
    stock: 0,
    price: 0,
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await fetchProducts();
      const transformed = data.map((p: any) => ({
        ...p,
        _id: p._id,
      }));
      setProducts(transformed);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching products', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const openAddModal = () => {
    setForm({
      productName: "",
      description: "",
      stock: 0,
      price: 0,
    });
    setSelectedProduct(null);
    setAddOpened(true);
  };

  const handleAddProduct = async () => {
  try {
    const response = await axios.post("http://localhost:4000/api/products/add", form);
    const savedProduct = response.data.product;
    setProducts(prev => [...prev, savedProduct]);
    setAddOpened(false);
  } catch (err) {
    console.error("ADD ERROR:", err);
  }
};

  const openEditModal = (product: Product) => {
    setSelectedProduct(product);
    setForm({
      productName: product.productName,
      description: product.description,
      stock: product.stock,
      price: product.price,
    });
    setEditOpened(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedProduct) return;

    try {
      const response = await axios.patch(
        `http://localhost:4000/api/products/update/${selectedProduct._id}`, form);
      const updated = response.data;
      setProducts(products.map(p => (p._id === updated._id ? updated : p)));
      setEditOpened(false);
    } catch (err) {
      console.error(err);
    }
  };

  const openDeleteModal = (product: Product) => {
    setSelectedProduct(product);
    setDeleteOpened(true);
  };

  const handleDelete = async () => {
    if (!selectedProduct) return;
    try {
      await axios.delete(
        `http://localhost:4000/api/products/delete/${selectedProduct._id}`
      );
      setProducts(products.filter(p => p._id !== selectedProduct._id));
      setDeleteOpened(false);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <Loader size="xl" variant="dots" style={{ display: 'block', margin: '50px auto' }} />
    );

  const rows = products.map(product => (
    <Table.Tr key={product._id}>
      <Table.Td>{product.productName}</Table.Td>
      <Table.Td>{product.description}</Table.Td>
      <Table.Td>{product.stock}</Table.Td>
      <Table.Td>{product.price}</Table.Td>
      <Table.Td>
        <Group>
          <Button size="xs" variant="light" onClick={() => openEditModal(product)}>
            Update
          </Button>
          <Button size="xs" color="red" variant="light" onClick={() => openDeleteModal(product)}>
            Delete
          </Button>
        </Group>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <div className={classes.box}>
      <Button
        onClick={openAddModal}
        radius="xl"
        size="xl"
        style={{
          position: "fixed",
          bottom: "30px",
          right: "30px",
          height: "60px",
          width: "60px",
          borderRadius: "50%",
          padding: 0,
          paddingBottom: "8px",
          fontSize: "32px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        +
      </Button>

      <div className={classes.title}>
        <IconNotebook className={classes.linkIcon} stroke={1.5} size={40} />
        <span style={{ fontSize: '40px' }}>Product Catalog</span>
      </div>

      <ScrollArea h={700} onScrollPositionChange={({ y }) => setScrolled(y !== 0)}>
        <Table miw={700}>
          <Table.Thead className={cx(classes.header, { [classes.scrolled]: scrolled })}>
            <Table.Tr>
              <Table.Th>Product Name</Table.Th>
              <Table.Th>Description</Table.Th>
              <Table.Th>Stock</Table.Th>
              <Table.Th>Price</Table.Th>
              <Table.Th>Actions</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </ScrollArea>

      <Modal opened={addOpened} onClose={() => setAddOpened(false)} title="Add Product" centered>
        <TextInput
          label="Product Name"
          value={form.productName}
          onChange={(e) => setForm({ ...form, productName: e.target.value })}
          mb="md"
        />
        <TextInput
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          mb="md"
        />
        <NumberInput
          label="Stock"
          value={form.stock}
          onChange={(value) => setForm({ ...form, stock: Number(value) || 0 })}
          mb="md"
        />
        <NumberInput
          label="Price"
          value={form.price}
          onChange={(value) => setForm({ ...form, price: Number(value) || 0 })}
          mb="md"
        />

        <Group justify="flex-end" mt="md">
          <Button onClick={handleAddProduct}>Add</Button>
          <Button variant="light" color="gray" onClick={() => setAddOpened(false)}>
            Cancel
          </Button>
        </Group>
      </Modal>

      <Modal opened={editOpened} onClose={() => setEditOpened(false)} title="Edit Product" centered>
        <TextInput
          label="Product Name"
          value={form.productName}
          onChange={(e) => setForm({ ...form, productName: e.target.value })}
          mb="md"
        />
        <TextInput
          label="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          mb="md"
        />
        <NumberInput
          label="Stock"
          value={form.stock}
          onChange={(value) => setForm({ ...form, stock: Number(value) || 0 })}
          mb="md"
        />
        <NumberInput
          label="Price"
          value={form.price}
          onChange={(value) => setForm({ ...form, price: Number(value) || 0 })}
          mb="md"
        />

        <Group justify="flex-end" mt="md">
          <Button onClick={handleSaveEdit}>Save</Button>
          <Button variant="light" color="gray" onClick={() => setEditOpened(false)}>
            Cancel
          </Button>
        </Group>
      </Modal>

      <Modal
        opened={deleteOpened}
        onClose={() => setDeleteOpened(false)}
        title="Confirm Delete"
        centered
      >
        <Text mb="md">
          Are you sure you want to delete <b>{selectedProduct?.productName}</b>?
        </Text>
        <Group justify="flex-end">
          <Button color="red" onClick={handleDelete}>
            Delete
          </Button>
          <Button variant="light" color="gray" onClick={() => setDeleteOpened(false)}>
            Cancel
          </Button>
        </Group>
      </Modal>
    </div>
  );
}

export default ProductsTable;
