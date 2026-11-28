import { Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Educación ambiental',
    text: 'Capacitamos comunidades y escuelas con talleres prácticos para construir hábitos sostenibles.',
    to: '/informacion1',
  },
  {
    title: 'Reciclaje y reutilización',
    text: 'Creamos circuitos locales para reducir residuos, reutilizar recursos y cerrar ciclos de consumo.',
    to: '/informacion2',
  },
  {
    title: 'Impacto colectivo',
    text: 'Conectamos proyectos vecinales para multiplicar acciones y hacer visible la transformación.',
    to: '/informacion3',
  },
];

function Informacion() {
  return (
    <section id="informacion" className="info-section py-5">
      <Container>
        <div className="text-center mb-5">
          <p className="text-success text-uppercase fw-bold small">¿Cómo trabajamos?</p>
          <h2 className="display-6 fw-bold">Soluciones sostenibles para cada comunidad</h2>
        </div>

        <Row className="g-4">
          {features.map((feature) => (
            <Col md={4} key={feature.title}>
              <Card className="h-100 rounded-4 border-0 shadow-sm">
                <Card.Body className="p-4">
                  <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-success-subtle text-success fs-4 p-3 mb-3">
                    ●
                  </div>
                  <Card.Title as="h3">{feature.title}</Card.Title>
                  <Card.Text className="text-muted">{feature.text}</Card.Text>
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
