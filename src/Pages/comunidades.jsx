import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row } from 'react-bootstrap';
import Swal from 'sweetalert2';

const initialCommunities = [
  { id: 1, name: 'Barrio Verde', activity: 'Huertos urbanos', description: '', contact: '' },
  { id: 2, name: 'EcoEscuelas', activity: 'Educación ambiental', description: '', contact: '' },
  {
    id: 3,
    name: 'Recicla Juntos',
    activity: 'Recolección y reutilización',
    description: '',
    contact: '',
  },
];

const emptyForm = {
  name: '',
  activity: '',
  description: '',
  contact: '',
};

function ComunidadesPage() {
  const [communities, setCommunities] = useState(initialCommunities);
  const [formData, setFormData] = useState(emptyForm);
  const [feedback, setFeedback] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setFeedback(null);
  };

  const handleAddCommunity = (event) => {
    event.preventDefault();

    const community = {
      id: Date.now(),
      name: formData.name.trim(),
      activity: formData.activity.trim(),
      description: formData.description.trim(),
      contact: formData.contact.trim(),
    };

    if (!community.name || !community.activity || !community.contact) {
      Swal.fire({
        icon: 'error',
        title: 'Datos incompletos',
        text: 'Completá nombre, actividad y contacto para agregar la comunidad.',
        confirmButtonColor: '#198754',
      });
      return;
    }

    setCommunities((previous) => [...previous, community]);
    setFormData(emptyForm);
    setFeedback(null);
    Swal.fire({
      icon: 'success',
      title: '¡Comunidad agregada!',
      text: 'La comunidad ya forma parte de EcoNet.',
      confirmButtonColor: '#198754',
    });
  };

  const handleRemoveCommunity = async (community) => {
    const result = await Swal.fire({
      title: `¿Eliminar a ${community.name}?`,
      text: 'La comunidad se eliminará de la lista.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
    });

    if (!result.isConfirmed) {
      return;
    }

    setCommunities((previous) =>
      previous.filter((item) => item.id !== community.id),
    );

    await Swal.fire({
      icon: 'success',
      title: 'Comunidad eliminada',
      confirmButtonColor: '#198754',
    });
  };

  return (
    <>
      <title>Comunidades ambientales | EcoNet</title>
      <meta
        name="description"
        content="Descubrí comunidades ambientales, conocé sus objetivos y sumate a iniciativas locales."
      />
      <main className="communities-section bg-body-tertiary py-5">
        <Container>
          <header className="text-center mb-5">
            <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2 mb-3">
              RED ECONET
            </span>
            <h1 className="display-5 fw-bold mb-3">Comunidades que transforman su entorno</h1>
            <p className="lead text-secondary mb-0">
              Compartí tu iniciativa y conectá con personas que trabajan por un futuro más sostenible.
            </p>
          </header>

          <Card className="border-0 rounded-4 shadow-sm mb-5">
            <Card.Body className="p-4 p-md-5">
              <div className="mb-4">
                <h2 className="h3 fw-bold mb-2">Sumá tu comunidad</h2>
                <p className="text-secondary mb-0">
                  Completá los datos para que otras personas puedan conocerla.
                </p>
              </div>

              {feedback && (
                <Alert variant={feedback.variant} role="status">
                  {feedback.text}
                </Alert>
              )}

              <Form onSubmit={handleAddCommunity}>
                <Row className="g-4">
                  <Col md={6}>
                    <Form.Group controlId="communityName">
                      <Form.Label className="fw-semibold">Nombre *</Form.Label>
                      <Form.Control
                        className="py-2"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ej.: Huertos del Sur"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="communityActivity">
                      <Form.Label className="fw-semibold">Actividad *</Form.Label>
                      <Form.Control
                        className="py-2"
                        type="text"
                        name="activity"
                        value={formData.activity}
                        onChange={handleChange}
                        placeholder="Ej.: Huerta comunitaria"
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="communityDescription">
                      <Form.Label className="fw-semibold">Descripción</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Contá un poco más sobre la comunidad (opcional)"
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="communityContact">
                      <Form.Label className="fw-semibold">Contacto *</Form.Label>
                      <Form.Control
                        className="py-2"
                        type="text"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        placeholder="Email o teléfono"
                        required
                      />
                      <Form.Text className="text-secondary">
                        Indicá cómo pueden comunicarse con la comunidad.
                      </Form.Text>
                    </Form.Group>
                  </Col>
                </Row>

                <div className="d-flex justify-content-end mt-4">
                  <Button type="submit" variant="success" size="lg" className="px-4">
                    Agregar comunidad
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>

          <div className="mb-4">
            <h2 className="h3 fw-bold mb-1">Comunidades de la red</h2>
            <p className="text-secondary mb-0">Conocé algunas iniciativas que ya forman parte de EcoNet.</p>
          </div>

          <Row className="g-4">
            {communities.map((community) => (
              <Col md={6} lg={4} key={community.id}>
                <Card className="h-100 border-0 rounded-4 shadow-sm">
                  <Card.Body className="d-flex flex-column p-4">
                    <div className="d-flex align-items-start justify-content-between gap-3 mb-3">
                      <span className="badge rounded-pill bg-success-subtle text-success px-3 py-2">
                        Comunidad EcoNet
                      </span>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        aria-label={`Eliminar comunidad ${community.name}`}
                        onClick={() => handleRemoveCommunity(community)}
                      >
                        Eliminar
                      </Button>
                    </div>

                    <Card.Title as="h3" className="h4 fw-bold">
                      {community.name}
                    </Card.Title>
                    <p className="small text-uppercase text-secondary fw-semibold mb-1">Actividad</p>
                    <p className="text-success fw-semibold">{community.activity}</p>

                    {community.description && (
                      <Card.Text className="text-secondary">{community.description}</Card.Text>
                    )}

                    <div className="mt-auto border-top pt-3">
                      <p className="small text-uppercase text-secondary fw-semibold mb-1">Contacto</p>
                      <p className="mb-0 text-break">{community.contact || 'No informado'}</p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </main>
    </>
  );
}

export default ComunidadesPage;
