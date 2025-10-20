import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const Education = () => {
  const education = [
    {
      degree: "B.Tech (Mechanical Engineering)",
      college: "NRI Institute of Technology, Guntur",
      duration: "2020–2023",
      icon: "fas fa-graduation-cap"
    },
    {
      degree: "Diploma (Mechanical Engineering)",
      college: "Aditya College of Eng & Tech, Surampalem",
      duration: "2017–2020",
      icon: "fas fa-certificate"
    }
  ]

  return (
    <section id="education" className="section-padding bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Education</h2>
          </Col>
        </Row>
        <Row className="justify-content-center">
          {education.map((edu, index) => (
            <Col lg={5} className="mb-4" key={index}>
              <Card className="h-100">
                <Card.Body className="text-center">
                  <i className={`${edu.icon} fa-3x text-primary mb-3`}></i>
                  <Card.Title className="h5">{edu.degree}</Card.Title>
                  <Card.Text className="text-muted">{edu.college}</Card.Text>
                  <span className="badge bg-primary">{edu.duration}</span>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  )
}

export default Education