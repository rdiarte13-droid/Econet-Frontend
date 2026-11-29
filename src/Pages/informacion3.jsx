import { Card, Container, Row, Col } from 'react-bootstrap';
import matinaImage from '../imagenes/Usuario.jpeg';
import productsImage from '../imagenes/producto.jpeg';

function Informacion3() {
  return (
    <main className="info-section py-5">
      <Container>
        <div className="section-heading text-center mb-4">
          <p className="eyebrow">¿Cómo trabajamos?</p>
          <h1>Impacto colectivo</h1>
        </div>
        <p className="text-muted text-center mb-5">
          Conectamos proyectos vecinales para multiplicar acciones y hacer visible la transformación.
        </p>

        <Card className="matina-story-card border-0 rounded-4 overflow-hidden shadow-sm mb-4">
          <Row className="g-0">
            <Col lg={5} className="d-flex align-items-center justify-content-center p-4 p-md-5">
              <img
                src={matinaImage}
                alt="Matina, emprendedora que forma parte de EcoNet"
                className="matina-profile-image"
                loading="lazy"
              />
            </Col>
            <Col lg={7}>
              <Card.Body className="p-4 p-md-5 h-100 d-flex flex-column justify-content-center">
                <span className="badge rounded-pill bg-success-subtle text-success align-self-start px-3 py-2 mb-3">
                  Historias de la comunidad
                </span>
                <h2 className="display-6 fw-bold mb-3">Ella es Martina</h2>
                <p className="text-secondary lh-lg mb-0">
                  Martina es una emprendedora que utiliza EcoNet para compartir su iniciativa
                  de reutilización de frascos. En su emprendimiento, les da una nueva vida
                  y los convierte en parte de sus productos.
                </p>
              </Card.Body>
            </Col>
          </Row>
        </Card>

        <Row className="g-4 align-items-stretch">
          <Col lg={7}>
            <img
              src={productsImage}
              alt="Productos del emprendimiento de Matina en frascos reutilizados"
              className="matina-product-image rounded-4 shadow-sm"
              loading="lazy"
            />
          </Col>
          <Col lg={5}>
            <Card className="h-100 border-0 rounded-4 shadow-sm">
              <Card.Body className="p-4 p-md-5 d-flex flex-column justify-content-center">
                <p className="text-success text-uppercase fw-bold small mb-2">
                  Su emprendimiento
                </p>
                <h2 className="h3 fw-bold mb-3">Frascos con una nueva oportunidad</h2>
                <p className="text-secondary lh-lg mb-0">
                  Al reutilizar frascos, Martina incorpora prácticas más sostenibles a su
                  trabajo y muestra cómo una acción cotidiana puede generar un impacto
                  positivo en la comunidad.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </main>
  );
}

export default Informacion3;