// Mapa de la tienda (Leaflet): se simula la librería para no depender de internet en las pruebas
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import MapaTienda, { TIENDA, urlComoLlegar } from '../components/comunes/MapaTienda';

describe('MapaTienda', () => {
    afterEach(() => { delete window.L; });

    it('muestra la dirección exacta y el botón Cómo llegar con la ruta en Google Maps', () => {
        window.L = undefined;
        render(<MapaTienda />);
        expect(screen.getByText(TIENDA.direccion)).toBeTruthy();
        const enlace = screen.getByRole('link', { name: /Cómo llegar/ });
        expect(enlace.getAttribute('href')).toBe(urlComoLlegar(TIENDA));
        expect(enlace.getAttribute('target')).toBe('_blank');
    });

    it('dibuja el mapa centrado en la tienda con su marcador cuando Leaflet está disponible', async () => {
        const popup = { openPopup: jest.fn() };
        const marcador = { addTo: jest.fn(() => ({ bindPopup: jest.fn(() => popup) })) };
        const mapa = { setView: jest.fn(() => mapa), remove: jest.fn() };
        window.L = {
            map: jest.fn(() => mapa),
            tileLayer: jest.fn(() => ({ addTo: jest.fn() })),
            marker: jest.fn(() => marcador)
        };
        const { unmount } = render(<MapaTienda />);
        await waitFor(() => expect(window.L.marker).toHaveBeenCalledWith([TIENDA.lat, TIENDA.lng]));
        expect(mapa.setView).toHaveBeenCalledWith([TIENDA.lat, TIENDA.lng], 16);
        expect(popup.openPopup).toHaveBeenCalled();
        unmount();
        expect(mapa.remove).toHaveBeenCalled(); // libera el mapa al salir de la vista
    });
});
