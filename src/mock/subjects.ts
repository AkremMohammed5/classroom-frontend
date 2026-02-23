import { Subjects } from "../types/index.ts";

export const mockSubjects: Subjects[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description: "Fundamental concepts of computing, programming basics, and problem-solving using Python.",
    created_at: "2024-01-15T10:00:00Z"
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description: "Continuation of single-variable calculus covering integration techniques, sequences, and series.",
    created_at: "2024-01-15T11:00:00Z"
  },
  {
    id: 3,
    code: "HIST310",
    name: "Modern World History",
    department: "History",
    description: "Survey of major global events from the 18th century to present, focusing on political and social change.",
    created_at: "2024-01-15T12:00:00Z"
  }
];

export default mockSubjects;
