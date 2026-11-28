import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Comunidades() {
  return (
    <section id="comunidades" className="communities-section py-5 text-center">
      <Button
        as={Link}
        to="/comunidades"
        variant="success"
        size="lg"
        className="px-5 py-4 fs-3"
      >
        Agregá tu comunidad
      </Button>
    </section>
  );
}

export default Comunidades;
