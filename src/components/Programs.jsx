import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

function Programs() {
  return (
    <section id="programs" className="py-5 bg-light">
      <Container>
        <h2 className="text-center fw-bold text-primary mb-4">Our Programs</h2>
        <p className="text-center mb-5">
          We offer a variety of programs designed to support learners and
          professionals on their journey to success.
        </p>

        <Row>
          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-laptop fs-1 text-info mt-3"></i>
              <Card.Body>
                <Card.Title>Digital Skills</Card.Title>
                <Card.Text>
                  Hands-on training in web development, design, and digital tools
                  to enhance employability.
                </Card.Text>
                <Button variant="outline-primary">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-lightbulb fs-1 text-warning mt-3"></i>
              <Card.Body>
                <Card.Title>Innovation Labs</Card.Title>
                <Card.Text>
                  Encouraging creativity and innovation through project-based
                  learning and collaboration.
                </Card.Text>
                <Button variant="outline-primary">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4} className="mb-4">
            <Card className="h-100 shadow-sm border-0 text-center">
              <i className="bi bi-globe fs-1 text-success mt-3"></i>
              <Card.Body>
                <Card.Title>Global Opportunities</Card.Title>
                <Card.Text>
                  Connecting learners with internships, jobs, and programs
                  worldwide to broaden horizons.
                </Card.Text>
                <Button variant="outline-primary">Learn More</Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Programs;
