import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      alert("Please login to view cart!");
      return;
    }

    axios.get("http://localhost:3000/Cart/view", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => {
        setCartItems(res.data);
      })
      .catch(() => {
        alert("Error loading cart items");
      });
  }, []);

  const updateCount = (id, newCount) => {
    axios.put(
      `http://localhost:3000/Cart/update/${id}`,
      { count: newCount },
      { headers: { Authorization: `Bearer ${token}` } }
    ).then((res) => {
      alert(res.data.message);
      window.location.reload();
    });
  };

  const removeItem = (id) => {
    axios.delete(`http://localhost:3000/Cart/delete/${id}`)
      .then((res) => {
        alert(res.data.message);
        window.location.reload();
      });
  };

  return (
    <div style={{ display: "flex", gap: "20px",  justifyContent: "center", marginTop: "40px", flexWrap: "wrap"}}>
      {cartItems.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        cartItems.map((cart) => (
          <Card style={{ width: "18rem" }} key={cart._id}>
            <Card.Body>
              <Card.Title>Name: {cart.item_id?.name}</Card.Title>
              <Card.Text>Price: ₹{cart.item_id?.price}</Card.Text>
              <Card.Text>Quantity: {cart.count}</Card.Text>

              <Button variant="success" onClick={() => updateCount(cart._id, cart.count + 1)}>+</Button>{" "}

              <Button variant="warning" onClick={() => cart.count > 1 ? updateCount(cart._id, cart.count - 1) : alert("Minimum 1!")}>-</Button>{" "}

              <Button variant="danger" onClick={() => removeItem(cart._id)}>Remove</Button>
            </Card.Body>
          </Card>
        ))
      )}
    </div>
  );
}

export default Cart;
