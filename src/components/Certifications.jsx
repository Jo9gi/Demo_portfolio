import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const Certifications = () => {
  const certifications = [
    { name: "HackerRank CSS (Basic)", date: "July 2024", icon: "fab fa-css3-alt" },
    { name: "HackerRank JavaScript (Basic)", date: "July 2024", icon: "fab fa-js-square" },
    { name: "HackerRank SQL (Basic)", date: "July 2024", icon: "fas fa-database" },
    { name: "HackerRank Software Engineer Intern", date: "July 2024", icon: "fas fa-code" }
  ]

  return (
    <section id="certifications" className="section-padding">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Certifications</h2>
          </Col>
        </Row>
        <Row>
          {certifications.map((cert, index) => (
            <Col lg={6} className="mb-4" key={index}>
              <Card className="h-100">
                <Card.Body className="d-flex align-items-center">
                  <i className={`${cert.icon} fa-2x text-primary me-3`}></i>
                  <div>
                    <h6 className="mb-1">{cert.name}</h6>
                    <small className="text-muted">{cert.date}</small>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Certifications