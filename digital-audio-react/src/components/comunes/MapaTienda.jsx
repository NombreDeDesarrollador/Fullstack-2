// Mapa interactivo (Leaflet + OpenStreetMap) con la tienda física, que también es el punto de retiro.
// Leaflet se carga desde su CDN solo cuando se muestra el mapa, así no pesa en el resto de la app.
// El botón "Cómo llegar" abre la ruta en Google Maps desde la ubicación del cliente.
import React, { useEffect, useRef, useState } from 'react';

export const TIENDA = {
    nombre: 'Digital Audio · Tienda y punto de retiro',
    direccion: 'Av. Libertad 123, Viña del Mar',
    horario: 'Lunes a viernes, 10:00 a 19:00 hrs',
    lat: -33.0215,
    lng: -71.5515
};

export const urlComoLlegar = ({ lat, lng }) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

const LEAFLET_CSS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
const LEAFLET_JS = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
let cargando = null;

// Agrega el CSS y el JS de Leaflet una sola vez, aunque haya varios mapas en la app
function cargarLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (cargando) return cargando;
    cargando = new Promise((resolver, rechazar) => {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = LEAFLET_CSS;
        document.head.appendChild(css);
        const script = document.createElement('script');
        script.src = LEAFLET_JS;
        script.async = true;
        script.onload = () => resolver(window.L);
        script.onerror = () => { cargando = null; rechazar(new Error('No se pudo cargar el mapa.')); };
        document.body.appendChild(script);
    });
    return cargando;
}

function MapaTienda({ alto = 320 }) {
    const contenedor = useRef(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        let mapa = null;
        let activo = true;
        cargarLeaflet()
            .then(L => {
                if (!activo || !contenedor.current) return;
                mapa = L.map(contenedor.current, { scrollWheelZoom: false }).setView([TIENDA.lat, TIENDA.lng], 16);
                L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; colaboradores de OpenStreetMap'
                }).addTo(mapa);
                L.marker([TIENDA.lat, TIENDA.lng]).addTo(mapa)
                    .bindPopup(`<strong>${TIENDA.nombre}</strong><br>${TIENDA.direccion}<br>${TIENDA.horario}<br>`
                        + `<a href="${urlComoLlegar(TIENDA)}" target="_blank" rel="noopener noreferrer">Cómo llegar</a>`)
                    .openPopup();
            })
            .catch(() => { if (activo) setError(true); });
        return () => {
            activo = false;
            if (mapa) mapa.remove();
        };
    }, []);

    return (
        <div>
            {error ? (
                <div className="alert alert-light border small mb-0" role="status">
                    <i className="bi bi-map me-1"></i>No se pudo cargar el mapa. Usa el botón para ver la ruta en Google Maps.
                </div>
            ) : (
                <div ref={contenedor} style={{ height: alto }} className="rounded-3 border w-100"
                    role="region" aria-label="Mapa de la tienda Digital Audio" data-testid="mapa-tienda" />
            )}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-2 small">
                <span><i className="bi bi-geo-alt-fill text-primary me-1"></i><strong>{TIENDA.direccion}</strong> · {TIENDA.horario}</span>
                <a className="btn btn-outline-primary btn-sm" href={urlComoLlegar(TIENDA)} target="_blank" rel="noopener noreferrer">
                    <i className="bi bi-signpost-2 me-1"></i>Cómo llegar
                </a>
            </div>
        </div>
    );
}

export default MapaTienda;
