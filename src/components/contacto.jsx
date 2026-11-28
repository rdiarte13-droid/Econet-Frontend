import { Button, Col, Container, Form, Row } from 'react-bootstrap';
import Swal from 'sweetalert2';

function Contacto() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    form.reset();

    Swal.fire({
      icon: 'success',
      title: '¡Mensaje enviado!',
      text: 'Tu opinion nos ayuda a mejorar.',
      confirmButtonColor: '#198754',
    });
  };

  return (
    <section id="contacto" className="py-5">
      <Container>
        <Row className="align-items-center g-5">
          <Col lg={6}>
            <div className="mb-4">
              <p className="text-success text-uppercase fw-bold small">Contacto</p>
              <h2 className="display-6 fw-bold">Sumate a la red EcoNet</h2>
            </div>
            <p className="text-muted">
              Si querés colaborar, organizar una acción o formar parte de una comunidad,
              contanos tu idea y te respondemos enseguida.
            </p>
          </Col>

          <Col lg={6}>
            <Form
              className="bg-body-tertiary border rounded-4 p-4 shadow-sm"
              onSubmit={handleSubmit}
            >
              <Form.Group className="mb-3" controlId="contactName">
                <Form.Label>Nombre</Form.Label>
                <Form.Control type="text" placeholder="Tu nombre" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="contactEmail">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" placeholder="tu@email.com" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="contactMessage">
                <Form.Label>Mensaje</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  placeholder="Contanos qué quisieras hacer..."
                  required
                />
              </Form.Group>

              <Button variant="success" type="submit" className="w-100">
                Enviar
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Contacto;
