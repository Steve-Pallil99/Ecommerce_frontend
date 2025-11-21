import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Offcanvas from "react-bootstrap/Offcanvas";
import { Outlet } from "react-router";

function Navbarecom() {
  const expand = "lg";
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    window.location.href = "/login"; 
  };

  return (
    <>
      <Navbar bg="light" expand={expand} className="mb-3 shadow-sm">
        <Container fluid>
          <Navbar.Brand href="/" className="fw-bold fs-4 text-primary">E-Shop</Navbar.Brand>
          <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
          <Navbar.Offcanvas id={`offcanvasNavbar-expand-${expand}`} aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`} placement="end">
            <Offcanvas.Header closeButton>
              <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>Menu</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="justify-content-end flex-grow-1 pe-3">
                {!isLoggedIn ? (
                  <>
                    <Nav.Link href="/signin" className="text-dark fw-semibold">Sign In</Nav.Link>
                    <Nav.Link href="/login" className="text-dark fw-semibold">Login</Nav.Link>
                  </>
                ) : (
                  <>
                    <Nav.Link href="/Profile" className="text-dark fw-semibold">Profile</Nav.Link>
                    <Nav.Link onClick={handleLogout} className="text-danger fw-semibold">Logout</Nav.Link>
                  </>
                )}
                <Nav.Link href="/items" className="text-dark fw-semibold">Items</Nav.Link>
              </Nav>
              <Form className="d-flex mt-2 mt-lg-0">
                <Form.Control type="search" placeholder="Search products"  className="me-2" aria-label="Search"/>
                <Button variant="outline-success">Search</Button>
              </Form>
            </Offcanvas.Body>
          </Navbar.Offcanvas>
        </Container>
      </Navbar>

      <Outlet />
    </>
  );
}

export default Navbarecom;