import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Users, BookOpen, Star, Calendar } from "lucide-react";
import Navigation from "@/components/Navigation";

// Exam data
const examData = {
    banking: {
        _id: "6889d48d3b0eef73965bc06d",
        name: "Banking",
        description: "Banking & Financial Services",
        totalCategory: 2,
        category: [
            {
                _id: "6889b87e249e153034160cfd",
                name: "SBI",
                description: "State Bank of India",
                totalExams: 2,
                sub_category: [
                    {
                        _id: "6889b87e249e153034160wfd",
                        name: "SBI PO",
                        description: "State Bank of India Probationary Officer",
                        totalExams: 2,
                        exams: [
                            {
                                id: "sbi-po-pre",
                                title: "SBI PO Prelims",
                                description: "State Bank of India PO Preliminary Examination",
                                duration: "3 months",
                                students: "35K+",
                                rating: 4.9,
                                lastUpdated: "1 day ago",
                                difficulty: "Hard",
                                pattern: "Online CBT - 100 Questions"
                            },
                            {
                                id: "sbi-po-mains",
                                title: "SBI PO Mains",
                                description: "State Bank of India PO Main Examination",
                                duration: "4 months",
                                students: "20K+",
                                rating: 4.8,
                                lastUpdated: "2 days ago",
                                difficulty: "Hard",
                                pattern: "Online CBT + Descriptive Test"
                            }
                        ]
                    },
                    {
                        _id: "6889b87e249e153034160cff",
                        name: "SBI CLERK",
                        description: "State Bank of India Clerk",
                        totalExams: 2,
                        exams: [
                            {
                                id: "sbi-clerk-pre",
                                title: "SBI Clerk Prelims",
                                description: "State Bank of India Clerk Preliminary Examination",
                                duration: "2 months",
                                students: "25K+",
                                rating: 4.6,
                                lastUpdated: "3 days ago",
                                difficulty: "Medium",
                                pattern: "Online CBT - 100 Questions"
                            },
                            {
                                id: "sbi-clerk-mains",
                                title: "SBI Clerk Mains",
                                description: "State Bank of India Clerk Main Examination",
                                duration: "3 months",
                                students: "18K+",
                                rating: 4.5,
                                lastUpdated: "1 week ago",
                                difficulty: "Medium",
                                pattern: "Online CBT - 190 Questions"
                            }
                        ]
                    }
                ]
            }
        ]
    },
    // ssc: {
    //     _id: "6889d48d3b0eef73965bc06e",
    //     name: "SSC",
    //     description: "Staff Selection Commission",
    //     totalCategory: 2,
    //     category: [
    //         {
    //             _id: "6889b87e249e153034160d01",
    //             name: "SSC CGL",
    //             description: "Combined Graduate Level",
    //             totalExams: 3,
    //             sub_category: [
    //                 {
    //                     _id: "6889b87e249e153034160d02",
    //                     name: "SSC CGL Tier 1",
    //                     description: "Combined Graduate Level - Tier 1",
    //                     totalExams: 1,
    //                     exams: [
    //                         {
    //                             id: "ssc-cgl-tier1",
    //                             title: "SSC CGL Tier 1",
    //                             description: "Combined Graduate Level Examination - Tier 1",
    //                             duration: "6 months",
    //                             students: "50K+",
    //                             rating: 4.9,
    //                             lastUpdated: "1 day ago",
    //                             difficulty: "Hard",
    //                             pattern: "CBT (Computer Based Test)"
    //                         }
    //                     ]
    //                 }
    //             ]
    //         }
    //     ]
    // }
};

const categoryData = [
    // {
    //     id: "ssc",
    //     title: "SSC",
    //     description: "Staff Selection Commission - Government job exams",
    //     examCount: 25,
    //     studentsCount: "50K+",
    //     icon: BookOpen,
    //     color: "from-blue-500 to-purple-600"
    // },
    {
        id: "banking",
        title: "Banking",
        description: "Bank PO, Clerk, and other banking exams",
        examCount: 18,
        studentsCount: "40K+",
        icon: BookOpen,
        color: "from-green-500 to-teal-600"
    },
    // {
    //     id: "railway",
    //     title: "Railway",
    //     description: "Railway Recruitment Board exams",
    //     examCount: 15,
    //     studentsCount: "35K+",
    //     icon: BookOpen,
    //     color: "from-orange-500 to-red-600"
    // },
    // {
    //     id: "defense",
    //     title: "Defense",
    //     description: "Army, Navy, Air Force recruitment exams",
    //     examCount: 12,
    //     studentsCount: "30K+",
    //     icon: BookOpen,
    //     color: "from-purple-500 to-indigo-600"
    // }
];


const CategoryExams = () => {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState("banking");

    const currentCategory = selectedCategory;
    const selectedCategoryData = examData[currentCategory];

    const handleStartExam = (examId: string) => {
        navigate(`/exam-details/${examId}`); // ✅ Navigate to details page
    };

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty.toLowerCase()) {
            case "easy":
                return "bg-green-100 text-green-800";
            case "medium":
                return "bg-yellow-100 text-yellow-800";
            case "hard":
                return "bg-red-100 text-red-800";
            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
            <Navigation />
            {/* Header */}
            <div className="bg-gradient-primary text-white pt-20">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex items-center gap-4 mb-4">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate('/categories')}
                            className="text-white hover:bg-white/20"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Categories
                        </Button>
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">
                            {selectedCategoryData?.name || "Exams"}
                        </h1>
                        <p className="text-white/90 text-lg">
                            {selectedCategoryData?.description || "Select a category to view exams"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Categories */}
                    <div className="lg:w-1/4">
                        <Card className="sticky top-8 bg-white shadow-card">
                            <CardHeader>
                                <CardTitle className="text-lg">Exam Categories</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <div className="space-y-1">
                                    {categoryData.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setSelectedCategory(cat.id)}
                                            className={`w-full p-4 text-left hover:bg-secondary/50 transition-colors border-l-4 ${currentCategory === cat.id
                                                ? "border-primary bg-primary/5 text-primary font-medium"
                                                : "border-transparent text-foreground"
                                                }`}
                                        >
                                            <div>
                                                <div className="font-medium">{cat.title}</div>
                                                <div className="text-sm text-muted-foreground mt-1">
                                                    {cat.description}
                                                </div>
                                                <Badge variant="secondary" className="mt-2 text-xs">
                                                    {cat.examCount} Exams
                                                </Badge>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Content */}
                    <div className="lg:w-3/4">
                        {!selectedCategoryData ? (
                            <div className="text-center py-12">
                                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-xl font-medium mb-2">Data not available</h3>
                                <p className="text-muted-foreground">
                                    No exams available for this category yet.
                                </p>
                            </div>
                        ) : (
                            selectedCategoryData.category.map((mainCat) =>
                                mainCat.sub_category.map((subcategory) => (
                                    <div key={subcategory._id} className="mb-10">
                                        <h3 className="text-xl font-bold text-primary">{subcategory.name}</h3>
                                        <p className="text-muted-foreground">{subcategory.description}</p>
                                        <Badge variant="outline" className="mt-2 mb-4">
                                            {subcategory.totalExams} Exams
                                        </Badge>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {subcategory.exams.map((exam) => (
                                                <Card
                                                    key={exam.id}
                                                    className="group hover:shadow-card-hover transition-all duration-300 bg-white border-border/50"
                                                >
                                                    <CardHeader>
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex-1">
                                                                <CardTitle className="text-xl group-hover:text-primary transition-colors">
                                                                    {exam.title}
                                                                </CardTitle>
                                                                <CardDescription className="mt-2 text-base">
                                                                    {exam.description}
                                                                </CardDescription>
                                                            </div>
                                                            <div className="flex items-center gap-1 ml-4">
                                                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                                                <span className="text-sm font-medium">{exam.rating}</span>
                                                            </div>
                                                        </div>
                                                    </CardHeader>
                                                    <CardContent>
                                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                <Clock className="h-4 w-4" />
                                                                <span>{exam.duration}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                <Users className="h-4 w-4" />
                                                                <span>{exam.students}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                                <Calendar className="h-4 w-4" />
                                                                <span>Updated {exam.lastUpdated}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <Badge className={`text-xs ${getDifficultyColor(exam.difficulty)}`}>
                                                                    {exam.difficulty}
                                                                </Badge>
                                                            </div>
                                                        </div>

                                                        <div className="mb-4 p-3 bg-secondary/30 rounded-lg">
                                                            <div className="flex items-center gap-2 text-sm">
                                                                <BookOpen className="h-4 w-4 text-primary" />
                                                                <span className="font-medium">Exam Pattern:</span>
                                                            </div>
                                                            <p className="text-sm text-muted-foreground mt-1">
                                                                {exam.pattern}
                                                            </p>
                                                        </div>

                                                        <Button className="w-full" onClick={() => handleStartExam(exam.id)}>
                                                            Start Preparation
                                                        </Button>
                                                    </CardContent>
                                                </Card>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryExams;