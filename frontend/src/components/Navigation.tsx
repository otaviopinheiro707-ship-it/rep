import React from 'react';

interface NavigationProps {
  currentPage: 'attendance' | 'grades' | 'classes' | 'home';
  onNavigate: (page: 'attendance' | 'grades' | 'classes' | 'home') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav style={{
      backgroundColor: '#333',
      padding: '0 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
    }}>
      <h1 style={{ color: 'white', margin: '0', padding: '20px 0' }}>
        📚 Dashboard Escolar
      </h1>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => onNavigate('home')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentPage === 'home' ? '#007bff' : 'transparent',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px',
          }}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate('attendance')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentPage === 'attendance' ? '#007bff' : 'transparent',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px',
          }}
        >
          Presenças
        </button>
        <button
          onClick={() => onNavigate('grades')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentPage === 'grades' ? '#007bff' : 'transparent',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px',
          }}
        >
          Notas
        </button>
        <button
          onClick={() => onNavigate('classes')}
          style={{
            padding: '10px 15px',
            backgroundColor: currentPage === 'classes' ? '#007bff' : 'transparent',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '4px',
          }}
        >
          Turmas
        </button>
      </div>
    </nav>
  );
};

export default Navigation;
