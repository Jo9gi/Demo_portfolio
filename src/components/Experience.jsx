import React from 'react'
import { Container, Row, Col, Card, Button } from 'react-bootstrap'

const Experience = () => {
  return (
    <section id="experience" className="section-padding">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Experience</h2>
          </Col>
        </Row>
        <Row className="justify-content-center">
          <Col lg={8}>
            <Card className="shadow">
              <Card.Body className="p-4">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h5 className="card-title text-primary">Web Developer Intern</h5>
                    <h6 className="card-subtitle text-muted">AV Info Systems</h6>
                  </div>
                  <span className="badge bg-primary">Dec 2023 - Apr 2024</span>
                </div>
                <ul className="list-unstyled">
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Developed and maintained web pages for an ERP management tool
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Enhanced user experience and responsiveness using HTML, CSS, and JS
                  </li>
                  <li className="mb-2">
                    <i className="fas fa-check-circle text-success me-2"></i>
                    Collaborated with a team for seamless integration
                  </li>
                </ul>
                <Button 
                  variant="outline-primary" 
                  href="https://avhomes.co.in/admin/login" 
                  target="_blank"
                  size="sm"
                >
                  <i className="fas fa-external-link-alt me-2"></i>View Project
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Experience