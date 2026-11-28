import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Educación ambiental',
    text: 'Capacitamos comunidades y escuelas con talleres prácticos para construir hábitos sostenibles.',
    to: '/informacion1',
    icon: '🌱',
    category: 'Aprender',
    style: 'education',
  },
  {
    title: 'Reciclaje y reutilización',
    text: 'Creamos circuitos locales para reducir residuos, reutilizar recursos y cerrar ciclos de consumo.',
    to: '/informacion2',
    icon: '♻',
    category: 'Reutilizar',
    style: 'recycling',
  },
  {
    title: 'Impacto colectivo',
    text: 'Conectamos proyectos vecinales para multiplicar acciones y hacer visible la transformación.',
    to: '/informacion3',
    icon: '🤝',
    category: 'Conectar',
    style: 'community',
  },
];

function Informacion() {
  return (
    <section id="informacion" className="info-section py-5">
      <Container>
        <div className="text-center mb-5 mx-auto info-section-heading">
          <p className="text-success text-uppercase fw-bold small mb-2">¿Cómo trabajamos?</p>
          <h2 className="display-6 fw-bold mb-3">Soluciones sostenibles para cada comunidad</h2>
          <p className="text-secondary mb-0">
            Conocé las iniciativas que impulsan un futuro más sustentable.
          </p>
        </div>

        <Row className="g-4">
          {features.map((feature) => (
            <Col md={4} key={feature.title}>
              <Card className={`info-feature-card info-feature-card--${feature.style} h-100 border-0 rounded-4`}>
                <Card.Body className="p-4 p-lg-5 d-flex flex-column align-items-start">
                  <div className="info-feature-icon mb-4" aria-hidden="true">
                    {feature.icon}
                  </div>
                  <p className="info-feature-category text-uppercase fw-bold small mb-2">
                    {feature.category}
                  </p>
                  <Card.Title as="h3" className="h4 fw-bold mb-3">
                    {feature.title}
                  </Card.Title>
                  <Card.Text className="text-secondary lh-lg mb-4">
                    {feature.text}
                  </Card.Text>
                  <Button
                    as={Link}
                    to={feature.to}
                    variant="success"
                    className="info-feature-button mt-auto rounded-pill px-4 py-2"
                  >
                    Conocer más
                    <span className="ms-2" aria-hidden="true">→</span>
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Informacion;
