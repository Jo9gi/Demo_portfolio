import React from 'react'
import { Container, Row, Col, Card } from 'react-bootstrap'

const Projects = () => {
  const projects = [
    {
      title: "CARA - E-Commerce Static Page",
      description: "Built a responsive e-commerce webpage using HTML and CSS with modern layout and responsive design.",
      techStack: ["HTML", "CSS", "Responsive Design"]
    },
    {
      title: "Fashion Store – Product Management Page",
      description: "Created a dynamic page using HTML, CSS, and JS for managing products, categories, and layouts.",
      techStack: ["HTML", "CSS", "JavaScript"]
    }
  ]

  return (
    <section id="projects" className="section-padding bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Projects</h2>
          </Col>
        </Row>
        <Row>
          {projects.map((project, index) => (
            <Col lg={6} className="mb-4" key={index}>
              <Card className="h-100">
                <Card.Body>
                  <Card.Title className="text-primary">{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <div className="mb-3">
                    {project.techStack.map((tech, techIndex) => (
                      <span key={techIndex} className="badge bg-secondary me-2 mb-2">
                        {tech}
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

export default Projects