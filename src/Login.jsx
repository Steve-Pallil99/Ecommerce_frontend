import React, { useState } from "react";
import axios from 'axios';
import Placeholder from "react-bootstrap/Placeholder";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import "bootstrap/dist/css/bootstrap.min.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex =/(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;

  const handleLogin = (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    if (!passwordRegex.test(password)) {
      setPasswordError("Password must be 8+ chars, include upper/lowercase and a number/symbol");
      return;
    }
    axios.post('http://localhost:3000/login',{username:email,password:password}).then((res)=>{
      localStorage.setItem('token',res.data.token)
       alert(`Login successful!\nEmail: ${email}\nPassword: ${password}`);
       
    console.log("Login successful with:", { email, password });
    window.location.href='/Items';
     })
   

  };

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <h3 className="text-center mb-4">Login Form</h3>
      <Form onSubmit={handleLogin}>
        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Email Address</Form.Label>
          <Form.Control type="text" placeholder="Enter your email"  value={email}  onChange={(e) => setEmail(e.target.value)}  isInvalid={!!emailError}/>
          {!email && (
            <Placeholder as="p" animation="glow">
              <Placeholder xs={8} />
            </Placeholder>
          )}
          {emailError && <small className="text-danger">{emailError}</small>}
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control  type="password"  placeholder="Enter your password" value={password}  onChange={(e) => setPassword(e.target.value)} isInvalid={!!passwordError}/>
          {!password && (
            <Placeholder as="p" animation="wave">
              <Placeholder xs={6} />
            </Placeholder>
          )}
          {passwordError && (
            <small className="text-danger">{passwordError}</small>
          )}
        </Form.Group>

        <div className="d-grid">
          <Button type="submit" variant="primary">Login</Button>
        </div>
      </Form>
    </div>
  );
};

export default Login;
