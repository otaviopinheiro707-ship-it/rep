import React from 'react';
import './Navigation.css';

interface NavigationProps {
  currentPage: 'attendance' | 'grades' | 'classes' | 'home' | 'slack';
  onNavigate: (page: 'attendance' | 'grades' | 'classes' | 'home' | 'slack') => void;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => onNavigate('home')}>
          <div className="navbar-logo">📚</div>
          <h1>Dashboard Escolar</h1>
        </div>
        <ul className="navbar-menu">
          <li>
            <button
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => onNavigate('home')}
            >
              🏠 Home
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'attendance' ? 'active' : ''}`}
              onClick={() => onNavigate('attendance')}
            >
              📋 Presenças
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'grades' ? 'active' : ''}`}
              onClick={() => onNavigate('grades')}
            >
              ⭐ Notas
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'classes' ? 'active' : ''}`}
              onClick={() => onNavigate('classes')}
            >
              👥 Turmas
            </button>
          </li>
          <li>
            <button
              className={`nav-link ${currentPage === 'slack' ? 'active' : ''}`}
              onClick={() => onNavigate('slack')}
            >
              💬 Slack Hub
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
