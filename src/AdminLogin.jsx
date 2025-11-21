import React, { useState } from 'react';
import { Form, Button, Alert, Container, Placeholder } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from "react-router";

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const passwordRegex = /(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!passwordRegex.test(password)) {
      setError('Invalid password format');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://localhost:3000/AdminLogin", {
        username: email,
        password: password,
      });

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);

        navigate("/PerformingItems");
      } else {
        setError("Login failed");
      }
    } catch (err) {
      setError("Server error");
    }

    setLoading(false);
  };

  return (
    <Container className="mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-4">Admin Login</h3>

      <Form onSubmit={handleSubmit}>
  
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control  type="text"  placeholder="Enter email"  value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading}/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control  type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} disabled={loading} />
        </Form.Group>

        {error && <Alert variant="danger">{error}</Alert>}

        <div className="d-grid">
          <Button type="submit" disabled={loading}> {loading ? "Logging in..." : "Login"}</Button>
        </div>
      </Form>
    </Container>
  );
};

export default AdminLogin;
