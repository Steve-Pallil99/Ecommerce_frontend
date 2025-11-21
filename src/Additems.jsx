import React, { useState } from "react";
import axios from "axios";
import { Button, Form, Container } from "react-bootstrap";

function Additems() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:3000/additem", { name, price:Number(price) },
    {headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}})
      .then(() => {
        alert("Item added successfully!");
        setName("");
         setPrice("");
        })
      .catch(() => {
        alert("Error adding item!");
      });
  };

   return (
    <Container style={{ maxWidth: "400px", marginTop: "50px" }}>
      <h3 className="text-center mb-3">Add Item</h3>
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Item Name</Form.Label>
          <Form.Control type="text"  placeholder="Enter name" value={name}  onChange={(e) => setName(e.target.value)} required/>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control type="number" placeholder="Enter price" value={price} onChange={(e) => setPrice(e.target.value)} required/>
        </Form.Group>

        <div className="text-center">
          <Button variant="primary" type="submit">Submit</Button>
        </div>
      </Form>
    </Container>
  );
}

export default Additems;
