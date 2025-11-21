import React, { useState,useEffect } from "react";
import axios from 'axios';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Items() {
  const [data,setdata]=useState([]);
  useEffect(()=>{
    axios.get('http://localhost:3000/viewitems').then((res)=>{
      setdata(res.data);
    })
  },[])
  return (
    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
     {data.map(((item)=>{

      return( <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="" />
        <Card.Body>
          <Card.Title>Name:{item.name}</Card.Title>
          <Card.Text>Price:{item.price}</Card.Text>
          <Button variant="primary">Buy Now</Button>
        </Card.Body>
      </Card>)
     }))}
     
      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="" />
        <Card.Body>
          <Card.Title>Ice Cream</Card.Title>
          <Card.Text>Price: ₹30</Card.Text>
          <Button variant="success">Buy Now</Button>
        </Card.Body>
      </Card>

      <Card style={{ width: '18rem' }}>
        <Card.Img variant="top" src="" />
        <Card.Body>
          <Card.Title>Notebook</Card.Title>
          <Card.Text>Price: ₹50</Card.Text>
          <Button variant="warning">Buy Now</Button>
        </Card.Body>
      </Card>

    </div>
  );
}

export default Items;
