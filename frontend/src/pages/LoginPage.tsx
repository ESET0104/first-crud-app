import { useNavigate } from 'react-router-dom';
import {
  Paper,
  TextInput,
  PasswordInput,
  Checkbox,
  Group,
  Button,
  Anchor,
  Text,
  Modal
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useToggle } from '@mantine/hooks';
import '../App.css';
import { useState } from 'react';
import axios from 'axios';

type AuthPageProps = {
  onLogin: () => void;
};

export default function AuthPage({ onLogin }: AuthPageProps) {
  const navigate = useNavigate();
  const [type, toggle] = useToggle(['login', 'register']);
  const [modalOpened, setModalOpened] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const form = useForm({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      address: '',
      terms: false,
    },

    validate: {
      username: (value) =>
        type === 'register' && value.trim().length < 3
          ? 'Name must be at least 3 characters'
          : null,

      email: (value) =>
        !/^\S+@\S+$/.test(value) ? "Invalid email format" : null,

      password: (value) =>
        value.length < 6 ? 'Password must be at least 6 characters' : null,

      confirmPassword: (value, values) =>
        type === 'register' && value !== values.password
          ? 'Passwords do not match'
          : null,
        
      address: (value) =>
        type === "register" && value.trim().length < 3
        ? "Address must be at least 3 characters"
        : null,
    },
  });

  const handleLogin = async (values: any) => {
  try {
    const response = await axios.post("http://localhost:4000/api/users/login", {
      email: values.email,
      password: values.password,
    });

    if (response.data.user) {
      onLogin();
      navigate('/Dashboard');
    } else {
      setModalMessage("Invalid Email or password");
      setModalOpened(true);
      console.log("Login response:", response.data);
    }

  } catch (error: any) {
    console.log(error);

    setModalMessage("Something went wrong");
    setModalOpened(true);
  }
};


const handleRegister = async (values: any) => {
  try {
    const response = await axios.post("http://localhost:4000/api/users/register", {
      username: values.username,
      email: values.email,
      password: values.password,
      address: values.address
    });

    if (response.data.success) {
      setModalMessage("Registration successful! Please login.");
      setModalOpened(true);
      toggle();
    } else {
      setModalMessage(response.data.message || "Registration failed");
      setModalOpened(true);
    }

  } catch (error: any) {
    setModalMessage(error.response?.data?.message || "Something went wrong");
    setModalOpened(true);
  }
};

  const handleSubmit = (values: any) => {
    if (type === 'login') handleLogin(values);
    else handleRegister(values);
  };

  return (
    <div className="block">
      <Paper
        className="form-block"
        radius="md"
        p="lg"
        withBorder
        shadow="xl"
        style={{
          background: 'rgba(245, 245, 220, 0.85)',
          width: 400,
        }}
      >
        <Text size="30px" fw={600} ta="center" mb={0}>
          Welcome to My Page!
        </Text>

        <Text size="35px" fw={700} ta="center" my="md">
          {type === 'login' ? 'Login' : 'Register'}
        </Text>

        <form onSubmit={form.onSubmit(handleSubmit)} style={{ width: '100%' }}>
          {type === 'register' && (
            <div className="box">
              <TextInput
                label="Username"
                placeholder="Enter your name"
                {...form.getInputProps('username')}
                radius="md"
              />
            </div>
          )}

          
          {type === 'register' && (
            <div className="box">
              <TextInput
                label="Email"
                placeholder="your@email.com"
                {...form.getInputProps('email')}
                radius="md"
                required
              />
            </div>
          )}

          
          {type === 'login' && (
            <div className="box">
              <TextInput
                label="Email"
                placeholder="Enter Email"
                {...form.getInputProps('email')}
                radius="md"
                required
              />
            </div>
          )}

          <div className="box">
            <PasswordInput
              label="Password"
              placeholder="Enter password"
              {...form.getInputProps('password')}
              radius="md"
              required
            />
          </div>

          {type === 'register' && (
            <div className="box">
              <PasswordInput
                label="Confirm Password"
                placeholder="Re-enter password"
                {...form.getInputProps('confirmPassword')}
                radius="md"
                required
              />
            </div>
          )}

          {type === 'register' && (
            <div className="box">
              <TextInput
                label="Address"
                placeholder="Enter your City"
                {...form.getInputProps('address')}
                radius="md"
                required
              />
            </div>
          )}

          {type === 'login' && (
            <Group justify="space-between" mt="xs" mb="md">
              <Checkbox label="Remember Me" />
              <Anchor href="#" size="sm">
                Forgot Password?
              </Anchor>
            </Group>
          )}

          {type === 'register' && (
            <Checkbox
              mt="xs"
              label="I accept the terms & conditions"
              {...form.getInputProps('terms', { type: 'checkbox' })}
            />
          )}

          <Group justify="center" mt="xl">
            <Button type="submit" radius="md" size="md">
              {type === 'login' ? 'Login' : 'Register'}
            </Button>
          </Group>
        </form>

        <Group justify="center" mt="md">
          <Anchor
            component="button"
            type="button"
            onClick={() => {toggle(); form.reset();}}
            size="sm"
          >
            {type === 'login'
              ? "New user? Create an account"
              : 'Already registered? Login'}
          </Anchor>
        </Group>
      </Paper>
      <Modal
        opened={modalOpened}
        onClose={() => setModalOpened(false)}
        title={type === "login" ? "Login Error" : "Registration Error"}
        centered
      >
        <Text>{modalMessage}</Text>
        <Button fullWidth mt="md" onClick={() => setModalOpened(false)}>
          Close
        </Button>
      </Modal>
    </div>
  );
}
