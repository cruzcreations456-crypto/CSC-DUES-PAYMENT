
import { GradePoint, Level, DueItem, DueStatus } from './types';

export const DUE_TEMPLATES = [
  { name: 'Departmental Dues', amount: 2000, description: 'Annual contribution for CS department maintenance and academic activities.' },
  { name: 'NACOS Dues', amount: 1500, description: 'National Association of Computing Students (AAU Chapter) membership fee.' },
  { name: 'Faculty Dues', amount: 1000, description: 'Faculty of Physical Sciences administrative development fee.' },
  { name: 'NAPSS Dues', amount: 500, description: 'Nigerian Association of Physical Science Students welfare contribution.' },
];

export const generateInitialDues = (): DueItem[] => {
  const allDues: DueItem[] = [];
  const levels = Object.values(Level);
  
  levels.forEach((level) => {
    DUE_TEMPLATES.forEach((template, index) => {
      allDues.push({
        id: `${level.replace(' ', '')}-${index}`,
        name: template.name,
        amount: template.amount,
        description: template.description,
        status: DueStatus.UNPAID,
        level: level as Level
      });
    });
  });
  
  return allDues;
};

export const GRADE_POINTS: GradePoint[] = [
  { grade: 'A', point: 5 },
  { grade: 'B', point: 4 },
  { grade: 'C', point: 3 },
  { grade: 'D', point: 2 },
  { grade: 'E', point: 1 },
  { grade: 'F', point: 0 },
];

export const COURSES = [
  // 100 LEVEL - FOUNDATION
  { id: '101', code: 'CSC 101', title: 'Introduction to Computer Science', units: 3, level: Level.L100, description: 'Functional components, data representation, and the evolution of computing.' },
  { id: '112', code: 'CSC 112', title: 'Introduction to Problem Solving', units: 2, level: Level.L100, description: 'Algorithmic thinking, flowcharts, and basic logical reasoning.' },
  { id: 'm101', code: 'MTH 101', title: 'Elementary Mathematics I', units: 3, level: Level.L100, description: 'Algebra, Trigonometry and elementary set theory.' },
  { id: 'p101', code: 'PHY 101', title: 'General Physics I', units: 3, level: Level.L100, description: 'Mechanics, thermal physics, and properties of matter.' },
  { id: 'g101', code: 'GST 101', title: 'Use of English', units: 2, level: Level.L100, description: 'Grammar, comprehension, and academic writing skills.' },
  { id: 'g102', code: 'GST 102', title: 'Philosophy & Human Existence', units: 2, level: Level.L100, description: 'Introduction to philosophical thought and logical analysis.' },

  // 200 LEVEL - CORE PROGRAMMING
  { id: '201', code: 'CSC 201', title: 'Computer Programming I (C)', units: 3, level: Level.L200, description: 'Structured programming using C language. Focus on syntax and logic.' },
  { id: '202', code: 'CSC 202', title: 'Computer Programming II (C++)', units: 3, level: Level.L200, description: 'Introduction to Object-Oriented concepts using C++.' },
  { id: '204', code: 'CSC 204', title: 'Data Structures', units: 3, level: Level.L200, description: 'Implementation of stacks, queues, and linked lists.' },
  { id: '208', code: 'CSC 208', title: 'Discrete Structures', units: 3, level: Level.L200, description: 'Mathematical logic, sets, and graph theory in computing.' },
  { id: '212', code: 'CSC 212', title: 'Computer Centre Management', units: 2, level: Level.L200, description: 'Administrative protocols for modern IT centers.' },
  { id: 's202', code: 'STA 202', title: 'Statistics for Physical Sciences', units: 2, level: Level.L200, description: 'Probability and statistical inference for researchers.' },

  // 300 LEVEL - PROFESSIONAL
  { id: '301', code: 'CSC 301', title: 'Operating Systems I', units: 3, level: Level.L300, description: 'Process management, memory allocation, and kernel architectures.' },
  { id: '305', code: 'CSC 305', title: 'Database Management I', units: 3, level: Level.L300, description: 'Relational database design and SQL fundamentals.' },
  { id: '310', code: 'CSC 310', title: 'Algorithms & Complexity', units: 3, level: Level.L300, description: 'Asymptotic notation and sorting/searching optimization.' },
  { id: '314', code: 'CSC 314', title: 'OO Programming (Java)', units: 3, level: Level.L300, description: 'Building robust applications using the Java platform.' },
  { id: '316', code: 'CSC 316', title: 'Software Engineering', units: 3, level: Level.L300, description: 'Software Development Life Cycle (SDLC) and methodology.' },
  { id: '399', code: 'CSC 399', title: 'SIWES (Industrial Training)', units: 6, level: Level.L300, description: 'Six months of professional experience in an IT firm.' },

  // 400 LEVEL - SPECIALIZATION
  { id: '401', code: 'CSC 401', title: 'Artificial Intelligence', units: 3, level: Level.L400, description: 'Search strategies, expert systems, and introductory ML.' },
  { id: '405', code: 'CSC 405', title: 'Data Comm. & Networking', units: 3, level: Level.L400, description: 'OSI models, TCP/IP, and network security protocols.' },
  { id: '411', code: 'CSC 411', title: 'Compiler Construction', units: 3, level: Level.L400, description: 'Grammar analysis, lexical parsing, and code generation.' },
  { id: '421', code: 'CSC 421', title: 'Final Year Project', units: 6, level: Level.L400, description: 'Independent research and software system implementation.' },
  { id: '441', code: 'CSC 441', title: 'Human Computer Interaction', units: 3, level: Level.L400, description: 'User-centric design and interface usability testing.' },
];
