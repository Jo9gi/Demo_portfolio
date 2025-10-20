import React from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'

const Hero = () => {
  return (
    <section id="home" className="hero-section d-flex align-items-center">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>
            <div className="fade-in">
              <h1 className="display-4 fw-bold mb-4">
                Hi, I'm Posibabu Yalla 👋
              </h1>
              <p className="lead mb-4">
                A passionate Front-End Developer skilled in HTML, CSS, JavaScript, React, and Bootstrap.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Button 
                  variant="light" 
                  size="lg" 
                  href="/assets/resume.pdf" 
                  target="_blank"
                  className="me-2"
                >
                  <i className="fas fa-download me-2"></i>View Resume
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  href="https://github.com/Posibabu116/" 
                  target="_blank"
                  className="me-2"
                >
                  <i className="fab fa-github me-2"></i>GitHub
                </Button>
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  href="https://www.linkedin.com/in/posibabu-yalla-b7273b292/" 
                  target="_blank"
                >
                  <i className="fab fa-linkedin me-2"></i>LinkedIn
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Hero