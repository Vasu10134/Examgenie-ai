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
  // Banking Exams
  {
    id: "1",
    title: "SBI PO Preliminary Exam",
    description: "State Bank of India Probationary Officer preliminary examination covering reasoning, quantitative aptitude, and English language.",
    category: "banking",
    duration: 60,
    questions: 100,
    difficulty: "Intermediate",
    enrolled: 2500,
    rating: 4.6
  },
  {
    id: "2",
    title: "IBPS Clerk Main Exam",
    description: "Institute of Banking Personnel Selection Clerk main examination with comprehensive banking knowledge and computer aptitude.",
    category: "banking",
    duration: 160,
    questions: 190,
    difficulty: "Intermediate",
    enrolled: 1800,
    rating: 4.4
  },
  {
    id: "3",
    title: "RBI Grade B Phase 1",
    description: "Reserve Bank of India Grade B Officer Phase 1 examination covering general awareness, quantitative aptitude, and reasoning.",
    category: "banking",
    duration: 120,
    questions: 200,
    difficulty: "Advanced",
    enrolled: 1200,
    rating: 4.7
  },
  {
    id: "4",
    title: "NABARD Grade A",
    description: "National Bank for Agriculture and Rural Development Grade A examination for development officers.",
    category: "banking",
    duration: 120,
    questions: 200,
    difficulty: "Advanced",
    enrolled: 800,
    rating: 4.5
  },
  {
    id: "5",
    title: "SIDBI Assistant Manager",
    description: "Small Industries Development Bank of India Assistant Manager examination for financial sector professionals.",
    category: "banking",
    duration: 120,
    questions: 200,
    difficulty: "Advanced",
    enrolled: 600,
    rating: 4.3
  },
  
  // SSC Exams
  {
    id: "6",
    title: "SSC CGL Tier 1",
    description: "Staff Selection Commission Combined Graduate Level Tier 1 examination for various government posts.",
    category: "ssc",
    duration: 60,
    questions: 100,
    difficulty: "Intermediate",
    enrolled: 3500,
    rating: 4.5
  },
  {
    id: "7",
    title: "SSC CHSL",
    description: "Staff Selection Commission Combined Higher Secondary Level examination for clerical posts.",
    category: "ssc",
    duration: 60,
    questions: 100,
    difficulty: "Beginner",
    enrolled: 2800,
    rating: 4.3
  },
  {
    id: "8",
    title: "SSC MTS",
    description: "Staff Selection Commission Multi Tasking Staff examination for various government departments.",
    category: "ssc",
    duration: 90,
    questions: 100,
    difficulty: "Beginner",
    enrolled: 2200,
    rating: 4.2
  },
  {
    id: "9",
    title: "SSC Stenographer",
    description: "Staff Selection Commission Stenographer examination for stenography and typing skills.",
    category: "ssc",
    duration: 120,
    questions: 200,
    difficulty: "Intermediate",
    enrolled: 1500,
    rating: 4.4
  },
  
  // Railway Exams
  {
    id: "10",
    title: "RRB NTPC",
    description: "Railway Recruitment Board Non-Technical Popular Categories examination for various railway posts.",
    category: "railway",
    duration: 90,
    questions: 100,
    difficulty: "Intermediate",
    enrolled: 4000,
    rating: 4.4
  },
  {
    id: "11",
    title: "RRB Group D",
    description: "Railway Recruitment Board Group D examination for track maintainer and other technical posts.",
    category: "railway",
    duration: 90,
    questions: 100,
    difficulty: "Beginner",
    enrolled: 3200,
    rating: 4.2
  },
  {
    id: "12",
    title: "RRB JE",
    description: "Railway Recruitment Board Junior Engineer examination for technical positions in railways.",
    category: "railway",
    duration: 120,
    questions: 150,
    difficulty: "Advanced",
    enrolled: 1800,
    rating: 4.6
  },
  
  // Defense Exams
  {
    id: "13",
    title: "CDS (Combined Defence Services)",
    description: "Combined Defence Services examination for Army, Navy, and Air Force officer recruitment.",
    category: "defense",
    duration: 180,
    questions: 300,
    difficulty: "Advanced",
    enrolled: 2500,
    rating: 4.8
  },
  {
    id: "14",
    title: "AFCAT (Air Force Common Admission Test)",
    description: "Air Force Common Admission Test for Flying Branch and Ground Duty Branch officers.",
    category: "defense",
    duration: 120,
    questions: 100,
    difficulty: "Advanced",
    enrolled: 1800,
    rating: 4.7
  },
  {
    id: "15",
    title: "NDA (National Defence Academy)",
    description: "National Defence Academy examination for Army, Navy, and Air Force cadet recruitment.",
    category: "defense",
    duration: 150,
    questions: 270,
    difficulty: "Advanced",
    enrolled: 3000,
    rating: 4.6
  },
  {
    id: "16",
    title: "CAPF (Central Armed Police Forces)",
    description: "Central Armed Police Forces examination for various paramilitary forces.",
    category: "defense",
    duration: 120,
    questions: 200,
    difficulty: "Intermediate",
    enrolled: 2200,
    rating: 4.5
  }
];

export const mockCategories: Category[] = [
  { id: "banking", name: "Banking", count: 5 },
  { id: "ssc", name: "SSC", count: 4 },
  { id: "railway", name: "Railway", count: 3 },
  { id: "defense", name: "Defense", count: 4 }
];