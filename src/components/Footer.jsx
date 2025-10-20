import React from 'react'
import { Container, Row, Col } from 'react-bootstrap'

const Footer = () => {
  const socialLinks = [
    { icon: "fab fa-github", url: "https://github.com/Posibabu116/" },
    { icon: "fab fa-linkedin", url: "https://www.linkedin.com/in/posibabu-yalla-b7273b292/" },
    { icon: "fas fa-envelope", url: "mailto:mrposibabu@gmail.com" },
    { icon: "fas fa-file-pdf", url: "/assets/resume.pdf" }
  ]

  return (
    <footer className="bg-dark text-white py-4">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <p className="mb-0">© 2025 Posibabu Yalla | Built with React & Bootstrap 💻</p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="social-icons">
              {socialLinks.map((link, index) => (
                <a 
                  key={index}
                  href={link.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white"
                >
                  <i className={link.icon}></i>
                </a>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer