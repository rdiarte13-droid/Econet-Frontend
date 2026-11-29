import { Alert, Badge, Card, Col, Container, Row, Table } from 'react-bootstrap';

const materialesReciclables = [
  {
    material: 'Botellas de plástico',
    origen: 'Hogares, kioscos y comercios',
    usos: 'Autitos, macetas, flores y alcancías',
  },
  {
    material: 'Tapitas de plástico',
    origen: 'Hogares, escuelas y bares',
    usos: 'Ruedas, muñequitos y juegos educativos',
  },
  {
    material: 'Cartón y cajas',
    origen: 'Supermercados, almacenes y hogares',
    usos: 'Casas, juguetes y juegos de reciclaje',
  },
  {
    material: 'Diarios y revistas',
    origen: 'Hogares, oficinas y kioscos',
    usos: 'Flores, adornos y figuras decorativas',
  },
  {
    material: 'Rollos de papel higiénico',
    origen: 'Hogares, escuelas y oficinas',
    usos: 'Animales, muñequitos y portalápices',
  },
  {
    material: 'Maples de huevos',
    origen: 'Almacenes y hogares',
    usos: 'Flores, animales y adornos',
  },
  {
    material: 'Envases de yogur',
    origen: 'Hogares y comercios',
    usos: 'Macetas, juegos y muñequitos',
  },
  {
    material: 'Latas de aluminio',
    origen: 'Hogares y comercios',
    usos: 'Portalápices y objetos decorativos',
  },
  {
    material: 'Telas y ropa vieja',
    origen: 'Hogares y talleres de costura',
    usos: 'Muñecas, títeres y pelotas de trapo',
  },
  {
    material: 'CDs viejos',
    origen: 'Hogares y oficinas',
    usos: 'Adornos y figuras decorativas',
  },
];

const actividades = [
  {
    numero: 1,
    titulo: 'Autito con botella de plástico',
    imagen: '/images/autito-botella-reciclada.jpg',
    textoAlternativo: 'Autito de juguete hecho con una botella y tapitas recicladas.',
    materiales: [
      'Una botella de plástico pequeña',
      'Cuatro tapitas de plástico',
      'Dos palitos de madera o varillas',
      'Dos sorbetes',
      'Cartón',
      'Pegamento o cinta adhesiva',
      'Pinturas y marcadores para decorar',
    ],
    dondeConseguir: 'Botellas y tapitas: hogares, escuelas, kioscos y comercios. Sorbetes, palitos y elementos decorativos: librerías o materiales que ya tengamos.',
    pasos: [
      'Lavar y secar bien la botella.',
      'Colocar la botella de manera horizontal para formar el cuerpo del autito.',
      'Cortar dos tramos pequeños de sorbete y pegarlos debajo de la botella.',
      'Pasar los palitos por los sorbetes para formar los ejes.',
      'Hacer un agujero en el centro de cada tapita y colocarlas en los extremos de los palitos.',
      'Decorar el autito con pinturas, cartón o marcadores.',
    ],
    resultado: 'Un juguete elaborado con materiales reutilizados, para explorar cómo un envase puede transformarse en un objeto recreativo.',
  },
  {
    numero: 2,
    titulo: 'Juego educativo de reciclaje',
    imagen: '/images/juego-clasificacion-reciclaje.jpg',
    textoAlternativo: 'Juego educativo para clasificar materiales reciclables.',
    materiales: [
      'Tres o cuatro cajas de cartón',
      'Tapitas, papeles y envases plásticos limpios',
      'Cartulinas de diferentes colores',
      'Marcadores',
      'Pegamento',
      'Tijeras',
    ],
    dondeConseguir: 'Las cajas pueden solicitarse en supermercados, almacenes y comercios. Los demás materiales pueden reunirse en hogares y escuelas.',
    pasos: [
      'Conseguir tres o cuatro cajas de tamaño parecido.',
      'Decorar cada caja con un color diferente.',
      'Poner en cada caja un cartel: papel y cartón, plástico, vidrio o metal.',
      'Reunir residuos limpios y seguros.',
      'Mezclar los materiales para comenzar el juego.',
      'Cada participante elige un objeto y lo coloca en la caja que corresponda.',
      'Al finalizar, revisar entre todos si la clasificación es correcta.',
    ],
    resultado: 'Un juego grupal para aprender a separar los residuos según el material con el que están fabricados.',
    seguridad: 'Para representar el vidrio, usar imágenes o cartón en lugar de vidrio real.',
  },
  {
    numero: 3,
    titulo: 'Flores con papel de diario o revistas',
    imagen: '/images/flores-papel-reciclado.jpg',
    textoAlternativo: 'Flores decorativas hechas con papel de diario o revistas.',
    materiales: [
      'Diarios o revistas que ya no se utilicen',
      'Tijeras',
      'Pegamento',
      'Palitos de madera',
      'Hilo o lana',
      'Témperas o marcadores',
      'Cartón para hacer moldes',
    ],
    dondeConseguir: 'El papel puede reunirse en hogares, oficinas, kioscos y escuelas. Los demás elementos pueden conseguirse en librerías o reutilizarse.',
    pasos: [
      'Elegir hojas de diarios o revistas que ya no se utilicen.',
      'Dibujar pétalos de distintos tamaños sobre el papel.',
      'Recortar los pétalos.',
      'Doblar suavemente sus extremos para darles forma.',
      'Pegar los pétalos alrededor de un círculo de papel que funcione como centro.',
      'Pegar un palito en la parte inferior para formar el tallo.',
      'Decorar la flor o agregar hojas hechas con papel reutilizado.',
    ],
    resultado: 'Flores decorativas que aprovechan los colores y las texturas del papel antes de descartarlo.',
  },
];

const beneficios = [
  {
    titulo: 'Concientizar',
    texto: 'Comprender la importancia de cuidar el medioambiente.',
  },
  {
    titulo: 'Reutilizar',
    texto: 'Descubrir nuevos usos para materiales que solemos descartar.',
  },
  {
    titulo: 'Aprender',
    texto: 'Reconocer residuos y practicar cómo separarlos.',
  },
  {
    titulo: 'Crear',
    texto: 'Desarrollar la creatividad con materiales sencillos.',
  },
  {
    titulo: 'Colaborar',
    texto: 'Compartir ideas y trabajar en equipo.',
  },
  {
    titulo: 'Reducir residuos',
    texto: 'Incorporar hábitos responsables en hogares e instituciones.',
  },
];

function Informacion1() {
  return (
    <main className="info-section py-5">
      <Container>
        <header className="report-hero text-center rounded-5 p-4 p-md-5 mb-5">
          <Badge bg="success" className="rounded-pill px-3 py-2 mb-3">
            Informe educativo ambiental
          </Badge>
          <h1 className="display-5 fw-bold mb-3">
            Materiales reciclables para crear manualidades educativas
          </h1>
          <p className="lead text-secondary mb-4">
            Ideas sencillas para reutilizar materiales, aprender y crear en comunidad.
          </p>
          <a className="btn btn-success rounded-pill px-4" href="#materiales">
            Ver materiales
          </a>
        </header>

        <section className="report-section mb-5" aria-labelledby="introduccion">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">01 · Introducción</p>
            <h2 id="introduccion" className="h2 fw-bold">
              Darle una segunda vida a los materiales
            </h2>
          </div>
          <Card className="border-0 rounded-4 shadow-sm">
            <Card.Body className="p-4 p-lg-5">
              <p className="text-secondary lh-lg mb-3">
                El reciclaje y la reutilización ayudan a cuidar el medioambiente. Muchos
                objetos que normalmente descartamos pueden tener una segunda utilidad y
                convertirse en juguetes, adornos o elementos educativos.
              </p>
              <p className="text-secondary lh-lg mb-0">
                El objetivo de este proyecto es aprovechar materiales reciclables para
                elaborar manualidades sencillas, fomentar la creatividad y enseñar la
                importancia de reducir los residuos y reutilizar los recursos.
              </p>
            </Card.Body>
          </Card>
        </section>

        <section id="materiales" className="report-section mb-5" aria-labelledby="lista-materiales">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">02 · Preparación</p>
            <h2 id="lista-materiales" className="h2 fw-bold">
              Materiales que podemos recuperar
            </h2>
            <p className="text-secondary mb-0">
              Reuní los materiales limpios y secos antes de empezar cada actividad.
            </p>
          </div>

          <Card className="border-0 rounded-4 shadow-sm overflow-hidden">
            <Table responsive striped hover className="report-materials-table align-middle mb-0">
              <thead className="table-success">
                <tr>
                  <th scope="col">Material</th>
                  <th scope="col">Dónde conseguirlo</th>
                  <th scope="col">Qué se puede fabricar</th>
                </tr>
              </thead>
              <tbody>
                {materialesReciclables.map((item) => (
                  <tr key={item.material}>
                    <th scope="row">{item.material}</th>
                    <td>{item.origen}</td>
                    <td>{item.usos}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card>

          <Alert variant="success" className="rounded-4 mt-4 mb-0">
            <strong>Materiales complementarios:</strong> tijeras, pegamento, silicona,
            témperas, pinceles, marcadores, lana, reglas y cartulinas. Se pueden conseguir
            en librerías o reutilizar de actividades anteriores.
          </Alert>
        </section>

        <section className="report-section mb-5" aria-labelledby="actividades">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">03 · Manos a la obra</p>
            <h2 id="actividades" className="h2 fw-bold">
              Actividades paso a paso
            </h2>
            <p className="text-secondary mb-0">
              Las imágenes de referencia acompañan los pasos de cada propuesta.
            </p>
          </div>

          {actividades.map((actividad) => (
            <Card
              key={actividad.numero}
              className="report-activity-card border-0 rounded-4 shadow-sm mb-4"
            >
              <Card.Body className="p-4 p-lg-5">
                <Row className="g-4 align-items-start">
                  <Col lg={4}>
                    <img
                      className="report-activity-image img-fluid rounded-4"
                      src={actividad.imagen}
                      alt={actividad.textoAlternativo}
                      loading="lazy"
                    />
                  </Col>
                  <Col lg={8}>
                    <Badge bg="success" className="rounded-pill px-3 py-2 mb-3">
                      Actividad {actividad.numero}
                    </Badge>
                    <h3 className="h3 fw-bold mb-4">{actividad.titulo}</h3>

                    <h4 className="h6 fw-bold">Materiales necesarios</h4>
                    <ul className="text-secondary ps-3 mb-4">
                      {actividad.materiales.map((material) => (
                        <li key={material} className="mb-1">{material}</li>
                      ))}
                    </ul>

                    <p className="text-secondary">
                      <strong>¿Dónde conseguirlos?</strong> {actividad.dondeConseguir}
                    </p>

                    <h4 className="h6 fw-bold mt-4">Procedimiento</h4>
                    <ol className="text-secondary ps-3">
                      {actividad.pasos.map((paso) => (
                        <li key={paso} className="mb-2">{paso}</li>
                      ))}
                    </ol>

                    {actividad.seguridad && (
                      <Alert variant="warning" className="rounded-3">
                        <strong>Importante:</strong> {actividad.seguridad}
                      </Alert>
                    )}

                    <div className="report-result rounded-3 p-3">
                      <strong>Resultado esperado:</strong> {actividad.resultado}
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}

          <Alert variant="warning" className="rounded-4 mb-0">
            Si participan niños, se recomienda que una persona adulta supervise los cortes,
            las perforaciones y el uso de silicona caliente.
          </Alert>
        </section>

        <section className="report-section mb-5" aria-labelledby="beneficios">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">04 · Aprendizaje</p>
            <h2 id="beneficios" className="h2 fw-bold">
              Beneficios educativos
            </h2>
          </div>
          <Row className="g-3">
            {beneficios.map((beneficio, indice) => (
              <Col sm={6} lg={4} key={beneficio.titulo}>
                <Card className="report-benefit-card h-100 border-0 rounded-4 shadow-sm">
                  <Card.Body className="p-4">
                    <span className="report-benefit-number" aria-hidden="true">
                      {String(indice + 1).padStart(2, '0')}
                    </span>
                    <h3 className="h5 fw-bold mt-3">{beneficio.titulo}</h3>
                    <p className="text-secondary mb-0">{beneficio.texto}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </section>

        <section className="report-section mb-5" aria-labelledby="conclusion">
          <div className="report-section-heading mb-4">
            <p className="text-success text-uppercase fw-bold small mb-2">05 · Cierre</p>
            <h2 id="conclusion" className="h2 fw-bold">
              Crear, aprender y cuidar el planeta
            </h2>
          </div>
          <Card className="border-0 rounded-4 shadow-sm">
            <Card.Body className="p-4 p-lg-5">
              <p className="text-secondary lh-lg">
                La reutilización de materiales es una alternativa económica, creativa y
                educativa para elaborar objetos. Los autitos con botellas, los juegos de
                clasificación y las flores de papel muestran que muchos elementos que
                consideramos basura todavía pueden tener utilidad.
              </p>
              <p className="text-secondary lh-lg mb-4">
                Estas propuestas promueven la educación ambiental mediante actividades
                prácticas y sencillas, e invitan a incorporar hábitos de reciclaje en la
                vida cotidiana.
              </p>
              <div className="report-recommendation rounded-4 p-4">
                <h3 className="h5 fw-bold">Una idea para organizar el proyecto</h3>
                <p className="mb-0">
                  Crear un punto de recolección donde familias, vecinos y comercios puedan
                  colaborar con botellas, tapitas, cartón, diarios y revistas. Así se
                  reúne la materia prima sin necesidad de comprarla.
                </p>
              </div>
            </Card.Body>
          </Card>
        </section>
      </Container>
    </main>
  );
}

export default Informacion1;

