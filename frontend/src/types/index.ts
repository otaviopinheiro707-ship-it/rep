export interface School {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  created_at: string;
}

export interface Class {
  id: string;
  school_id: string;
  name: string;
  grade: string;
  teacher_id?: string;
  academic_year?: number;
  student_count?: number;
  created_at: string;
}

export interface Student {
  id: string;
  class_id: string;
  name: string;
  email?: string;
  registration_number: string;
  date_of_birth?: string;
  parent_name?: string;
  parent_phone?: string;
  created_at: string;
}

export interface Attendance {
  id: string;
  student_id: string;
  class_id: string;
  date: string;
  status: 'present' | 'absent' | 'justified_absence';
  student_name?: string;
  notes?: string;
  created_at: string;
}

export interface AttendanceSummary {
  student_id: string;
  student_name: string;
  total_days: number;
  present_days: number;
  absent_days: number;
  justified_absences: number;
  attendance_percentage: number;
}

export interface Subject {
  id: string;
  class_id: string;
  name: string;
  teacher_id?: string;
  created_at: string;
}

export interface Grade {
  id: string;
  student_id: string;
  subject_id: string;
  grade: number;
  assignment_name: string;
  assignment_date: string;
  weight: number;
  subject_name?: string;
  student_name?: string;
  created_at: string;
}

export interface GradeSummary {
  student_id: string;
  student_name: string;
  subject_id: string;
  subject_name: string;
  grades: number[];
  average: number;
  final_grade: number;
}

export interface StudentFinalGrades {
  student_id: string;
  student_name: string;
  subject_id: string;
  subject_name: string;
  final_grade: number;
  total_grades: number;
}
