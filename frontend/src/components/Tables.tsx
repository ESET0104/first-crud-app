import { useEffect, useState } from 'react';
import { Table, Loader, ScrollArea } from '@mantine/core';
import axios from 'axios';
import type {User}from '../interfaces/User'
import classes from './Tables.module.css'
import cx from 'clsx';
import type {Post} from '../interfaces/Post'

const fetchUsers = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users');
  return response.data;
};

const fetchPosts = async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
  return response.data;
};

function Tables() {
  const [pdata, setPdata] = useState<Post[]>([]);
  const [udata, setUdata] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [selected, setSelected] = useState('');

  
  const fetchData = async (type: string) => {
    setLoading(true);
    try {
      let response;
      if (type === 'users') {
        response = await fetchUsers();
        setUdata(response);
      } else if (type === 'posts') {
        response = await fetchPosts();
        setPdata(response);
      }
      setSelected(type);
      setLoading(false);
      console.log(response.data)
    } catch (error) {
      console.error("Error fetching data", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData('users');
  }, []);

  if (loading) return <Loader size="xl" variant="dots" />;

  const rows = selected === 'users' 
    ? udata.map((user) => (
        <Table.Tr key={user.id}>
          <Table.Td>{user.id}</Table.Td>
          <Table.Td>{user.name}</Table.Td>
          <Table.Td>{user.email}</Table.Td>
        </Table.Tr>
      )) 
    : pdata.map((post) => (
        <Table.Tr key={post.id}>
          <Table.Td>{post.userId}</Table.Td>
          <Table.Td>{post.title}</Table.Td>
          <Table.Td>{post.body}</Table.Td>
        </Table.Tr>
      ));

  
  const handleButtonClick = (type: string) => {
    if (type !== selected) {
      fetchData(type);  
    }
  };

  return (
    <div className={classes.box}>
        <div className={classes.top}>
            <h2>Select your required Data</h2>
            <div>
                <button className={selected === 'users' ? classes.active : classes.button} onClick={() => handleButtonClick('users')} >Users</button>
                <button className={selected === 'posts' ? classes.active : classes.button} onClick={() => handleButtonClick('posts')} >Posts</button>
            </div>
        </div>
        <ScrollArea h={700} onScrollPositionChange={({ y }) => setScrolled(y !== 0)}>
        <Table miw={700}>
            <Table.Thead className={cx(classes.header, { [classes.scrolled]: scrolled })}>
            <Table.Tr>
              {selected === 'users' ? (
                <>
                  <Table.Th>ID</Table.Th>
                  <Table.Th>Name</Table.Th>
                  <Table.Th>Email</Table.Th>
                </>
                ) : 
                (
                <>
                  <Table.Th>User ID</Table.Th>
                  <Table.Th>Title</Table.Th>
                  <Table.Th>Body</Table.Th>
                </>
                )}
            </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
        </Table>
        </ScrollArea>
    </div>
    
  );
};

export default Tables;
