// Campo de formulario reutilizable (label + input + mensaje de error) con React Bootstrap
import React from 'react';
import { Form } from 'react-bootstrap';

// Valor de "autocomplete" según el campo, para que el navegador sugiera los datos guardados del usuario.
// Se puede cambiar con la prop autoComplete (ej. "new-password" en el registro).
const AUTOCOMPLETAR = {
    correo: 'email', correo2: 'email', clave: 'current-password', clave2: 'new-password',
    nombre: 'given-name', apellidos: 'family-name', telefono: 'tel', fechaNacimiento: 'bday',
    direccion: 'street-address', calle: 'address-line1', departamento: 'address-line2',
    region: 'address-level1', comuna: 'address-level2'
};

function CampoFormulario({ id, label, tipo = 'text', valor, onChange, error, requerido = false, opcional = false, ayuda, as, autoComplete, children, ...resto }) {
    const autocompletar = autoComplete || AUTOCOMPLETAR[id] || 'off';
    return (
        <Form.Group className="mb-3" controlId={id}>
            <Form.Label className="fw-semibold small mb-1">
                {label}
                {requerido && <span className="text-danger ms-1">*</span>}
                {opcional && <span className="text-muted fw-normal ms-1">(opcional)</span>}
            </Form.Label>
            {as === 'select' ? (
                <Form.Select value={valor} onChange={e => onChange(e.target.value)} isInvalid={!!error} autoComplete={autocompletar} {...resto}>
                    {children}
                </Form.Select>
            ) : (
                <Form.Control
                    type={tipo}
                    as={as}
                    value={valor}
                    onChange={e => onChange(e.target.value)}
                    isInvalid={!!error}
                    autoComplete={autocompletar}
                    aria-describedby={ayuda && !error ? `${id}-ayuda` : undefined}
                    {...resto}
                />
            )}
            {ayuda && !error && <Form.Text id={`${id}-ayuda`} muted>{ayuda}</Form.Text>}
            <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
        </Form.Group>
    );
}

export default CampoFormulario;
