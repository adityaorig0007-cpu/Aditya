import React, { useState } from 'react';
import type { Student, StudentAssignment, Evaluation } from '../types';
import Modal from './Modal';
import StudymateAI from './StudymateAI';

const StudentAnalyticsTable: React.FC<{ students: Student[]; onViewDetails: (id: number) => void; }> = ({ students, onViewDetails }) => {
    const getAttendanceClass = (percentage: number) => {
        if (percentage >= 90) return 'text-green-600 dark:text-green-400';
        if (percentage >= 75) return 'text-yellow-600 dark:text-yellow-400';
        return 'text-red-600 dark:text-red-400';
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Student Analytics</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">Student Name</th>
                            <th scope="col" className="px-6 py-3">Submitted Assignments</th>
                            <th scope="col" className="px-6 py-3">Attendance</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map(student => {
                            const submittedCount = student.assignments.filter(a => a.status === 'Graded').length;
                            const totalCount = student.assignments.length;
                            return (
                                <tr key={student.id} className="bg-white dark:bg-gray-800 border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white flex items-center space-x-3">
                                        <img className="w-10 h-10 rounded-full" src={student.avatar} alt={student.name} />
                                        <span>{student.name}</span>
                                    </th>
                                    <td className="px-6 py-4">{submittedCount} / {totalCount}</td>
                                    <td className={`px-6 py-4 font-semibold ${getAttendanceClass(student.attendance)}`}>{student.attendance}%</td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => onViewDetails(student.id)} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">View Details</button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const StudentContacts: React.FC<{ students: Student[] }> = ({ students }) => {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Student & Guardian Contacts</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {students.map(student => (
                    <div key={student.id} className="bg-gray-50 dark:bg-gray-800/50 p-5 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center space-x-4 mb-4">
                             <img className="w-12 h-12 rounded-full" src={student.avatar} alt={student.name} />
                             <div>
                                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">{student.name}</h3>
                                 <p className="text-sm text-gray-500 dark:text-gray-400">{student.email}</p>
                             </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {/* Student Contacts */}
                           <div className="space-y-2">
                               <p className="font-semibold text-gray-700 dark:text-gray-300">Student</p>
                               <div className="flex flex-col space-y-2 items-start">
                                    <a href={`tel:${student.phone}`} className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.03 11.03 0 006.364 6.364l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg><span>Call</span></a>
                                    <a href={`https://wa.me/${student.phone}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.1-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg><span>WhatsApp</span></a>
                                    <a href={`mailto:${student.email}`} className="flex items-center space-x-2 text-sm text-red-600 dark:text-red-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg><span>Email</span></a>
                               </div>
                           </div>
                           {/* Guardian Contacts */}
                           <div className="space-y-2">
                               <p className="font-semibold text-gray-700 dark:text-gray-300">Guardian ({student.guardianName})</p>
                               <div className="flex flex-col space-y-2 items-start">
                                    <a href={`tel:${student.guardianPhone}`} className="flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.759a11.03 11.03 0 006.364 6.364l.759-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg><span>Call</span></a>
                                    <a href={`https://wa.me/${student.guardianPhone}`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="currentColor" viewBox="0 0 16 16"><path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.1-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/></svg><span>WhatsApp</span></a>
                                    <a href={`mailto:${student.guardianEmail}`} className="flex items-center space-x-2 text-sm text-red-600 dark:text-red-400 hover:underline"><svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg><span>Email</span></a>
                               </div>
                           </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

interface TeacherDashboardProps {
  students: Student[];
  onUpdateAssignment: (studentId: number, assignmentId: string, updatedData: Partial<StudentAssignment>) => void;
  onAddAssignment: (studentId: number, newAssignment: StudentAssignment) => void;
  onSendMessage: (studentId: number, message: string) => void;
}

type ActiveTab = 'analytics' | 'contacts' | 'resources';

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  onUpdateAssignment,
  onAddAssignment,
  onSendMessage
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('analytics');
  const [isEvaluationModalOpen, setEvaluationModalOpen] = useState(false);
  const [isNewAssignmentModalOpen, setNewAssignmentModalOpen] = useState(false);
  const [isMessageModalOpen, setMessageModalOpen] = useState(false);
  const [isDetailsModalOpen, setDetailsModalOpen] = useState(false);
  const [studentForModal, setStudentForModal] = useState<Student | null>(null);
  const [currentAssignment, setCurrentAssignment] = useState<StudentAssignment | null>(null);
  
  const handleViewDetails = (studentId: number) => {
    const student = students.find(s => s.id === studentId);
    if(student) {
        setStudentForModal(student);
        setDetailsModalOpen(true);
    }
  };
  
  const openEvaluationModal = (sa: StudentAssignment) => {
    setCurrentAssignment(sa);
    setEvaluationModalOpen(true);
  };

  const handleSaveEvaluation = (evaluation: Evaluation) => {
    if (studentForModal && currentAssignment) {
      onUpdateAssignment(studentForModal.id, currentAssignment.assignment.id, {
        evaluation,
        status: 'Graded',
      });
      setEvaluationModalOpen(false);
      setCurrentAssignment(null);
    }
  };
  
  const handleSaveNewAssignment = (title: string, description: string, dueDate: string) => {
    if(studentForModal) {
        const newAssignment: StudentAssignment = {
            assignment: {
                id: `new_${Date.now()}`,
                title,
                description,
                dueDate
            },
            status: 'Pending'
        };
        onAddAssignment(studentForModal.id, newAssignment);
        setNewAssignmentModalOpen(false);
    }
  };

  const handleSaveMessage = (message: string) => {
    if (studentForModal && message.trim()) {
        onSendMessage(studentForModal.id, message.trim());
        setMessageModalOpen(false);
    }
  };
  
  const getTabClass = (tabName: ActiveTab) => {
    return activeTab === tabName
      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300';
  };

  return (
    <div>
        <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button onClick={() => setActiveTab('analytics')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('analytics')}`}>
                Student Analytics
            </button>
            <button onClick={() => setActiveTab('contacts')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('contacts')}`}>
                Student Contacts
            </button>
            <button onClick={() => setActiveTab('resources')} className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-lg ${getTabClass('resources')}`}>
                Resources
            </button>
            </nav>
        </div>

        {activeTab === 'analytics' && (
            <StudentAnalyticsTable students={students} onViewDetails={handleViewDetails} />
        )}

        {activeTab === 'contacts' && (
            <StudentContacts students={students} />
        )}

        {activeTab === 'resources' && (
            <StudymateAI />
        )}
      
      {isDetailsModalOpen && studentForModal && (
          <AssignmentDetailsModal 
            student={studentForModal}
            onClose={() => setDetailsModalOpen(false)}
            onOpenEvaluationModal={openEvaluationModal}
            onOpenNewAssignmentModal={() => setNewAssignmentModalOpen(true)}
            onOpenSendMessageModal={() => setMessageModalOpen(true)}
          />
      )}

      {isEvaluationModalOpen && currentAssignment && (
        <EvaluationModal
          assignmentTitle={currentAssignment.assignment.title}
          onClose={() => setEvaluationModalOpen(false)}
          onSave={handleSaveEvaluation}
        />
      )}

      {isNewAssignmentModalOpen && (
          <NewAssignmentModal
             onClose={() => setNewAssignmentModalOpen(false)}
             onSave={handleSaveNewAssignment}
          />
      )}
      
      {isMessageModalOpen && studentForModal && (
          <SendMessageModal
             studentName={studentForModal.name}
             onClose={() => setMessageModalOpen(false)}
             onSave={handleSaveMessage}
          />
      )}
    </div>
  );
};

// Modals and other components remain here...

interface AssignmentDetailsModalProps {
    student: Student;
    onClose: () => void;
    onOpenEvaluationModal: (sa: StudentAssignment) => void;
    onOpenNewAssignmentModal: () => void;
    onOpenSendMessageModal: () => void;
}

const AssignmentDetailsModal: React.FC<AssignmentDetailsModalProps> = ({ student, onClose, onOpenEvaluationModal, onOpenNewAssignmentModal, onOpenSendMessageModal }) => {
    return (
        <Modal title={`Details for ${student.name}`} onClose={onClose}>
            <div className="space-y-6">
                <div className="flex justify-between items-start flex-wrap gap-4">
                    <div className="flex items-center space-x-4">
                        <img src={student.avatar} alt={student.name} className="w-16 h-16 rounded-full" />
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{student.name}</h2>
                            <p className="text-gray-500 dark:text-gray-400">Assignments & Grades</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <button onClick={onOpenSendMessageModal} className="px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" /><path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" /></svg>
                            <span>Send Message</span>
                        </button>
                        <button onClick={onOpenNewAssignmentModal} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" /></svg>
                            <span>New Assignment</span>
                        </button>
                    </div>
                </div>
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {student.assignments.length === 0 && <p className="text-gray-500 dark:text-gray-400">This student has no assignments.</p>}
                    {student.assignments.map((sa) => (
                        <div key={sa.assignment.id} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">{sa.assignment.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{sa.assignment.description}</p>
                                    <p className="text-xs text-gray-500 mt-2">Due: {sa.assignment.dueDate}</p>
                                </div>
                                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${sa.status === 'Graded' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'}`}>{sa.status}</span>
                            </div>
                            {sa.status === 'Graded' && sa.evaluation && (
                                <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700/50 rounded-md">
                                    <p className="font-semibold">Grade: <span className="font-bold text-blue-600 dark:text-blue-400">{sa.evaluation.grade}</span></p>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1"><span className="font-semibold">Feedback:</span> {sa.evaluation.feedback}</p>
                                </div>
                            )}
                            {sa.status === 'Pending' && (
                                <div className="mt-4 text-right">
                                    <button onClick={() => onOpenEvaluationModal(sa)} className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">Add Evaluation</button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </Modal>
    )
};


interface EvaluationModalProps {
    assignmentTitle: string;
    onClose: () => void;
    onSave: (evaluation: Evaluation) => void;
}

const EvaluationModal: React.FC<EvaluationModalProps> = ({ assignmentTitle, onClose, onSave }) => {
    const [grade, setGrade] = useState('');
    const [feedback, setFeedback] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ grade, feedback });
    };

    return (
        <Modal title={`Evaluate: ${assignmentTitle}`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="grade" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Grade</label>
                    <input type="text" id="grade" value={grade} onChange={(e) => setGrade(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div>
                    <label htmlFor="feedback" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Feedback</label>
                    <textarea id="feedback" value={feedback} onChange={(e) => setFeedback(e.target.value)} rows={4}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Save Evaluation</button>
                </div>
            </form>
        </Modal>
    );
};

interface NewAssignmentModalProps {
    onClose: () => void;
    onSave: (title: string, description: string, dueDate: string) => void;
}

const NewAssignmentModal: React.FC<NewAssignmentModalProps> = ({ onClose, onSave }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(title, description, dueDate);
    };

return (
        <Modal title="Create New Assignment" onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                    <input type="text" id="title" value={title} onChange={(e) => setTitle(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                 <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                    <textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} rows={3}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                 <div>
                    <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
                    <input type="date" id="dueDate" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Create Assignment</button>
                </div>
            </form>
        </Modal>
    );
};

interface SendMessageModalProps {
    studentName: string;
    onClose: () => void;
    onSave: (message: string) => void;
}

const SendMessageModal: React.FC<SendMessageModalProps> = ({ studentName, onClose, onSave }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(message);
    };

    return (
        <Modal title={`Send Message to ${studentName}`} onClose={onClose}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
                    <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={5}
                        className="mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" required />
                </div>
                <div className="flex justify-end space-x-2 pt-2">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700">Send Message</button>
                </div>
            </form>
        </Modal>
    );
};


export default TeacherDashboard;