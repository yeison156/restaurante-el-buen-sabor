import React, { useState } from 'react';
import './NuevaReserva.css';

const NuevaReserva = ({ onAgregarReserva }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    fecha: '',
    hora: '',
    comensales: '2',
    mesa: '',
    solicitudesEspeciales: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpiar error cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = 'El teléfono es requerido';
    }

    if (!formData.fecha) {
      newErrors.fecha = 'La fecha es requerida';
    }

    if (!formData.hora) {
      newErrors.hora = 'La hora es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      onAgregarReserva({
        ...formData,
        mesa: formData.mesa || Math.floor(Math.random() * 20) + 1
      });
      
      // Resetear formulario
      setFormData({
        nombre: '',
        email: '',
        telefono: '',
        fecha: '',
        hora: '',
        comensales: '2',
        mesa: '',
        solicitudesEspeciales: ''
      });
    }
  };

  const horarios = [
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'
  ];

  const numeroComensales = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="nueva-reserva">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">
            <span className="title-icon">📝</span>
            Nueva Reserva
          </h2>
        </div>
        
        <div className="card-body">
          <form onSubmit={handleSubmit} className="reserva-form">
            <div className="form-section">
              <h3 className="section-title">Información del Cliente</h3>
              
              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">👤</span>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    className={`form-input ${errors.nombre ? 'error' : ''}`}
                    placeholder="Juan Pérez"
                  />
                  {errors.nombre && <span className="error-message">{errors.nombre}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📧</span>
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'error' : ''}`}
                    placeholder="juan@email.com"
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">📱</span>
                  Teléfono *
                </label>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className={`form-input ${errors.telefono ? 'error' : ''}`}
                  placeholder="+57 300 123 4567"
                />
                {errors.telefono && <span className="error-message">{errors.telefono}</span>}
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">Detalles de la Reserva</h3>
              
              <div className="grid grid-3">
                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">📅</span>
                    Fecha *
                  </label>
                  <input
                    type="date"
                    name="fecha"
                    value={formData.fecha}
                    onChange={handleChange}
                    className={`form-input ${errors.fecha ? 'error' : ''}`}
                    min={new Date().toISOString().split('T')[0]}
                  />
                  {errors.fecha && <span className="error-message">{errors.fecha}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">🕐</span>
                    Hora *
                  </label>
                  <select
                    name="hora"
                    value={formData.hora}
                    onChange={handleChange}
                    className={`form-select ${errors.hora ? 'error' : ''}`}
                  >
                    <option value="">Seleccionar hora</option>
                    {horarios.map(hora => (
                      <option key={hora} value={hora}>{hora}</option>
                    ))}
                  </select>
                  {errors.hora && <span className="error-message">{errors.hora}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    <span className="label-icon">👥</span>
                    Comensales *
                  </label>
                  <select
                    name="comensales"
                    value={formData.comensales}
                    onChange={handleChange}
                    className="form-select"
                  >
                    {numeroComensales.map(num => (
                      <option key={num} value={num}>
                        {num} {num === 1 ? 'persona' : 'personas'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-icon">💭</span>
                  Solicitudes Especiales (Opcional)
                </label>
                <textarea
                  name="solicitudesEspeciales"
                  value={formData.solicitudesEspeciales}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Cumpleaños, mesa junto a ventana, alergias, etc."
                  rows="4"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-success btn-lg">
                <span className="btn-icon">👥</span>
                Selecciona una mesa primero
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NuevaReserva;