export interface Exam {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: number;
  questions: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  enrolled: number;
  rating: number;
}

export interface Category {
  id: string;
  name: string;
  count: number;
}

export const mockExams: Exam[] = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    description: "Master the basics of JavaScript programming including variables, functions, and control structures.",
    category: "programming",
    duration: 60,
    questions: 50,
    difficulty: "Beginner",
    enrolled: 1250,
    rating: 4.5
  },
  {
    id: "2",
    title: "React Advanced Concepts",
    description: "Deep dive into React hooks, context API, performance optimization, and advanced patterns.",
    category: "programming",
    duration: 90,
    questions: 40,
    difficulty: "Advanced",
    enrolled: 850,
    rating: 4.8
  },
  {
    id: "3",
    title: "Database Design Principles",
    description: "Learn normalization, indexing, query optimization, and database design best practices.",
    category: "database",
    duration: 75,
    questions: 35,
    difficulty: "Intermediate",
    enrolled: 650,
    rating: 4.3
  },
  {
    id: "4",
    title: "Cloud Computing Basics",
    description: "Introduction to cloud services, AWS fundamentals, and cloud architecture patterns.",
    category: "cloud",
    duration: 120,
    questions: 60,
    difficulty: "Beginner",
    enrolled: 2100,
    rating: 4.6
  },
  {
    id: "5",
    title: "Machine Learning Algorithms",
    description: "Comprehensive guide to supervised and unsupervised learning algorithms and their applications.",
    category: "ai-ml",
    duration: 150,
    questions: 70,
    difficulty: "Advanced",
    enrolled: 450,
    rating: 4.7
  },
  {
    id: "6",
    title: "Cybersecurity Fundamentals",
    description: "Essential security concepts, threat analysis, encryption, and security best practices.",
    category: "security",
    duration: 100,
    questions: 45,
    difficulty: "Intermediate",
    enrolled: 890,
    rating: 4.4
  },
  {
    id: "7",
    title: "Data Structures & Algorithms",
    description: "Master essential data structures and algorithms for technical interviews and problem solving.",
    category: "programming",
    duration: 180,
    questions: 80,
    difficulty: "Advanced",
    enrolled: 1650,
    rating: 4.9
  },
  {
    id: "8",
    title: "Web Development Bootcamp",
    description: "Full-stack web development with HTML, CSS, JavaScript, and modern frameworks.",
    category: "web-dev",
    duration: 240,
    questions: 100,
    difficulty: "Beginner",
    enrolled: 3200,
    rating: 4.5
  }
];

export const mockCategories: Category[] = [
  { id: "programming", name: "Programming", count: 3 },
  { id: "web-dev", name: "Web Development", count: 1 },
  { id: "database", name: "Database", count: 1 },
  { id: "cloud", name: "Cloud Computing", count: 1 },
  { id: "ai-ml", name: "AI & Machine Learning", count: 1 },
  { id: "security", name: "Cybersecurity", count: 1 }
];