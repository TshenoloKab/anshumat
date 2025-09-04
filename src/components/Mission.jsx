import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function Mission() {
  return (
    <section id="mission" className="py-5 bg-white">
      <Container>
        {/* Heading */}
        <h2 className="text-center fw-bold text-primary mb-2">Our Mission</h2> 
        
        {/* Subheading */}
        <p className="text-center text-dark mb-5" style={{ fontWeight: "600", fontSize: "1.3rem" }}>
          EDUCATE   .   EMPLOY   .   EMPOWER
        </p>

        {/* Description */}
        <p className="text-center mb-5 text-secondary" style={{ maxWidth: "700px", margin: "0 auto" }}>
          We are a non-profit committed to creating brighter futures through education, 
          digital literacy, skill development, and leadership programs across India.
        </p>

        {/* Mission Cards */}
        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-book fs-1 text-primary"></i>
              <Card.Body>
                <Card.Title className="mt-3">Knowledge</Card.Title>
                <Card.Text>
                  Providing access to resources and learning opportunities to
                  build a strong foundation for success.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-people fs-1 text-success"></i>
              <Card.Body>
                <Card.Title className="mt-3">Mentorship</Card.Title>
                <Card.Text>
                  Connecting learners with experienced mentors who guide and
                  inspire growth.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-briefcase fs-1 text-warning"></i>
              <Card.Body>
                <Card.Title className="mt-3">Career Development</Card.Title>
                <Card.Text>
                  Equipping individuals with skills, training, and opportunities
                  to thrive professionally.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Mission;
