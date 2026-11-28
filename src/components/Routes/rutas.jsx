import { Route, Routes } from "react-router-dom";
import Error404 from "../../pages/Error404";
import comunidades from "../../Pages/comunidades";
import Login from "../../Pages/Login";
import Inicio from "../inicio";
import Informacion from "../informacion";
import Contacto from "../contacto";

const Rutas = () => {
  return (
    <Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/comunidades" element={<comunidades />} />
      <Route path="/login" element={<Login />} />
      <Route path="/informacion" element={<Informacion />} />
      <Route path="/contacto" element={<Contacto />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  )
}

export default Rutas