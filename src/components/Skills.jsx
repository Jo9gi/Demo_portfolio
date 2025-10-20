import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const Skills = () => {
  const skillCategories = [
    {
      title: "Front-End",
      skills: ["HTML", "CSS", "JavaScript", "ReactJS"],
      icon: "fas fa-code"
    },
    {
      title: "Frameworks",
      skills: ["Bootstrap"],
      icon: "fas fa-layer-group"
    },
    {
      title: "Developer Tools",
      skills: ["VS Code", "Git", "GitHub"],
      icon: "fas fa-tools"
    },
    {
      title: "Design Tools",
      skills: ["Canva"],
      icon: "fas fa-palette"
    },
    {
      title: "Soft Skills",
      skills: ["Communication", "Teamwork", "Adaptability", "Leadership"],
      icon: "fas fa-users"
    }
  ]

  return (
    <section id="skills" className="section-padding bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Technical Skills</h2>
          </Col>
        </Row>
        <Row>
          {skillCategories.map((category, index) => (
            <Col lg={4} md={6} className="mb-4" key={index}>
              <Card className="h-100 text-center">
                <Card.Body>
                  <i className={`${category.icon} fa-2x text-primary mb-3`}></i>
                  <Card.Title>{category.title}</Card.Title>
                  <div>
                    {category.skills.map((skill, skillIndex) => (
                      <span key={skillIndex} className="badge bg-secondary me-2 mb-2">
                        {skill}
                      </span>
                    ))}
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

export default Skills