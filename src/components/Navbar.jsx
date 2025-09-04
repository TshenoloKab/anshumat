import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

function NavigationBar() {
  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        {/* Brand */}
        <Navbar.Brand href="#home" className="fw-bold text-primary">
          Anshumat
        </Navbar.Brand>

        {/* Toggle for mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Links */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#mission">Mission</Nav.Link>
            <Nav.Link href="#programs">Programs</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>

          {/* Call-to-action button */}
          <Button variant="primary" className="ms-3">
            Get Involved
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
