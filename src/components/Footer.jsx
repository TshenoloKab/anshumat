import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-light text-dark pt-5 pb-3">
      <Container>
        <Row className="mb-4">
          {/* About */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold text-primary">Anshumat Foundation</h5>
            <p className="small">
              Empowering individuals through knowledge, mentorship, and career growth.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold text-primary">Quick Links</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#home" className="text-dark text-decoration-none">Home</a>
              </li>
              <li>
                <a href="#mission" className="text-dark text-decoration-none">Mission</a>
              </li>
              <li>
                <a href="#programs" className="text-dark text-decoration-none">Programs</a>
              </li>
              <li>
                <a href="#contact" className="text-dark text-decoration-none">Contact</a>
              </li>
            </ul>
          </Col>

          {/* Social Media */}
          <Col md={4} className="mb-3">
            <h5 className="fw-bold text-primary">Follow Us</h5>
            <div className="d-flex gap-3 mt-2">
              <a href="#" className="text-primary fs-5">
                <FaFacebookF />
              </a>
              <a href="#" className="text-info fs-5">
                <FaTwitter />
              </a>
              <a href="#" className="text-primary fs-5">
                <FaLinkedinIn />
              </a>
              <a href="#" className="text-danger fs-5">
                <FaInstagram />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="border-secondary" />

        {/* Bottom */}
        <Row>
          <Col className="text-center small">
            &copy; {new Date().getFullYear()} Anshumat Foundation. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
