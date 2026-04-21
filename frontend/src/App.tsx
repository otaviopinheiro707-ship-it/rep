import React, { useState } from 'react';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import AttendanceDashboard from './components/AttendanceDashboard';
import GradesDashboard from './components/GradesDashboard';
import ClassesManager from './components/ClassesManager';
import SlackHub from './components/SlackHub';
import './App.css';

type Page = 'attendance' | 'grades' | 'classes' | 'home' | 'slack';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'attendance':
        return <AttendanceDashboard />;
      case 'grades':
        return <GradesDashboard />;
      case 'classes':
        return <ClassesManager />;
      case 'slack':
        return <SlackHub />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="app">
      <Navigation currentPage={currentPage} onNavigate={(p) => setCurrentPage(p as Page)} />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
