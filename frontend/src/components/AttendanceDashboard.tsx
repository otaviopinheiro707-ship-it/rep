import React, { useState, useEffect } from 'react';
import { attendanceAPI, classesAPI, studentsAPI } from '../services/api';
import { Class, Student, Attendance, AttendanceSummary } from '../types';
import './AttendanceDashboard.css';

export const AttendanceDashboard: React.FC = () => {
  const [schools] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState<string>('');
  const [classes, setClasses] = useState<Class[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);
  const [summary, setSummary] = useState<AttendanceSummary[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [view, setView] = useState<'attendance' | 'summary'>('attendance');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedClass) {
      loadClassData();
    }
  }, [selectedClass]);

  useEffect(() => {
    if (selectedClass && view === 'attendance') {
      loadAttendance();
    }
  }, [selectedDate, selectedClass]);

  useEffect(() => {
    if (selectedClass && view === 'summary') {
      loadSummary();
    }
  }, [selectedClass, view]);

  const loadClassData = async () => {
    try {
      setLoading(true);
      const [studentsRes] = await Promise.all([
        studentsAPI.getByClass(selectedClass),
      ]);
      setStudents(studentsRes.data);
    } catch (error) {
      console.error('Error loading class data:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAttendance = async () => {
    try {
      const res = await attendanceAPI.getByClass(selectedClass, selectedDate);
      setAttendance(res.data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const loadSummary = async () => {
    try {
      const res = await attendanceAPI.getSummary(selectedClass);
      setSummary(res.data);
    } catch (error) {
      console.error('Error loading summary:', error);
    }
  };

  const handleMarkAttendance = async (studentId: string, status: 'present' | 'absent' | 'justified_absence') => {
    try {
      await attendanceAPI.create({
        student_id: studentId,
        class_id: selectedClass,
        date: selectedDate,
        status,
      });
      loadAttendance();
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard de Presenças</h1>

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
              onClick={() => setView('attendance')}
              style={{
                padding: '10px 20px',
                marginRight: '10px',
                backgroundColor: view === 'attendance' ? '#007bff' : '#e9ecef',
                color: view === 'attendance' ? 'white' : 'black',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Marcar Presenças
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
              Resumo
            </button>
          </div>

          {view === 'attendance' && (
            <>
              {/* Date Selection */}
              <div style={{ marginBottom: '20px' }}>
                <label>Data:</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
              </div>

              {/* Attendance Table */}
              <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginTop: '20px',
              }}>
                <thead>
                  <tr style={{ backgroundColor: '#f0f0f0' }}>
                    <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Aluno</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Presente</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Ausente</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Justificado</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => {
                    const studentAttendance = attendance.find((a) => a.student_id === student.id);
                    return (
                      <tr key={student.id}>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{student.name}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                          <button
                            onClick={() => handleMarkAttendance(student.id, 'present')}
                            style={{
                              padding: '5px 10px',
                              backgroundColor: studentAttendance?.status === 'present' ? '#28a745' : '#e9ecef',
                              color: studentAttendance?.status === 'present' ? 'white' : 'black',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            ✓
                          </button>
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                          <button
                            onClick={() => handleMarkAttendance(student.id, 'absent')}
                            style={{
                              padding: '5px 10px',
                              backgroundColor: studentAttendance?.status === 'absent' ? '#dc3545' : '#e9ecef',
                              color: studentAttendance?.status === 'absent' ? 'white' : 'black',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            ✗
                          </button>
                        </td>
                        <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                          <button
                            onClick={() => handleMarkAttendance(student.id, 'justified_absence')}
                            style={{
                              padding: '5px 10px',
                              backgroundColor: studentAttendance?.status === 'justified_absence' ? '#ffc107' : '#e9ecef',
                              color: studentAttendance?.status === 'justified_absence' ? 'black' : 'black',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: 'pointer',
                            }}
                          >
                            ⚠
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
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
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Presenças</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Ausências</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>Justificadas</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>% Presença</th>
                </tr>
              </thead>
              <tbody>
                {summary.map((item) => (
                  <tr key={item.student_id}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{item.student_name}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                      {item.present_days}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                      {item.absent_days}
                    </td>
                    <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                      {item.justified_absences}
                    </td>
                    <td style={{
                      padding: '10px',
                      border: '1px solid #ddd',
                      textAlign: 'center',
                      backgroundColor: item.attendance_percentage >= 75 ? '#d4edda' : '#f8d7da',
                    }}>
                      {item.attendance_percentage.toFixed(1)}%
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

export default AttendanceDashboard;
