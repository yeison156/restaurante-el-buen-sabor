import React from 'react';
import './Header.css';

const Header = ({ currentView, setCurrentView }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-brand">
          <div className="brand-icon">🍽️</div>
          <div className="brand-text">
            <h1>Restaurante El Buen Sabor</h1>
            <p>Sistema de Reservas Online</p>
          </div>
        </div>
        
        <nav className="header-nav">
          <button 
            className={`nav-btn ${currentView === 'nueva-reserva' ? 'active' : ''}`}
            onClick={() => setCurrentView('nueva-reserva')}
          >
            <span className="nav-icon">📅</span>
            Nueva Reserva
          </button>
          <button 
            className={`nav-btn ${currentView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentView('dashboard')}
          >
            <span className="nav-icon">📊</span>
            Dashboard
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;