import type { Student, PreviousQuestionPaper, MockTest } from './types';

export const MOCK_STUDENTS: Student[] = [
  {
    id: 1,
    name: 'Alex Johnson',
    avatar: 'https://picsum.photos/seed/alex/100/100',
    plan: 'premium',
    email: 'alex.j@example.com',
    password: 'password123',
    phone: '1234567890',
    guardianName: 'Sarah Johnson',
    guardianEmail: 'parent.johnson@example.com',
    guardianPhone: '1112223333',
    assignments: [
      {
        assignment: {
          id: 'a1',
          title: 'History of Ancient Rome',
          description: 'Write a 1000-word essay on the fall of the Roman Empire.',
          dueDate: '2024-08-15',
        },
        status: 'Graded',
        evaluation: {
          grade: 'A-',
          feedback: 'Excellent work, Alex! Your analysis of the economic factors was particularly strong. Consider exploring the social aspects in more detail next time.',
        },
      },
      {
        assignment: {
          id: 'a2',
          title: 'Algebra II: Problem Set 5',
          description: 'Complete all problems on pages 45-47 of the textbook.',
          dueDate: '2024-08-20',
        },
        status: 'Pending',
      },
    ],
    attendance: 95,
    messages: ["Hi Alex, just a reminder about the upcoming deadline for the Algebra problem set. Let me know if you have any questions!"],
  },
  {
    id: 2,
    name: 'Maria Garcia',
    avatar: 'https://picsum.photos/seed/maria/100/100',
    plan: 'pro',
    email: 'maria.g@example.com',
    password: 'password123',
    phone: '2345678901',
    guardianName: 'Carlos Garcia',
    guardianEmail: 'parent.garcia@example.com',
    guardianPhone: '4445556666',
    assignments: [
      {
        assignment: {
          id: 'b1',
          title: 'Biology Lab Report: Photosynthesis',
          description: 'Document the experiment, results, and conclusion from the lab session.',
          dueDate: '2024-08-18',
        },
        status: 'Graded',
        evaluation: {
          grade: 'B+',
          feedback: 'Good report, Maria. Your data is well-presented, but the conclusion could be more detailed. Make sure to connect your findings back to the initial hypothesis more explicitly.',
        },
      },
    ],
    attendance: 88,
    messages: [],
  },
  {
    id: 3,
    name: 'Samuel Lee',
    avatar: 'https://picsum.photos/seed/samuel/100/100',
    plan: 'free',
    email: 'samuel.l@example.com',
    password: 'password123',
    phone: '3456789012',
    guardianName: 'Min-jun Lee',
    guardianEmail: 'parent.lee@example.com',
    guardianPhone: '7778889999',
    assignments: [
      {
        assignment: {
          id: 'c1',
          title: 'English Literature: "The Great Gatsby" Analysis',
          description: 'Analyze the theme of the American Dream in F. Scott Fitzgerald\'s novel.',
          dueDate: '2024-08-22',
        },
        status: 'Pending',
      },
       {
        assignment: {
          id: 'c2',
          title: 'World Geography Project',
          description: 'Create a presentation on the geographical features of South America.',
          dueDate: '2024-08-30',
        },
        status: 'Pending',
      },
    ],
    attendance: 74,
    messages: ["Samuel, your topic for the geography project looks great. I'm looking forward to seeing your presentation."],
  },
];


export const MOCK_PREVIOUS_QUESTIONS: PreviousQuestionPaper[] = [
  { id: 'pq1', subject: 'History', year: 2023, url: '#' },
  { id: 'pq2', subject: 'Algebra II', year: 2023, url: '#' },
  { id: 'pq3', subject: 'Biology', year: 2022, url: '#' },
  { id: 'pq4', subject: 'English Literature', year: 2022, url: '#' },
  { id: 'pq5', subject: 'World Geography', year: 2021, url: '#' },
];

export const MOCK_MOCK_TESTS: MockTest[] = [
  {
    id: 'mt1',
    subject: 'History of Ancient Rome',
    duration: 15,
    questions: [
      { id: 'q1_1', text: 'Who was the first emperor of Rome?', options: ['Julius Caesar', 'Augustus', 'Nero', 'Constantine'], correctAnswerIndex: 1 },
      { id: 'q1_2', text: 'The Punic Wars were fought between Rome and which other power?', options: ['Greece', 'Egypt', 'Carthage', 'Persia'], correctAnswerIndex: 2 },
      { id: 'q1_3', text: 'In what year did the Western Roman Empire fall?', options: ['476 AD', '1453 AD', '44 BC', '753 BC'], correctAnswerIndex: 0 },
      { id: 'q1_4', text: 'Which volcano famously erupted in 79 AD, destroying the city of Pompeii?', options: ['Mount Etna', 'Stromboli', 'Mount Vesuvius', 'Mount Fuji'], correctAnswerIndex: 2 },
      { id: 'q1_5', text: 'What was the name of the large amphitheater in Rome used for gladiatorial contests?', options: ['The Pantheon', 'The Colosseum', 'The Forum', 'Circus Maximus'], correctAnswerIndex: 1 },
    ]
  },
  {
    id: 'mt2',
    subject: 'Biology: Photosynthesis',
    duration: 10,
    questions: [
      { id: 'q2_1', text: 'What is the primary pigment used in photosynthesis?', options: ['Chlorophyll', 'Carotene', 'Xanthophyll', 'Melanin'], correctAnswerIndex: 0 },
      { id: 'q2_2', text: 'Which of these is a product of the light-dependent reactions?', options: ['Carbon Dioxide', 'Glucose', 'Oxygen', 'Water'], correctAnswerIndex: 2 },
      { id: 'q2_3', text: 'Where in the plant cell does photosynthesis take place?', options: ['Mitochondria', 'Nucleus', 'Ribosome', 'Chloroplasts'], correctAnswerIndex: 3 },
    ]
  }
];

export const FREE_PLAN_LIMITS = {
  PREVIOUS_QUESTIONS: 3,
  MOCK_TESTS: 1,
  RESEARCH_TIME_SECONDS: 15 * 60,
};