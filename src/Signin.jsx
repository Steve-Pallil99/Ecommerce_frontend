import React, { useState } from "react";
import axios from 'axios';
import { Form, Button, Placeholder, Container, Card } from "react-bootstrap";

function Signin() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "",});
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=])(?=\S+$).{8,20}$/;
  const handleChange = (e) => {
   setFormData({...formData,[e.target.name]: e.target.value,});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      emailRegex.test(formData.email) &&
      passwordRegex.test(formData.password) &&
      formData.password === formData.confirmPassword
    ) {
      axios.post('http://localhost:3000/register',{name:formData.name,username:formData.email,password:formData.password}).then(()=>{
         alert(
        `Sign In Successful!\n\nName: ${formData.name}\nEmail: ${formData.email}\nPassword: ${formData.password}`
      );
      })
     
      console.log("Form submitted successfully:", formData);
    } else {
      alert("Validation failed. Please check your details and try again.");
      console.log("Validation failed.");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <Card
        className="p-4 shadow-lg rounded-4"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <h3 className="text-center mb-4">Sign In</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formName">
            <Form.Label>Name</Form.Label>
            {/* <Placeholder as="p" animation="glow">
              <Placeholder xs={12} />
            </Placeholder> */}
            <Form.Control type="text" name="name" placeholder="Enter your full name" value={formData.name} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            {/* <Placeholder as="p" animation="glow">
              <Placeholder xs={12} />
            </Placeholder> */}
            <Form.Control type="email" name="email" placeholder="example@email.com" value={formData.email} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            {/* <Placeholder as="p" animation="glow">
              <Placeholder xs={12} />
            </Placeholder> */}
            <Form.Control type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} required />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formConfirmPassword">
            <Form.Label>Confirm Password</Form.Label>
            {/* <Placeholder as="p" animation="glow">
              <Placeholder xs={12} />
            </Placeholder> */}
            <Form.Control type="password" name="confirmPassword" placeholder="Confirm your password" value={formData.confirmPassword} onChange={handleChange}  required/>
          </Form.Group>

          <div className="d-grid">
            <Button variant="primary" type="submit">Sign In </Button>
          </div>
        </Form>
      </Card>
    </Container>
  );
}

export default Signin;
