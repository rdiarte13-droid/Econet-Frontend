import { Alert, Badge, Card, Col, Container, Row } from 'react-bootstrap';

const materiales = [
  {
    nombre: 'Plástico',
    ejemplos: 'Botellas de gaseosas, envases de limpieza, tapitas y recipientes.',
    usos: 'Macetas, juguetes, organizadores y manualidades.',
  },
  {
    nombre: 'Papel y cartón',
    ejemplos: 'Diarios, revistas, cajas, hojas usadas y tubos de cartón.',
    usos: 'Flores, adornos, juguetes, cajas organizadoras y figuras.',
  },
  {
    nombre: 'Vidrio',
    ejemplos: 'Frascos y botellas de vidrio.',
    usos: 'Floreros, recipientes, decoración o nuevos envases reciclados.',
  },
  {
    nombre: 'Metales',
    ejemplos: 'Latas de aluminio y algunos envases metálicos.',
    usos: 'Nuevos productos y algunas manualidades sin bordes filosos.',
  },
  {
    nombre: 'Telas',
    ejemplos: 'Ropa vieja, retazos y otros tejidos.',
    usos: 'Bolsas reutilizables, muñecos, trapos de limpieza y decoraciones.',
  },
];

const pasosSeparacion = [
  'Separá los residuos según su material: plástico, papel, cartón, vidrio y metal.',
  'Limpiá los envases para quitar restos de comida, bebidas o productos.',
  'Dejá secar los materiales antes de guardarlos.',
  'Aplastá las botellas plásticas y las cajas para ocupar menos espacio.',
  'Mantené el papel y el cartón secos; la humedad puede dificultar su reciclaje.',
  'Llevá los materiales separados a los puntos verdes o centros de reciclaje de la ciudad.',
];

const ideasReutilizacion = [
  {
    nombre: 'Autito de botella plástica',
    materiales: 'Una botella pequeña, cuatro tapitas, sorbetes, dos palitos de madera y pegamento.',
    comoHacerlo: 'Lavá y secá la botella. Colocá los palitos como ejes, sujetá las tapitas como ruedas y decorá el vehículo.',
  },
  {
    nombre: 'Flores de diario o revistas',
    materiales: 'Diarios o revistas viejas, tijera, pegamento, alambre o palitos y pintura.',
    comoHacerlo: 'Cortá tiras o pétalos de papel, dales forma y pegálos para formar una flor. Agregá un tallo y decorala.',
  },
  {
    nombre: 'Macetas con botellas plásticas',
    materiales: 'Una botella, tijera, pintura y tierra.',
    comoHacerlo: 'Cortá la botella por la mitad y usá la parte inferior como recipiente. Hacé agujeros de drenaje, decorala y agregá tierra y una planta.',
  },
  {
    nombre: 'Muñequitos y juguetes reciclados',
    materiales: 'Cajas de cartón, tubos de papel higiénico, tapitas, papel y pegamento.',
    comoHacerlo: 'Usá las cajas y los tubos para formar el cuerpo. Agregá brazos, piernas y detalles con papel y tapitas.',
  },
  {
    nombre: 'Juegos de mesa reciclados',
    materiales: 'Cartón, tapitas, hojas usadas, marcadores y tijera.',
    comoHacerlo: 'Dibujá un tablero sobre el cartón, usá tapitas como fichas y fabricá tarjetas con preguntas o desafíos.',
  },
  {
    nombre: 'Organizadores de cartón',
    materiales: 'Cajas usadas, cartón, pegamento, tijera y papel decorativo.',
    comoHacerlo: 'Cortá y uní las cajas según el tamaño necesario, armá divisiones y decoralas para guardar útiles o accesorios.',
  },
];

const beneficios = [
  'Reduce los residuos que se acumulan en basurales.',
  'Disminuye la contaminación del suelo, el agua y el aire.',
  'Permite aprovechar materiales que todavía tienen utilidad.',
  'Ayuda a ahorrar materias primas y energía.',
  'Promueve la creatividad y el aprendizaje.',
  'Permite fabricar objetos útiles con materiales que ya tenemos.',
  'Fomenta la participación de las familias y las comunidades.',
];

const consejos = [
  'Usá bolsas reutilizables cuando vayas de compras.',
  'Evitá los productos descartables cuando sea posible.',
  'Separá los residuos en casa.',
  'Reutilizá frascos, cajas y botellas.',
  'Aprovechá las hojas de papel de ambos lados.',
  'Creá manualidades con materiales que ya tenés.',
  'Enseñá a los más pequeños a cuidar el planeta.',
];

function Informacion2() {
  return (
    <main className="info-section py-5">
      <Container>
        <header className="report-hero text-center rounded-5 p-4 p-md-5 mb-5">
          <Badge bg="success" className="rounded-pill px-3 py-2 mb-3">
            EcoNet · Educación ambiental
          </Badge>
          <h1 className="display-5 fw-bold mb-3">
            ♻️ Reciclaje y reutilización de materiales
          </h1>
          <p className="lead text-secondary mb-4">
            Transformá los residuos en nuevas oportunidades.
          </p>
          <a className="btn btn-success rounded-pill px-4" href="#materiales">
            Conocé los materiales
          </a>
        </header>

        <section className="report-section mb-5" aria-labelledby="reciclaje">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">01. ¿Qué es?</p>
            <h2 id="reciclaje" className="h2 fw-bold">
              ¿Qué es el reciclaje y para qué sirve?
            </h2>
          </div>
          <Card className="border-0 rounded-4 shadow-sm">
            <Card.Body className="p-4 p-lg-5">
              <p className="text-secondary lh-lg">
                El reciclaje permite recuperar materiales que ya fueron utilizados para
                transformarlos en nuevos productos. Ayuda a reducir la basura que termina
                en basurales, disminuir la contaminación y aprovechar mejor los recursos
                naturales.
              </p>
              <p className="text-secondary lh-lg mb-4">
                La <strong>reutilización</strong> consiste en darle una nueva utilidad a
                un objeto antes de desecharlo. Por ejemplo, una botella de plástico puede
                convertirse en una maceta, un portalápices o un juguete.
              </p>
              <div className="report-recommendation rounded-4 p-4">
                Reciclar y reutilizar nos enseña que muchos objetos todavía pueden tener
                una segunda vida útil.
              </div>
            </Card.Body>
          </Card>
        </section>

        <section id="materiales" className="report-section mb-5" aria-labelledby="materiales-titulo">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">02 · Materiales</p>
            <h2 id="materiales-titulo" className="h2 fw-bold">
              ¿Qué materiales podemos reciclar?
            </h2>
            <p className="text-secondary mb-0">
              En casa podemos recuperar distintos materiales y darles un nuevo uso.
            </p>
          </div>
          <Row className="g-3">
            {materiales.map((material) => (
              <Col md={6} lg={4} key={material.nombre}>
                <Card className="report-benefit-card h-100 border-0 rounded-4 shadow-sm">
                  <Card.Body className="p-4">
                    <h3 className="h5 fw-bold">{material.nombre}</h3>
                    <p className="text-secondary mb-2">
                      <strong>Ejemplos:</strong> {material.ejemplos}
                    </p>
                    <p className="text-secondary mb-0">
                      <strong>Usos:</strong> {material.usos}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="report-section mb-5" aria-labelledby="separar">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">03 · Preparación</p>
            <h2 id="separar" className="h2 fw-bold">
              ¿Cómo separar y preparar los residuos?
            </h2>
          </div>
          <Row className="g-3">
            {pasosSeparacion.map((paso, indice) => (
              <Col md={6} key={paso}>
                <Card className="h-100 border-0 rounded-4 shadow-sm">
                  <Card.Body className="d-flex gap-3 p-4">
                    <span className="report-benefit-number">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                    <p className="text-secondary mb-0">{paso}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
          <Alert variant="warning" className="rounded-4 mt-4 mb-0">
            <strong>Importante:</strong> no todos los materiales se reciben de la misma
            manera. Consultá qué acepta cada punto verde antes de llevarlos.
          </Alert>
        </section>

        <section className="report-section mb-5" aria-labelledby="ideas">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">04 · Ideas para crear</p>
            <h2 id="ideas" className="h2 fw-bold">
              ¿Qué podemos fabricar con materiales reutilizados?
            </h2>
          </div>
          <Row className="g-3">
            {ideasReutilizacion.map((idea) => (
              <Col md={6} key={idea.nombre}>
                <Card className="report-benefit-card h-100 border-0 rounded-4 shadow-sm">
                  <Card.Body className="p-4">
                    <h3 className="h5 fw-bold">{idea.nombre}</h3>
                    <p className="text-secondary">
                      <strong>Materiales:</strong> {idea.materiales}
                    </p>
                    <p className="text-secondary mb-0">
                      <strong>¿Cómo hacerlo?</strong> {idea.comoHacerlo}
                    </p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="report-section mb-5" aria-labelledby="beneficios">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">05 · Beneficios</p>
            <h2 id="beneficios" className="h2 fw-bold">
              Beneficios de reciclar y reutilizar
            </h2>
          </div>
          <Card className="border-0 rounded-4 shadow-sm">
            <Card.Body className="p-4 p-lg-5">
              <ul className="row row-cols-1 row-cols-md-2 g-3 list-unstyled mb-0">
                {beneficios.map((beneficio) => (
                  <li className="col d-flex gap-2 text-secondary" key={beneficio}>
                    <span className="text-success" aria-hidden="true">✓</span>
                    <span>{beneficio}</span>
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </section>

        <section className="report-section mb-5" aria-labelledby="consejos">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">06 · En casa</p>
            <h2 id="consejos" className="h2 fw-bold">
              Consejos para comenzar desde casa
            </h2>
          </div>
          <Card className="border-0 rounded-4 shadow-sm">
            <Card.Body className="p-4 p-lg-5">
              <p className="text-secondary mb-4">
                No hacen falta grandes cambios: podemos empezar con pequeñas acciones
                cotidianas.
              </p>
              <ul className="row row-cols-1 row-cols-md-2 g-3 list-unstyled mb-0">
                {consejos.map((consejo) => (
                  <li className="col d-flex gap-2 text-secondary" key={consejo}>
                    <span className="text-success" aria-hidden="true">✓</span>
                    <span>{consejo}</span>
                  </li>
                ))}
              </ul>
            </Card.Body>
          </Card>
        </section>

        <Alert variant="success" className="rounded-4 p-4 p-md-5 mb-0">
          <h2 className="h4 fw-bold">♻️ ¡Cada pequeño cambio cuenta!</h2>
          <p className="mb-0">
            Antes de tirar un objeto, pensemos si podemos reutilizarlo, transformarlo o
            llevarlo a un lugar donde pueda reciclarse. Entre todos podemos construir una
            comunidad más limpia y comprometida con el ambiente.
            <strong className="d-block mt-3">EcoNet – Conectados por un planeta más limpio.</strong>
          </p>
        </Alert>
      </Container>
    </main>
  );
}

export default Informacion2;