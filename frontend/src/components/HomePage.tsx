import React from 'react';
import './HomePage.css';

export const HomePage: React.FC = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Bem-vindo ao Dashboard Escolar</h1>
          <p className="hero-subtitle">
            Sistema completo de gerenciamento de presenças, faltas e notas para escolas
          </p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Escolas</span>
            </div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Alunos</span>
            </div>
            <div className="stat">
              <span className="stat-number">∞</span>
              <span className="stat-label">Registros</span>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Principais Funcionalidades</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Controle de Presenças</h3>
            <p>
              Marque presenças, ausências e faltas justificadas. Acompanhe a frequência em tempo real
              com cálculo automático de percentuais.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Gestão de Notas</h3>
            <p>
              Registre notas por disciplina com cálculo automático de médias.
              Suporte a pesos e múltiplas avaliações.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3>Gerenciamento de Alunos</h3>
            <p>
              Adicione, edite e organize alunos por turma.
              Registre dados de contato do responsável.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Relatórios e Análises</h3>
            <p>
              Gere relatórios de frequência e desempenho.
              Visualize tendências e identifique pontos de melhoria.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🏫</div>
            <h3>Multi-Escola</h3>
            <p>
              Suporte para múltiplas escolas com isolamento de dados.
              Administração centralizada e flexível.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚙️</div>
            <h3>Altamente Configurável</h3>
            <p>
              Personalize pesos de notas, períodos de avaliação e regras.
              Adapte o sistema à sua instituição.
            </p>
          </div>
        </div>
      </div>

      <div className="getting-started-section">
        <h2 className="section-title">Como Começar?</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Crie uma Escola</h3>
            <p>Registre os dados básicos da sua instituição</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Adicione Turmas</h3>
            <p>Crie as turmas e séries disponíveis</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Registre Alunos</h3>
            <p>Adicione os alunos a cada turma</p>
          </div>
          <div className="step-arrow">→</div>
          <div className="step">
            <div className="step-number">4</div>
            <h3>Comece a Usar</h3>
            <p>Marque presenças e registre notas</p>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="info-card info-card-primary">
          <h3>📱 Responsivo</h3>
          <p>Funciona perfeitamente em desktop, tablet e dispositivos móveis</p>
        </div>
        <div className="info-card info-card-success">
          <h3>⚡ Rápido</h3>
          <p>Interface otimizada para melhor desempenho e experiência</p>
        </div>
        <div className="info-card info-card-info">
          <h3>🔒 Seguro</h3>
          <p>Dados isolados por escola com controle de acesso</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
