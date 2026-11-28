import { Container } from 'react-bootstrap';
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import puntosVerdes from '../data/puntosVerdes';

const centroDeSanMiguel = [-26.8241, -65.2226];
const cantidadCoordenadasAproximadas = puntosVerdes.filter(
  (punto) => punto.coordenadasAproximadas,
).length;
const marcadoresUnicos = puntosVerdes.filter(
  (punto, indice) =>
    puntosVerdes.findIndex((otro) => otro.lat === punto.lat && otro.lng === punto.lng) === indice,
);

function PuntosVerdes() {
  return (
    <section id="puntos-verdes" className="py-5">
      <Container>
        <div className="text-center mb-4">
          <p className="text-success text-uppercase fw-bold small">Encontrá dónde reciclar</p>
          <h2 className="display-6 fw-bold">Puntos verdes en San Miguel de Tucumán</h2>
          <p className="text-muted">
            El listado incluye los puntos permanentes que compartiste y agrupa las filas
            repetidas de Quinta Agronómica en una sola ubicación.
          </p>
        </div>

        <div className="overflow-hidden rounded-4 border shadow-sm">
          <MapContainer
            center={centroDeSanMiguel}
            zoom={12}
            scrollWheelZoom={false}
            className="w-100 green-points-map"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {marcadoresUnicos.map((marcador) => {
              const puntosEnMarcador = puntosVerdes.filter(
                (punto) => punto.lat === marcador.lat && punto.lng === marcador.lng,
              );

              return (
                <CircleMarker
                  key={marcador.id}
                  center={[marcador.lat, marcador.lng]}
                  radius={9}
                  pathOptions={{ color: '#0f5d3a', fillColor: '#1d8f5f', fillOpacity: 0.9 }}
                >
                  <Popup>
                    {puntosEnMarcador.map((punto) => (
                      <div key={punto.id} className="mb-2">
                        <strong>{punto.nombre}</strong>
                        <div>{punto.direccion}</div>
                        <div>
                          <strong>Tipo:</strong> {punto.tipo}
                        </div>
                        <div>
                          <strong>Horario:</strong> {punto.horario}
                        </div>
                        <div>
                          <strong>Ubicación:</strong>{' '}
                          {punto.coordenadasAproximadas
                            ? 'Aproximada; pendiente de validar.'
                            : 'Coordenadas verificadas en la fuente oficial.'}
                        </div>
                        <div>
                          <strong>Materiales:</strong>{' '}
                          {punto.materiales.length > 0
                            ? punto.materiales.join(', ')
                            : 'No detallados por la fuente oficial.'}
                        </div>
                        <a href={punto.fuente} target="_blank" rel="noreferrer">
                          Fuente oficial
                        </a>
                      </div>
                    ))}
                  </Popup>
                </CircleMarker>
              );
            })}
          </MapContainer>
        </div>

        <p className="small text-muted mt-3 mb-0">
          {puntosVerdes.length} ubicaciones en {marcadoresUnicos.length} marcadores;{' '}
          {cantidadCoordenadasAproximadas} tienen coordenadas aproximadas. Las ubicaciones
          que comparten coordenadas aparecen juntas en el mismo Popup.
        </p>
      </Container>
    </section>
  );
}

export default PuntosVerdes;