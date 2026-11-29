import { Route, Routes } from 'react-router-dom';
import Error404 from '../../Pages/Error404';
import ComunidadesPage from '../../Pages/comunidades';
import Login from '../../Pages/Login';
import Informacion1 from '../../Pages/informacion1';
import Informacion2 from '../../Pages/informacion2';
import Informacion3 from '../../Pages/informacion3';
import Carrousel from '../carrousel';
import Comunidades from '../comunidades';
import Contacto from '../contacto';
import Informacion from '../informacion';
import Inicio from '../inicio';
import PuntosVerdes from '../puntos-verdes';

const Rutas = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <main>
            <Inicio />
            <PuntosVerdes />
            <Informacion />
            <Carrousel />
            <Comunidades />
            <Contacto />
          </main>
        }
      />
      <Route path="/comunidades" element={<ComunidadesPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/informacion" element={<Informacion />} />
      <Route path="/informacion1" element={<Informacion1 />} />
      <Route path="/informacion2" element={<Informacion2 />} />
      <Route path="/informacion3" element={<Informacion3 />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
};

export default Rutas;