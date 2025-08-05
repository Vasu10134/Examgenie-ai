import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Users, BookOpen, Star, Calendar, Loader2, ChevronDown, ChevronLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import { fetchDepartmentDetails, DepartmentDetails, Category, Exam } from "@/utils/api";
import { useIsMobile } from "@/hooks/use-mobile";

const CategoryExams = () => {
    const navigate = useNavigate();
    const { departmentId } = useParams<{ departmentId: string }>();
    const [departmentData, setDepartmentData] = useState<DepartmentDetails | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const isMobile = useIsMobile();
    
    // Mobile-specific state
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

    useEffect(() => {
        const loadDepartmentDetails = async () => {
            if (!departmentId) {
                setError("Department ID is required");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                console.log('Fetching department details for ID:', departmentId);
                const data = await fetchDepartmentDetails(departmentId);
                console.log('Department data received:', data);
                setDepartmentData(data);
                
                // Set the first category as selected by default (after sorting)
                if (data.categories && data.categories.length > 0) {
                    const sortedCategories = [...data.categories].sort((a, b) => a.name.localeCompare(b.name));
                    setSelectedCategory(sortedCategories[0]._id);
                    console.log('Selected first category (sorted):', sortedCategories[0].name, sortedCategories[0]._id);
                }
            } catch (err) {
                setError("Failed to load department details");
                console.error('Error loading department details:', err);
            } finally {
                setLoading(false);
            }
        };

        loadDepartmentDetails();
    }, [departmentId]);

    const selectedCategoryData = departmentData?.categories.find(cat => cat._id === selectedCategory);

    // Mobile-specific handlers
    const handleMobileCategoryClick = (categoryId: string) => {
        console.log('Category clicked:', categoryId);
        setExpandedCategories(prev => {
            const newSet = new Set(prev);
            if (newSet.has(categoryId)) {
                newSet.delete(categoryId);
                console.log('Category collapsed:', categoryId);
            } else {
                newSet.add(categoryId);
                console.log('Category expanded:', categoryId);
            }
            return newSet;
        });
    };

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

    const getExamName = (name: string | { name: string; description: string; example_data?: any }) => {
        if (typeof name === 'string') {
            return name;
        }
        return name.name || 'Unnamed Exam';
    };

    const formatParticipants = (participants: number | string) => {
        if (typeof participants === 'number') {
            return participants.toLocaleString();
        }
        return participants || "N/A";
    };

    const ExamCard = ({ exam, onStartExam, getDifficultyColor }: {
        exam: Exam;
        onStartExam: (examId: string) => void;
        getDifficultyColor: (difficulty: string) => string;
    }) => (
        <Card className={`group hover:shadow-card-hover transition-all duration-300 bg-white border-border/50 ${isMobile ? 'border-2 border-black hover:border-blue-500' : ''}`}>
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className={`text-xl transition-colors ${isMobile ? 'text-black group-hover:text-blue-600' : 'group-hover:text-primary'}`}>
                            {getExamName(exam.name)}
                        </CardTitle>
                        <CardDescription className={`mt-2 text-base ${isMobile ? 'text-black' : ''}`}>
                            {exam.description}
                        </CardDescription>
                    </div>
                    <div className="flex items-center gap-1 ml-4">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">4.5</span>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{exam.durationMinutes} mins</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{formatParticipants(exam.participants)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Active</span>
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
                        {exam.type} - {exam.totalQuestions || "N/A"} Questions
                    </p>
                </div>

                <Button 
                    className="w-full" 
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        onStartExam(exam._id);
                    }}
                >
                    Start Preparation
                </Button>
            </CardContent>
        </Card>
    );

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
                <Navigation />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
                        <p className="text-muted-foreground">Loading department details...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20">
                <Navigation />
                <div className="flex items-center justify-center min-h-[60vh]">
                    <div className="text-center">
                        <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-medium mb-2">Error Loading Data</h3>
                        <p className="text-muted-foreground mb-4">{error}</p>
                        <Button onClick={() => window.location.reload()}>
                            Try Again
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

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
                            className="text-blue-600 bg-white hover:bg-gray-50 rounded-full px-4 py-2 shadow-sm"
                        >
                            <ArrowLeft className="h-4 w-4 mr-2" />
                            Back to Categories
                        </Button>
                    </div>
                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">
                            {selectedCategoryData?.name || "Department Exams"}
                        </h1>
                        <p className="text-white/90 text-lg">
                            {selectedCategoryData?.description || "Select a category to view exams"}
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8">
                {isMobile ? (
                    // Mobile View
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-black mb-6">All Exam Categories</h2>
                        <div className="space-y-4">
                            {departmentData?.categories
                                .sort((a, b) => a.name.localeCompare(b.name))
                                .map((category) => (
                                <div key={category._id} className="space-y-4">
                                    <Card 
                                        className={`border-2 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-all ${
                                            expandedCategories.has(category._id) 
                                                ? 'border-blue-500 bg-blue-50' 
                                                : 'border-blue-500'
                                        }`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleMobileCategoryClick(category._id);
                                        }}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div className="flex-1">
                                                <h3 className={`text-lg font-semibold mb-2 transition-colors ${
                                                    expandedCategories.has(category._id) ? 'text-blue-600' : 'text-black'
                                                }`}>
                                                    {category.name}
                                                </h3>
                                                <p className={`text-sm mb-3 transition-colors ${
                                                    expandedCategories.has(category._id) ? 'text-blue-600' : 'text-black'
                                                }`}>
                                                    {category.description}
                                                </p>
                                                <Badge variant="secondary" className="text-xs">
                                                    {category.totalExams} Exams
                                                </Badge>
                                            </div>
                                            <div className="transition-colors duration-200">
                                                {!expandedCategories.has(category._id) ? (
                                                    <ChevronLeft className={`h-5 w-5 text-blue-600`} />
                                                ) : (
                                                    <ChevronDown className={`h-5 w-5 text-black`} />
                                                )}
                                            </div>
                                        </div>
                                    </Card>
                                    
                                    {/* Expanded content */}
                                    {expandedCategories.has(category._id) && (
                                        <div className="ml-4 space-y-4">
                                            {/* Direct Exams (if any) */}
                                            {category.exams && category.exams.length > 0 && (
                                                <div className="space-y-4">
                                                    <h4 className="text-lg font-semibold text-black">{category.name} Exams</h4>
                                                    <div className="grid grid-cols-1 gap-4">
                                                        {category.exams.map((exam) => (
                                                            <ExamCard 
                                                                key={exam._id} 
                                                                exam={exam} 
                                                                onStartExam={handleStartExam}
                                                                getDifficultyColor={getDifficultyColor}
                                                            />
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                                                                         {/* SubCategories (if any) */}
                                             {category.subCategories && category.subCategories.length > 0 && 
                                                 category.subCategories.map((subcategory) => (
                                                     <div key={subcategory._id} className="border-2 rounded-lg p-4 border-blue-700">
                                                        <h3 className="text-xl font-bold text-black mb-2">{subcategory.name}</h3>
                                                        <p className="text-black mb-3">{subcategory.description}</p>
                                                        <Badge variant="outline" className="mb-4">
                                                            {subcategory.exams.length} Exams
                                                        </Badge>

                                                        <div className="grid grid-cols-1 gap-4">
                                                            {subcategory.exams.map((exam) => (
                                                                <ExamCard 
                                                                    key={exam._id} 
                                                                    exam={exam} 
                                                                    onStartExam={handleStartExam}
                                                                    getDifficultyColor={getDifficultyColor}
                                                                />
                                                            ))}
                                                        </div>
                                                    </div>
                                                ))
                                            }
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    // Desktop View - Keep existing layout
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar - Categories */}
                        <div className="lg:w-1/4">
                            <Card className="sticky top-8 bg-white shadow-card">
                                <CardHeader>
                                    <CardTitle className="text-lg">Exam Categories</CardTitle>
                                </CardHeader>
                                <CardContent className="p-0">
                                    <div className="space-y-1">
                                        {departmentData?.categories
                                            .sort((a, b) => a.name.localeCompare(b.name))
                                            .map((category) => (
                                            <div
                                                key={category._id}
                                                className={`border-2 rounded-lg p-1 mb-2 ${
                                                    selectedCategory === category._id
                                                        ? "border-blue-500 bg-blue-50"
                                                        : "border-blue-500"
                                                }`}
                                            >
                                                <button
                                                    onClick={() => setSelectedCategory(category._id)}
                                                    className={`w-full p-4 text-left hover:bg-secondary/50 transition-colors ${
                                                        selectedCategory === category._id
                                                            ? "text-blue-700 font-medium"
                                                            : "text-foreground"
                                                    }`}
                                                >
                                                    <div>
                                                        <div className="font-medium">{category.name}</div>
                                                        <div className="text-sm text-muted-foreground mt-1">
                                                            {category.description}
                                                        </div>
                                                        <Badge variant="secondary" className="mt-2 text-xs">
                                                            {category.totalExams} Exams
                                                        </Badge>
                                                    </div>
                                                </button>
                                            </div>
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
                                <div>
                                    {/* Direct Exams (if any) */}
                                    {selectedCategoryData.exams && selectedCategoryData.exams.length > 0 && (
                                        <div className="mb-10">
                                            <h3 className="text-xl font-bold text-primary mb-4">
                                                {selectedCategoryData.name} Exams
                                            </h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {selectedCategoryData.exams.map((exam) => (
                                                    <ExamCard 
                                                        key={exam._id} 
                                                        exam={exam} 
                                                        onStartExam={handleStartExam}
                                                        getDifficultyColor={getDifficultyColor}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* SubCategories (if any) */}
                                    {selectedCategoryData.subCategories && selectedCategoryData.subCategories.length > 0 && 
                                        selectedCategoryData.subCategories.map((subcategory) => (
                                            <div key={subcategory._id} className="mb-10 border-2 border-blue-500 rounded-lg p-4">
                                                <h3 className="text-xl font-bold text-primary">{subcategory.name}</h3>
                                                <p className="text-muted-foreground">{subcategory.description}</p>
                                                <Badge variant="outline" className="mt-2 mb-4">
                                                    {subcategory.exams.length} Exams
                                                </Badge>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {subcategory.exams.map((exam) => (
                                                        <ExamCard 
                                                            key={exam._id} 
                                                            exam={exam} 
                                                            onStartExam={handleStartExam}
                                                            getDifficultyColor={getDifficultyColor}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        ))
                                    }
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CategoryExams;