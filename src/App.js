import React, { useState } from 'react';
import './App.css';
import Header from './components/Header/Header';
import NuevaReserva from './components/NuevaReserva/NuevaReserva';
import Dashboard from './components/Dashboard/Dashboard';

function App() {
  const [currentView, setCurrentView] = useState('nueva-reserva');
  const [reservas, setReservas] = useState([
    {
      id: 1,
      nombre: 'María García',
      email: 'maria@email.com',
      telefono: '+57 300 123 4567',
      fecha: '2024-03-14',
      hora: '19:30',
      comensales: 4,
      mesa: 2,
      estado: 'confirmada',
      solicitudesEspeciales: 'Mesa junto a ventana'
    }
  ]);

  const agregarReserva = (nuevaReserva) => {
    const reserva = {
      ...nuevaReserva,
      id: Date.now(),
      estado: 'confirmada'
    };
    setReservas([...reservas, reserva]);
    setCurrentView('dashboard');
  };

  const cancelarReserva = (id) => {
    setReservas(reservas.filter(reserva => reserva.id !== id));
  };

  return (
    <div className="App">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="main-content">
        {currentView === 'nueva-reserva' && (
          <NuevaReserva onAgregarReserva={agregarReserva} />
        )}
        {currentView === 'dashboard' && (
          <Dashboard 
            reservas={reservas} 
            onCancelarReserva={cancelarReserva}
            setCurrentView={setCurrentView}
          />
        )}
      </main>
    </div>
  );
}

export default App;