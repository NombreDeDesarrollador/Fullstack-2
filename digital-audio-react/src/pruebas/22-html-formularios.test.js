// Requisitos de la pauta (IE1.1.1 y IE1.2.1): video embebido, etiquetas asociadas, autocompletar y sugerencias
import React from 'react';
import { render, screen } from '@testing-library/react';
import CampoFormulario from '../components/comunes/CampoFormulario';
import BuscadorHeader, { SUGERENCIAS_BUSQUEDA } from '../components/layout/BuscadorHeader';
import BlogDetalle from '../pages/tienda/BlogDetalle';
import { VIDEO_BLOG } from '../data/blogs';
import { renderConApp } from './helpers';

describe('Formularios: etiquetas, autocompletar y sugerencias', () => {
    it('la etiqueta queda asociada al campo y el correo usa autocomplete="email"', () => {
        render(<CampoFormulario id="correo" label="Correo" tipo="email" valor="" onChange={() => {}} />);
        const campo = screen.getByLabelText('Correo'); // solo funciona si label y campo están asociados
        expect(campo.getAttribute('autocomplete')).toBe('email');
    });

    it('permite cambiar el autocompletar por prop (contraseña nueva en el registro)', () => {
        render(<CampoFormulario id="clave" label="Contraseña" tipo="password" valor="" onChange={() => {}} autoComplete="new-password" />);
        expect(screen.getByLabelText('Contraseña').getAttribute('autocomplete')).toBe('new-password');
    });

    it('el texto de ayuda queda ligado al campo con aria-describedby', () => {
        render(<CampoFormulario id="run" label="RUN" valor="" onChange={() => {}} ayuda="Ej: 19011029K" />);
        const campo = screen.getByLabelText('RUN');
        expect(campo.getAttribute('aria-describedby')).toBe('run-ayuda');
        expect(screen.getByText('Ej: 19011029K').id).toBe('run-ayuda');
    });

    it('el buscador ofrece sugerencias con un datalist', () => {
        const { container } = render(<BuscadorHeader onBuscar={() => {}} />);
        expect(screen.getByLabelText('Buscar productos').getAttribute('list')).toBe('sugerencias-busqueda');
        expect(container.querySelectorAll('#sugerencias-busqueda option')).toHaveLength(SUGERENCIAS_BUSQUEDA.length);
    });
});

describe('Contenido multimedia', () => {
    it('el detalle del blog muestra un video embebido', () => {
        renderConApp(<BlogDetalle />, { ruta: '/blogs/1', path: '/blogs/:id' });
        const video = screen.getByTitle('Video: cómo afinar tu guitarra');
        expect(video.tagName).toBe('IFRAME');
        expect(video.getAttribute('src')).toBe(VIDEO_BLOG);
    });
});
