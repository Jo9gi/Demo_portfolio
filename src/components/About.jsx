import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const About = () => {
  return (
    <section id="about" className="section-padding">
      <Container>
        <Row className="justify-content-center">
          <Col lg={8} className="text-center">
            <h2 className="mb-5">About Me</h2>
            <p className="lead">
              I'm a recent graduate with a passion for front-end development. I love building 
              responsive, user-friendly websites and continuously learning to improve my craft. 
              My goal is to create impactful digital experiences through clean, efficient code.
            </p>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default About