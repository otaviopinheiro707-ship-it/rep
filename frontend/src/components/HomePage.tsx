import React from 'react';

export const HomePage: React.FC = () => {
  return (
    <div style={{
      padding: '40px 20px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      <h1>Bem-vindo ao Dashboard Escolar</h1>
      <p style={{ fontSize: '18px', color: '#666' }}>
        Sistema de gerenciamento de presenças, faltas e notas para escolas
      </p>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '40px',
      }}>
        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>📋 Presenças</h2>
          <p>
            Marque as presenças, ausências e faltas justificadas dos alunos.
            Acompanhe a frequência em tempo real com gráficos e relatórios detalhados.
          </p>
        </div>

        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>⭐ Notas</h2>
          <p>
            Registre as notas dos alunos por disciplina.
            Calcule médias automáticas e acompanhe o desempenho acadêmico.
          </p>
        </div>

        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>👥 Turmas</h2>
          <p>
            Gerencie turmas e alunos facilmente.
            Adicione, edite e remova alunos conforme necessário.
          </p>
        </div>

        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>📊 Relatórios</h2>
          <p>
            Gere relatórios completos de frequência e desempenho.
            Exporte dados para análise e acompanhamento de progresso.
          </p>
        </div>

        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>🏫 Multi-escola</h2>
          <p>
            Suporte para múltiplas escolas em um único sistema.
            Isolamento de dados por escola com administração centralizada.
          </p>
        </div>

        <div style={{
          padding: '20px',
          border: '1px solid #ddd',
          borderRadius: '8px',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        }}>
          <h2>⚙️ Configurável</h2>
          <p>
            Personalize pesos de notas, períodos de avaliação e regras de presença.
            Adapte o sistema às necessidades da sua instituição.
          </p>
        </div>
      </div>

      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#f0f0f0',
        borderRadius: '8px',
        textAlign: 'center',
      }}>
        <h2>Como começar?</h2>
        <p>
          1. Crie uma escola <br />
          2. Adicione turmas <br />
          3. Adicione alunos <br />
          4. Comece a registrar presenças e notas
        </p>
      </div>
    </div>
  );
};

export default HomePage;
