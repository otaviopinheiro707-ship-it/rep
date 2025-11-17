import axios from 'axios';
import {
  School,
  Class,
  Student,
  Attendance,
  AttendanceSummary,
  Subject,
  Grade,
  GradeSummary,
  StudentFinalGrades,
} from '../types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Schools
export const schoolsAPI = {
  getAll: () => api.get<School[]>('/schools'),
  getById: (id: string) => api.get<School>(`/schools/${id}`),
  create: (data: Partial<School>) => api.post<School>('/schools', data),
  update: (id: string, data: Partial<School>) => api.put<School>(`/schools/${id}`, data),
  delete: (id: string) => api.delete(`/schools/${id}`),
};

// Classes
export const classesAPI = {
  getBySchool: (schoolId: string) => api.get<Class[]>(`/classes/school/${schoolId}`),
  getById: (id: string) => api.get<Class>(`/classes/${id}`),
  create: (data: Partial<Class>) => api.post<Class>('/classes', data),
  update: (id: string, data: Partial<Class>) => api.put<Class>(`/classes/${id}`, data),
  delete: (id: string) => api.delete(`/classes/${id}`),
};

// Students
export const studentsAPI = {
  getByClass: (classId: string) => api.get<Student[]>(`/students/class/${classId}`),
  getById: (id: string) => api.get<Student>(`/students/${id}`),
  create: (data: Partial<Student>) => api.post<Student>('/students', data),
  update: (id: string, data: Partial<Student>) => api.put<Student>(`/students/${id}`, data),
  delete: (id: string) => api.delete(`/students/${id}`),
  bulkImport: (classId: string, students: Partial<Student>[]) =>
    api.post(`/students/import`, { classId, students }),
};

// Attendance
export const attendanceAPI = {
  create: (data: Partial<Attendance>) => api.post<Attendance>('/attendance', data),
  getByClass: (classId: string, date?: string) => {
    const params = date ? { date } : {};
    return api.get<Attendance[]>(`/attendance/class/${classId}`, { params });
  },
  getByStudent: (studentId: string, startDate?: string, endDate?: string) => {
    const params = {};
    if (startDate) (params as any).startDate = startDate;
    if (endDate) (params as any).endDate = endDate;
    return api.get<Attendance[]>(`/attendance/student/${studentId}`, { params });
  },
  getSummary: (classId: string, startDate?: string, endDate?: string) => {
    const params = {};
    if (startDate) (params as any).startDate = startDate;
    if (endDate) (params as any).endDate = endDate;
    return api.get<AttendanceSummary[]>(`/attendance/summary/${classId}`, { params });
  },
  update: (id: string, data: Partial<Attendance>) =>
    api.put<Attendance>(`/attendance/${id}`, data),
  delete: (id: string) => api.delete(`/attendance/${id}`),
  markMultiple: (classId: string, date: string, attendanceList: Partial<Attendance>[]) =>
    api.post('/attendance/batch/mark', { classId, date, attendance_list: attendanceList }),
};

// Grades
export const gradesAPI = {
  create: (data: Partial<Grade>) => api.post<Grade>('/grades', data),
  getByStudent: (studentId: string, subjectId?: string) => {
    const params = subjectId ? { subjectId } : {};
    return api.get<Grade[]>(`/grades/student/${studentId}`, { params });
  },
  getByClass: (classId: string, subjectId?: string) => {
    const params = subjectId ? { subjectId } : {};
    return api.get<Grade[]>(`/grades/class/${classId}`, { params });
  },
  getSummary: (classId: string) => api.get<GradeSummary[]>(`/grades/summary/${classId}`),
  getStudentFinalGrades: (studentId: string) =>
    api.get<StudentFinalGrades[]>(`/grades/final/${studentId}`),
  update: (id: string, data: Partial<Grade>) =>
    api.put<Grade>(`/grades/${id}`, data),
  delete: (id: string) => api.delete(`/grades/${id}`),
};

// Subjects
export const subjectsAPI = {
  getByClass: (classId: string) => api.get<Subject[]>(`/subjects/class/${classId}`),
  getById: (id: string) => api.get<Subject>(`/subjects/${id}`),
  create: (data: Partial<Subject>) => api.post<Subject>('/subjects', data),
  update: (id: string, data: Partial<Subject>) => api.put<Subject>(`/subjects/${id}`, data),
  delete: (id: string) => api.delete(`/subjects/${id}`),
};

export default api;
