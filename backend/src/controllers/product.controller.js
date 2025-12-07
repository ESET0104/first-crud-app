import { Product } from "../models/product.model.js"
import { faker } from "@faker-js/faker";

const viewProducts = async(req,res) => {
    try{
        const products = await Product.find()
        res.status(200).json(products)
    }catch(error){
        res.status(500).json({message: "Internal server error", error: error.message})
    }
}

const addProduct = async(req,res) => {
    try{
        const {productName, description, stock, price} = req.body
        if(!productName | !description | !stock | !price){
            return res.status(400).json({message: "All fields are important"})
        }

        const existing = await Product.findOne({productName: productName});
        if(existing){
            return res.status(400).json({message: "product already exists"});
        }

        const product = await Product.create({
            productName,
            description,
            stock,
            price
        })

        res.status(201).json({
            message: "product added successfully",
            product
        })
    }catch(error){
        res.status(500).json({message: "Internal server error", error: error.message})
    }
}

const updateProduct = async (req,res) => {
    try{
        if(Object.keys(req.body).length === 0){
            return res.status(400).json({
                message: "no data provided for update"
            })
        }

        const product = await Product.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!product){
            return res.status(404).json({
                message: "no product found"
            })
        }
        
        res.status(200).json({
            message: "product updated successfully", product
        })

    }catch(error){
        res.status(500).json({message: "Internal server error", error: error.message})
    }
}

const deleteProduct = async(req,res) => {
    try{
        const deleted = await Product.findByIdAndDelete(req.params.id)
        if(!deleted){
            res.status(404).json({
                message: "product not found"
            })
        }

        res.status(200).json({
            message: "product successfully deleted"
        })

    }catch(error){
        res.status(500).json({
            message: "Internal server error",
            error
        })
    }
}

const seedProducts = async (req, res) => {
  try {
    const products = [];

    for (let i = 0; i < 20; i++) {
      products.push({
        productName: faker.commerce.productName().slice(0, 50),
        description: faker.commerce.productDescription().slice(0, 50),
        stock: faker.number.int({ min: 1, max: 100 }),
        price: Number(faker.commerce.price({ min: 10, max: 1000 })),
      });
    }

    await Product.insertMany(products);

    res.status(201).json({
      message: "20 products seeded successfully",
      count: products.length,
    });

  } catch (error) {
    console.error("Seeding error:", error);
    res.status(500).json({ message: "Failed to seed products", error });
  }
};

export {
    viewProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    seedProducts
}