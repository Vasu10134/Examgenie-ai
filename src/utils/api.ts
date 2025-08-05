const API_BASE_URL = 'https://examgenie-backend.onrender.com/api';

export interface Department {
  _id: string;
  name: string;
  description: string;
  totalCategory: number;
  category: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Exam {
  _id: string;
  name: string | {
    name: string;
    description: string;
    example_data?: any;
  };
  description: string;
  durationMinutes: number;
  totalQuestions: number | null;
  negativeMarking: string;
  difficulty: string;
  participants: number | string;
  category: string;
  level: string;
  type: string;
  attempts: string;
  instructions: string[];
  relatedExams: {
    name: string;
    totalQuestions: number | null;
    durationMinutes: number;
  }[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface SubCategory {
  _id: string;
  name: string;
  description: string;
  exams: Exam[];
}

export interface Category {
  _id: string;
  name: string;
  description: string;
  totalExams: number;
  exams: Exam[];
  subCategories: SubCategory[];
}

export interface DepartmentDetails {
  categories: Category[];
}

export const fetchDepartments = async (): Promise<Department[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/departments`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching departments:', error);
    throw error;
  }
};

export const fetchDepartmentDetails = async (departmentId: string): Promise<DepartmentDetails> => {
  try {
    const response = await fetch(`${API_BASE_URL}/departments/${departmentId}/details`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching department details:', error);
    throw error;
  }
};

export interface ExamSet {
  _id: string;
  name: string;
  description: string;
  difficulty: string;
  questions: number;
  duration: number;
  attempts: number;
  examId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ExamWithSets {
  exam: Exam;
  examSets: ExamSet[];
}

export const fetchExamDetails = async (examId: string): Promise<Exam> => {
  try {
    const response = await fetch(`${API_BASE_URL}/exam-details/${examId}`);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching exam details:', error);
    throw error;
  }
};

export const fetchExamWithSets = async (examId: string): Promise<ExamWithSets> => {
  try {
    const [examResponse, setsResponse] = await Promise.all([
      fetch(`${API_BASE_URL}/exam-details/${examId}`),
      fetch(`${API_BASE_URL}/exam-details/${examId}/sets`)
    ]);
    
    if (!examResponse.ok || !setsResponse.ok) {
      throw new Error(`HTTP error! exam: ${examResponse.status}, sets: ${setsResponse.status}`);
    }
    
    const exam = await examResponse.json();
    const examSets = await setsResponse.json();
    
    return { exam, examSets };
  } catch (error) {
    console.error('Error fetching exam with sets:', error);
    // Fallback: if sets endpoint doesn't exist, generate mock data
    const exam = await fetchExamDetails(examId);
    const examSets = generateMockExamSets(examId);
    return { exam, examSets };
  }
};

export interface DepartmentWithExams {
  _id: string;
  name: string;
  description: string;
  exams: Exam[];
}

export const fetchDepartmentsWithExams = async (): Promise<DepartmentWithExams[]> => {
  try {
    const response = await fetch(`${API_BASE_URL}/exams/departments-with-exams`);
    
    if (!response.ok) {
      console.error(`API Error: ${response.status} ${response.statusText}`);
      throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
    }
    
    const responseData = await response.json();
    console.log('Raw API response:', responseData);
    
    // Extract departments and exams from the nested structure
    const departments = responseData.data?.departments || [];
    const exams = responseData.data?.exams || [];
    
    console.log('Departments:', departments.length);
    console.log('Exams:', exams.length);
    
    // Group exams by department_id and create the DepartmentWithExams structure
    const departmentsWithExams: DepartmentWithExams[] = departments.map((dept: any) => {
      const departmentExams = exams.filter((exam: any) => exam.department_id === dept._id);
      
      return {
        _id: dept._id,
        name: dept.name,
        description: dept.description,
        exams: departmentExams
      };
    });
    
    console.log('Processed departments with exams:', departmentsWithExams.map(d => ({
      name: d.name,
      examCount: d.exams.length
    })));
    
    return departmentsWithExams;
  } catch (error) {
    console.error('Error fetching departments with exams:', error);
    throw error;
  }
};

// Temporary function to generate mock exam sets until API is ready
const generateMockExamSets = (examId: string): ExamSet[] => [
  {
    _id: `${examId}_easy_1`,
    name: "Basic Concepts",
    description: "Fundamental concepts and basic problems",
    difficulty: "Easy",
    questions: 15,
    duration: 30,
    attempts: 3,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: `${examId}_easy_2`,
    name: "Practice Set",
    description: "Quick practice questions for confidence building",
    difficulty: "Easy",
    questions: 10,
    duration: 20,
    attempts: 5,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: `${examId}_medium_1`,
    name: "Intermediate Problems",
    description: "Standard difficulty questions with practical applications",
    difficulty: "Medium",
    questions: 20,
    duration: 45,
    attempts: 2,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: `${examId}_medium_2`,
    name: "Mock Test 1",
    description: "Full-length mock test simulating real exam conditions",
    difficulty: "Medium",
    questions: 25,
    duration: 60,
    attempts: 2,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: `${examId}_hard_1`,
    name: "Advanced Applications",
    description: "Complex problems requiring deep understanding",
    difficulty: "Hard",
    questions: 15,
    duration: 45,
    attempts: 1,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    _id: `${examId}_hard_2`,
    name: "Final Assessment",
    description: "Comprehensive test covering all advanced topics",
    difficulty: "Hard",
    questions: 30,
    duration: 90,
    attempts: 1,
    examId,
    isActive: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];