import React, { useState, useMemo } from 'react';
import type { Student, StudentAssignment } from './types';
import { Role } from './types';
import { MOCK_STUDENTS } from './constants';
import Header from './components/Header';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import LoginPage from './components/LoginPage';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<{ role: Role; studentId?: number; plan?: Student['plan'] } | null>(null);
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [researchTimeLeft, setResearchTimeLeft] = useState<number | null>(null);

  const handleLogin = (role: Role, student?: Student) => {
    if (role === Role.TEACHER) {
      setCurrentUser({ role });
    } else if (role === Role.STUDENT && student) {
      setCurrentUser({ role, studentId: student.id, plan: student.plan });
    }
    setLoginModalOpen(false);
  };
  
  const handleSignUp = (signUpData: { name: string; email: string; password: string }): Student | null => {
    if (students.some(student => student.email.toLowerCase() === signUpData.email.toLowerCase())) {
        return null; // Email exists
    }

    const newStudent: Student = {
        id: Math.max(0, ...students.map(s => s.id)) + 1,
        name: signUpData.name,
        email: signUpData.email,
        password: signUpData.password,
        plan: 'free',
        avatar: `https://picsum.photos/seed/${encodeURIComponent(signUpData.name)}/100/100`,
        assignments: [],
        attendance: 100,
        messages: [],
        phone: '',
        guardianName: '',
        guardianEmail: '',
        guardianPhone: '',
    };
    
    setStudents(prev => [...prev, newStudent]);
    return newStudent;
};


  const handleLogout = () => {
    setCurrentUser(null);
    setResearchTimeLeft(null);
  };

  const handleUpdateAssignment = (studentId: number, assignmentId: string, updatedData: Partial<StudentAssignment>) => {
    setStudents(prevStudents =>
      prevStudents.map(student => {
        if (student.id === studentId) {
          return {
            ...student,
            assignments: student.assignments.map(sa =>
              sa.assignment.id === assignmentId ? { ...sa, ...updatedData } : sa
            ),
          };
        }
        return student;
      })
    );
  };
  
  const handleAddAssignment = (studentId: number, newAssignment: StudentAssignment) => {
      setStudents(prevStudents =>
        prevStudents.map(student => {
            if (student.id === studentId) {
                return {
                    ...student,
                    assignments: [...student.assignments, newAssignment],
                };
            }
            return student;
        })
      );
  };
  
  const handleSendMessage = (studentId: number, message: string) => {
    setStudents(prevStudents =>
      prevStudents.map(student => {
        if (student.id === studentId) {
          return {
            ...student,
            messages: [...student.messages, message],
          };
        }
        return student;
      })
    );
  };

  const loggedInStudent = useMemo(() => {
    if (currentUser?.role === Role.STUDENT && currentUser.studentId) {
      return students.find(s => s.id === currentUser.studentId) || null;
    }
    return null;
  }, [students, currentUser]);


  if (!currentUser) {
    return (
        <>
            <LandingPage onLoginClick={() => setLoginModalOpen(true)} />
            {isLoginModalOpen && (
                <LoginPage 
                    students={students} 
                    onLogin={handleLogin} 
                    onSignUp={handleSignUp}
                    onClose={() => setLoginModalOpen(false)} 
                />
            )}
        </>
    );
  }

  return (
    <div className="min-h-screen font-sans text-gray-900 dark:text-gray-100">
      <Header 
        onLogout={handleLogout} 
        user={currentUser} 
        studentName={loggedInStudent?.name}
        researchTimeLeft={researchTimeLeft} 
      />
      <main className="p-4 sm:p-6 lg:p-8 container mx-auto">
        {currentUser.role === Role.TEACHER ? (
          <TeacherDashboard
            students={students}
            onUpdateAssignment={handleUpdateAssignment}
            onAddAssignment={handleAddAssignment}
            onSendMessage={handleSendMessage}
          />
        ) : (
          loggedInStudent && <StudentDashboard student={loggedInStudent} onTimeUpdate={setResearchTimeLeft} />
        )}
      </main>
    </div>
  );
};

export default App;