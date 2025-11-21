import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import axios from "axios";

const PerformingItems = () => {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      alert("Please login as Admin to view Performing Items!");
      return;
    }

    axios
      .get("http://localhost:3000/Cart/performing-items", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        if (res.data.success) {
          setItems(res.data.data);   
        } else {
          setItems([]);
        }
      })
      .catch(() => {
        alert("Error loading performing items");
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h3 className="text-center mb-4">Performing Items</h3>

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Item Name</th>
            <th>Price</th>
            <th>Purchased Count</th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center">
                No Items Found
              </td>
            </tr>
          ) : (
            items.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.item_id?.name}</td>
                <td>₹{item.item_id?.price}</td>
                <td>{item.count}</td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default PerformingItems;
