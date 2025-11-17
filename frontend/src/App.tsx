import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import AttendanceDashboard from './components/AttendanceDashboard';
import GradesDashboard from './components/GradesDashboard';
import ClassesManager from './components/ClassesManager';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState<'attendance' | 'grades' | 'classes' | 'home'>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'attendance':
        return <AttendanceDashboard />;
      case 'grades':
        return <GradesDashboard />;
      case 'classes':
        return <ClassesManager />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
