import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';

function ManageItems() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No admin token found. Please log in first.');
          return;
        }

        const response = await axios.get('http://localhost:3000/ManageItems', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setItems(response.data);
      } catch (err) {
        setError('Failed to fetch items. ' + (err.response?.data || err.message));
      }
    };

    fetchItems();
  }, []);

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Manage Items</h2>

      {error && <p className="text-danger text-center">{error}</p>}

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Item Name</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Price</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.stock}</td>
                <td>${item.price}</td>
                <td>
                  <Button variant="info" size="sm" className="me-2">View</Button>
                  <Button variant="danger" size="sm">Delete</Button>
                </td>
              </tr>
            ))
          ) : (
            <tr><td colSpan="6" className="text-center">No items available.</td></tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
}

export default ManageItems;