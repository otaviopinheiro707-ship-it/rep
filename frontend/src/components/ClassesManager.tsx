import React, { useState, useEffect } from 'react';
import { classesAPI, schoolsAPI, studentsAPI } from '../services/api';
import { Class, School, Student } from '../types';
import './ClassesManager.css';

export const ClassesManager: React.FC = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<string>('');
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [view, setView] = useState<'classes' | 'students'>('classes');
  const [newClass, setNewClass] = useState({
    name: '',
    grade: '',
    teacher_id: '',
  });
  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    registration_number: '',
    parent_name: '',
    parent_phone: '',
  });

  useEffect(() => {
    loadSchools();
  }, []);

  useEffect(() => {
    if (selectedSchool) {
      loadClasses();
    }
  }, [selectedSchool]);

  useEffect(() => {
    if (selectedClass) {
      loadStudents();
    }
  }, [selectedClass]);

  const loadSchools = async () => {
    try {
      const res = await schoolsAPI.getAll();
      setSchools(res.data);
    } catch (error) {
      console.error('Error loading schools:', error);
    }
  };

  const loadClasses = async () => {
    try {
      const res = await classesAPI.getBySchool(selectedSchool);
      setClasses(res.data);
    } catch (error) {
      console.error('Error loading classes:', error);
    }
  };

  const loadStudents = async () => {
    try {
      const res = await studentsAPI.getByClass(selectedClass);
      setStudents(res.data);
    } catch (error) {
      console.error('Error loading students:', error);
    }
  };

  const handleAddClass = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await classesAPI.create({
        school_id: selectedSchool,
        name: newClass.name,
        grade: newClass.grade,
        teacher_id: newClass.teacher_id || undefined,
      });
      setNewClass({ name: '', grade: '', teacher_id: '' });
      loadClasses();
    } catch (error) {
      console.error('Error adding class:', error);
    }
  };

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await studentsAPI.create({
        class_id: selectedClass,
        name: newStudent.name,
        email: newStudent.email || undefined,
        registration_number: newStudent.registration_number,
        parent_name: newStudent.parent_name || undefined,
        parent_phone: newStudent.parent_phone || undefined,
      });
      setNewStudent({
        name: '',
        email: '',
        registration_number: '',
        parent_name: '',
        parent_phone: '',
      });
      loadStudents();
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  const handleDeleteStudent = async (studentId: string) => {
    if (confirm('Tem certeza que deseja deletar este aluno?')) {
      try {
        await studentsAPI.delete(studentId);
        loadStudents();
      } catch (error) {
        console.error('Error deleting student:', error);
      }
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Gerenciar Turmas e Alunos</h1>

      <div style={{ marginBottom: '20px' }}>
        <label>Selecionar Escola:</label>
        <select value={selectedSchool} onChange={(e) => setSelectedSchool(e.target.value)}>
          <option value="">-- Selecione uma escola --</option>
          {schools.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {selectedSchool && (
        <>
          <div style={{ marginBottom: '20px' }}>
            <button
              onClick={() => setView('classes')}
              style={{
                padding: '10px 20px',
                marginRight: '10px',
                backgroundColor: view === 'classes' ? '#007bff' : '#e9ecef',
                color: view === 'classes' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Gerenciar Turmas
            </button>
            {selectedClass && (
              <button
                onClick={() => setView('students')}
                style={{
                  padding: '10px 20px',
                  backgroundColor: view === 'students' ? '#007bff' : '#e9ecef',
                  color: view === 'students' ? 'white' : 'black',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                Gerenciar Alunos
              </button>
            )}
          </div>

          {view === 'classes' && (
            <>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                marginBottom: '20px',
              }}>
                <div>
                  <h2>Turmas</h2>
                  <div style={{
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    maxHeight: '400px',
                    overflowY: 'auto',
                  }}>
                    {classes.map((cls) => (
                      <div
                        key={cls.id}
                        onClick={() => setSelectedClass(cls.id)}
                        style={{
                          padding: '15px',
                          borderBottom: '1px solid #ddd',
                          cursor: 'pointer',
                          backgroundColor: selectedClass === cls.id ? '#e7f3ff' : 'white',
                        }}
                      >
                        <strong>{cls.name}</strong> ({cls.grade})
                        <br />
                        <small>{cls.student_count || 0} alunos</small>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleAddClass} style={{
                  padding: '20px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}>
                  <h2>Adicionar Nova Turma</h2>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Nome da Turma:</label>
                    <input
                      type="text"
                      value={newClass.name}
                      onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                      placeholder="Ex: 7º A"
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Série:</label>
                    <select
                      value={newClass.grade}
                      onChange={(e) => setNewClass({ ...newClass, grade: e.target.value })}
                      required
                    >
                      <option value="">-- Selecione --</option>
                      <option value="1º ano">1º ano</option>
                      <option value="2º ano">2º ano</option>
                      <option value="3º ano">3º ano</option>
                      <option value="4º ano">4º ano</option>
                      <option value="5º ano">5º ano</option>
                      <option value="6º ano">6º ano</option>
                      <option value="7º ano">7º ano</option>
                      <option value="8º ano">8º ano</option>
                      <option value="9º ano">9º ano</option>
                      <option value="1º EM">1º EM</option>
                      <option value="2º EM">2º EM</option>
                      <option value="3º EM">3º EM</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Professor (opcional):</label>
                    <input
                      type="text"
                      value={newClass.teacher_id}
                      onChange={(e) => setNewClass({ ...newClass, teacher_id: e.target.value })}
                      placeholder="Nome do professor"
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
                      width: '100%',
                    }}
                  >
                    Adicionar Turma
                  </button>
                </form>
              </div>
            </>
          )}

          {view === 'students' && selectedClass && (
            <>
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '20px',
                marginBottom: '20px',
              }}>
                <div>
                  <h2>Alunos</h2>
                  <div style={{
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    maxHeight: '500px',
                    overflowY: 'auto',
                  }}>
                    {students.map((student) => (
                      <div
                        key={student.id}
                        style={{
                          padding: '15px',
                          borderBottom: '1px solid #ddd',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <div>
                          <strong>{student.name}</strong>
                          <br />
                          <small>{student.registration_number}</small>
                        </div>
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          style={{
                            padding: '5px 10px',
                            backgroundColor: '#dc3545',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <form onSubmit={handleAddStudent} style={{
                  padding: '20px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                }}>
                  <h2>Adicionar Novo Aluno</h2>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Nome:</label>
                    <input
                      type="text"
                      value={newStudent.name}
                      onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Email (opcional):</label>
                    <input
                      type="email"
                      value={newStudent.email}
                      onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Matrícula:</label>
                    <input
                      type="text"
                      value={newStudent.registration_number}
                      onChange={(e) => setNewStudent({ ...newStudent, registration_number: e.target.value })}
                      required
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Nome do Responsável (opcional):</label>
                    <input
                      type="text"
                      value={newStudent.parent_name}
                      onChange={(e) => setNewStudent({ ...newStudent, parent_name: e.target.value })}
                    />
                  </div>

                  <div style={{ marginBottom: '15px' }}>
                    <label>Telefone do Responsável (opcional):</label>
                    <input
                      type="tel"
                      value={newStudent.parent_phone}
                      onChange={(e) => setNewStudent({ ...newStudent, parent_phone: e.target.value })}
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
                      width: '100%',
                    }}
                  >
                    Adicionar Aluno
                  </button>
                </form>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default ClassesManager;
