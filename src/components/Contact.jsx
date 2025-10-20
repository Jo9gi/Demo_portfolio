import React, { useState } from 'react'
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap'
import emailjs from 'emailjs-com'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [showAlert, setShowAlert] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // EmailJS configuration (you'll need to set up your own service)
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_USER_ID')
      .then(() => {
        setShowAlert(true)
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setShowAlert(false), 5000)
      })
      .catch((error) => console.log('Error:', error))
  }

  const contactInfo = [
    { icon: "fas fa-envelope", label: "Email", value: "mrposibabu@gmail.com", link: "mailto:mrposibabu@gmail.com" },
    { icon: "fas fa-phone", label: "Phone", value: "96525-57187", link: "tel:+919652557187" },
    { icon: "fab fa-linkedin", label: "LinkedIn", value: "LinkedIn Profile", link: "https://www.linkedin.com/in/posibabu-yalla-b7273b292/" },
    { icon: "fab fa-github", label: "GitHub", value: "GitHub Profile", link: "https://github.com/Posibabu116/" }
  ]

  return (
    <section id="contact" className="section-padding">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2>Contact Me</h2>
          </Col>
        </Row>
        <Row>
          <Col lg={6} className="mb-4">
            <h4 className="mb-4">Get In Touch</h4>
            {contactInfo.map((info, index) => (
              <div key={index} className="d-flex align-items-center mb-3">
                <i className={`${info.icon} fa-lg text-primary me-3`}></i>
                <div>
                  <strong>{info.label}:</strong>{' '}
                  <a href={info.link} target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                    {info.value}
                  </a>
                </div>
              </div>
            ))}
          </Col>
          <Col lg={6}>
            <Card className="contact-form">
              <Card.Body>
                <h5 className="mb-4">Send Message</h5>
                {showAlert && (
                  <Alert variant="success">Message Sent Successfully!</Alert>
                )}
                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="message"
                      placeholder="Your Message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>
                  <Button variant="primary" type="submit" className="w-100">
                    <i className="fas fa-paper-plane me-2"></i>Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Contact