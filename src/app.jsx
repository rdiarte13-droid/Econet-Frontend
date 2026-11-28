import Navbar from './components/navbar';
import Inicio from './components/inicio';
import PuntosVerdes from './components/puntos-verdes';
import Informacion from './components/informacion';
import Carrousel from './components/carrousel';
import Comunidades from './components/comunidades';
import Contacto from './components/contacto';
import Footer from './components/footer';
import { Route, Routes } from 'react-router-dom';
import ComunidadesPage from './Pages/comunidades';
import LoginPage from './Pages/Login';
import Informacion1 from './Pages/informacion1';
import Informacion2 from './Pages/informacion2';
import Informacion3 from './Pages/informacion3';

function App() {
  return (
    <>
      <Navbar />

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

        <Route
          path="/comunidades"
          element={<ComunidadesPage />}
        />

        <Route
          path="/informacion"
          element={<Informacion />}
        />
        <Route path="/informacion1" element={<Informacion1 />} />
        <Route path="/informacion2" element={<Informacion2 />} />
        <Route path="/informacion3" element={<Informacion3 />} />

        <Route
          path="/login"
          element={<LoginPage />}
        />
      </Routes>
         
      <Footer />
    </>
  );
}

export default App;