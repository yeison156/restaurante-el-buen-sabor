import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ reservas, onCancelarReserva, setCurrentView }) => {
  const [filtroFecha, setFiltroFecha] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todas');

  // Calcular estadísticas
  const totalReservas = reservas.length;
  const reservasHoy = reservas.filter(r => {
    const hoy = new Date().toISOString().split('T')[0];
    return r.fecha === hoy;
  }).length;
  const comensalesHoy = reservas
    .filter(r => {
      const hoy = new Date().toISOString().split('T')[0];
      return r.fecha === hoy;
    })
    .reduce((total, r) => total + parseInt(r.comensales), 0);
  const confirmadas = reservas.filter(r => r.estado === 'confirmada').length;

  // Filtrar reservas
  const reservasFiltradas = reservas.filter(reserva => {
    const cumpleFecha = !filtroFecha || reserva.fecha === filtroFecha;
    const cumpleEstado = filtroEstado === 'todas' || reserva.estado === filtroEstado;
    return cumpleFecha && cumpleEstado;
  });

  const formatearFecha = (fecha) => {
    const opciones = { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', opciones);
  };

  const limpiarFiltros = () => {
    setFiltroFecha('');
    setFiltroEstado('todas');
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">
          <span className="title-icon">📊</span>
          Dashboard de Reservas
        </h2>
      </div>

      {/* Estadísticas */}
      <div className="stats-grid">
        <div className="stat-card stat-primary">
          <div className="stat-number">{totalReservas}</div>
          <div className="stat-label">Total Reservas</div>
        </div>
        <div className="stat-card stat-success">
          <div className="stat-number">{reservasHoy}</div>
          <div className="stat-label">Hoy</div>
        </div>
        <div className="stat-card stat-warning">
          <div className="stat-number">{comensalesHoy}</div>
          <div className="stat-label">Comensales Hoy</div>
        </div>
        <div className="stat-card stat-info">
          <div className="stat-number">{confirmadas}</div>
          <div className="stat-label">Confirmadas</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="filters-section">
        <div className="filters">
          <div className="filter-group">
            <label className="filter-label">
              <span className="label-icon">📅</span>
              Filtrar por fecha:
            </label>
            <input
              type="date"
              value={filtroFecha}
              onChange={(e) => setFiltroFecha(e.target.value)}
              className="form-input filter-input"
            />
          </div>
          
          <div className="filter-group">
            <label className="filter-label">
              <span className="label-icon">🔄</span>
              Estado:
            </label>
            <select
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)}
              className="form-select filter-input"
            >
              <option value="todas">Todas</option>
              <option value="confirmada">Confirmadas</option>
              <option value="pendiente">Pendientes</option>
              <option value="cancelada">Canceladas</option>
            </select>
          </div>

          <button onClick={limpiarFiltros} className="btn btn-secondary">
            <span className="btn-icon">🗑️</span>
            Limpiar Filtros
          </button>
        </div>
      </div>

      {/* Lista de Reservas */}
      <div className="reservas-section">
        <div className="section-header">
          <h3 className="section-title">
            <span className="title-icon">📋</span>
            Reservas ({reservasFiltradas.length})
          </h3>
        </div>

        {reservasFiltradas.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3>No hay reservas</h3>
            <p>No se encontraron reservas que coincidan con los filtros seleccionados.</p>
            <button 
              onClick={() => setCurrentView('nueva-reserva')} 
              className="btn btn-primary"
            >
              <span className="btn-icon">➕</span>
              Crear Nueva Reserva
            </button>
          </div>
        ) : (
          <div className="reservas-list">
            {reservasFiltradas.map((reserva) => (
              <div key={reserva.id} className="reserva-card">
                <div className="reserva-header">
                  <div className="cliente-info">
                    <h4 className="cliente-nombre">
                      <span className="info-icon">👤</span>
                      {reserva.nombre}
                    </h4>
                    <div className="cliente-contacto">
                      <span className="contacto-item">
                        <span className="contacto-icon">📧</span>
                        {reserva.email}
                      </span>
                      <span className="contacto-item">
                        <span className="contacto-icon">📱</span>
                        {reserva.telefono}
                      </span>
                    </div>
                  </div>
                  <div className="reserva-status">
                    <span className={`status-badge status-${reserva.estado}`}>
                      {reserva.estado === 'confirmada' && '✅'} Confirmada
                    </span>
                  </div>
                </div>

                <div className="reserva-details">
                  <div className="detail-item">
                    <span className="detail-icon">📅</span>
                    <span className="detail-label">Fecha:</span>
                    <span className="detail-value">{formatearFecha(reserva.fecha)}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🕐</span>
                    <span className="detail-label">Hora:</span>
                    <span className="detail-value">{reserva.hora}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">👥</span>
                    <span className="detail-label">Comensales:</span>
                    <span className="detail-value">{reserva.comensales}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">🪑</span>
                    <span className="detail-label">Mesa:</span>
                    <span className="detail-value">Mesa {reserva.mesa}</span>
                  </div>
                </div>

                {reserva.solicitudesEspeciales && (
                  <div className="solicitudes-especiales">
                    <span className="solicitudes-icon">💭</span>
                    <span className="solicitudes-text">{reserva.solicitudesEspeciales}</span>
                  </div>
                )}

                <div className="reserva-actions">
                  <button className="btn btn-edit">
                    <span className="btn-icon">✏️</span>
                    Editar
                  </button>
                  <button 
                    onClick={() => onCancelarReserva(reserva.id)}
                    className="btn btn-danger"
                  >
                    <span className="btn-icon">❌</span>
                    Cancelar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;