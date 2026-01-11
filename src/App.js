import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My First App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-5">
          <h1 className="text-center mb-4" style={{ fontWeight: '700' }}>
            Welcome to My App
          </h1>

          {/* Cards */}
          <Row className="g-4">
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm hover-card">
                <Card.Body>
                  <Card.Title>Card 1</Card.Title>
                  <Card.Text>
                    Explore the first card and see what it has to offer. 
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm hover-card">
                <Card.Body>
                  <Card.Title>Card 2</Card.Title>
                  <Card.Text>
                    This is the second card with some cool content inside.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={4}>
              <Card className="h-100 shadow-sm hover-card">
                <Card.Body>
                  <Card.Title>Card 3</Card.Title>
                  <Card.Text>
                    The third card completes our row with amazing design.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>

      {/* Custom Styling */}
      <style>{`
        .hover-card:hover {
          transform: translateY(-5px);
          transition: all 0.3s ease-in-out;
        }
        body {
          background-color: #f8f9fa;
        }
      `}</style>
    </>
  );
}

export default App;
