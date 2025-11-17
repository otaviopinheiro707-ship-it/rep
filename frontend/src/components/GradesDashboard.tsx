import React, { useState, useEffect } from 'react';
import { gradesAPI, classesAPI, studentsAPI, subjectsAPI } from '../services/api';
import { Class, Student, Grade, GradeSummary, Subject } from '../types';
import './GradesDashboard.css';

export const GradesDashboard: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [grades, setGrades] = useState<Grade[]>([]);
  const [summary, setSummary] = useState<GradeSummary[]>([]);
  const [view, setView] = useState<'add-grade' | 'summary'>('summary');
  const [loading, setLoading] = useState(false);
  const [newGrade, setNewGrade] = useState({
    student_id: '',
    subject_id: '',
    grade: '',
    assignment_name: '',
    assignment_date: '',
    weight: '1.0',
  });

  useEffect(() => {
    if (selectedClass) {
      loadClassData();
    }
  }, [selectedClass]);

  useEffect(() => {
    if (selectedClass && view === 'summary') {
      loadSummary();
    }
  }, [selectedClass, view]);

  const loadClassData = async () => {
    try {
      setLoading(true);
      const [studentsRes, subjectsRes] = await Promise.all([
        studentsAPI.getByClass(selectedClass),
        subjectsAPI.getByClass(selectedClass),
      ]);
      setStudents(studentsRes.data);
      setSubjects(subjectsRes.data);
    } catch (error) {
      console.error('Error loading class data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSummary = async () => {
    try {
      const res = await gradesAPI.getSummary(selectedClass);
      setSummary(res.data);
    } catch (error) {
      console.error('Error loading summary:', error);
    }
  };

  const handleAddGrade = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await gradesAPI.create({
        student_id: newGrade.student_id,
        subject_id: newGrade.subject_id,
        grade: parseFloat(newGrade.grade),
        assignment_name: newGrade.assignment_name,
        assignment_date: newGrade.assignment_date,
        weight: parseFloat(newGrade.weight),
      });
      setNewGrade({
        student_id: '',
        subject_id: '',
        grade: '',
        assignment_name: '',
        assignment_date: '',
        weight: '1.0',
      });
      loadSummary();
    } catch (error) {
      console.error('Error adding grade:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard de Notas</h1>

      {/* Class Selection */}
      <div style={{ marginBottom: '20px' }}>
        <label>Selecionar Turma:</label>
        <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
          <option value="">-- Selecione uma turma --</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.grade})
            </option>
          ))}
        </select>
      </div>

      {selectedClass && (
        <>
          {/* View Toggle */}
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setView('add-grade')}
              style={{
                padding: '10px 20px',
                marginRight: '10px',
                backgroundColor: view === 'add-grade' ? '#007bff' : '#e9ecef',
                color: view === 'add-grade' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Adicionar Nota
            </button>
            <button
              onClick={() => setView('summary')}
              style={{
                padding: '10px 20px',
                backgroundColor: view === 'summary' ? '#007bff' : '#e9ecef',
                color: view === 'summary' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Resumo de Notas
            </button>
          </div>

          {view === 'add-grade' && (
            <form onSubmit={handleAddGrade} style={{
              maxWidth: '600px',
              padding: '20px',
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}>
              <h2>Adicionar Nova Nota</h2>

              <div style={{ marginBottom: '15px' }}>
                <label>Aluno:</label>
                <select
                  value={newGrade.student_id}
                  onChange={(e) => setNewGrade({ ...newGrade, student_id: e.target.value })}
                  required
                >
                  <option value="">-- Selecione um aluno --</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Disciplina:</label>
                <select
                  value={newGrade.subject_id}
                  onChange={(e) => setNewGrade({ ...newGrade, subject_id: e.target.value })}
                  required
                >
                  <option value="">-- Selecione uma disciplina --</option>
                  {subjects.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Nota (0-10):</label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  value={newGrade.grade}
                  onChange={(e) => setNewGrade({ ...newGrade, grade: e.target.value })}
                  required
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Nome da Avaliação:</label>
                <input
                  type="text"
                  value={newGrade.assignment_name}
                  onChange={(e) => setNewGrade({ ...newGrade, assignment_name: e.target.value })}
                  placeholder="Ex: Prova 1, Trabalho 2..."
                  required
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Data:</label>
                <input
                  type="date"
                  value={newGrade.assignment_date}
                  onChange={(e) => setNewGrade({ ...newGrade, assignment_date: e.target.value })}
                  required
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Peso:</label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={newGrade.weight}
                  onChange={(e) => setNewGrade({ ...newGrade, weight: e.target.value })}
                />
              </div>

              <button
                type="submit"
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Adicionar Nota
              </button>
            </form>
          )}

          {view === 'summary' && (
            <table style={{
              width: '100%',
              borderCollapse: 'collapse',
              marginTop: '20px',
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f0f0f0' }}>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Aluno</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Disciplina</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Média</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Nota Final</th>
                </tr>
              </thead>
              <tbody>
                {summary.map((item, index) => (
                  <tr key={index}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{item.student_name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{item.subject_name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                      {item.average.toFixed(2)}
                    </td>
                    <td style={{
                      padding: '10px',
                      border: '1px solid #ddd',
                      textAlign: 'center',
                      backgroundColor: item.final_grade >= 6 ? '#d4edda' : '#f8d7da',
                    }}>
                      {item.final_grade.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </>
      )}
    </div>
  );
};

export default GradesDashboard;
