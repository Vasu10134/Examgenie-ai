import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, FileText, Users, PlayCircle, CheckCircle, AlertCircle, Timer, TrendingUp } from "lucide-react";
import { ExamSection } from "@/utils/api";

interface SectionSelectorProps {
  sections: ExamSection[];
  onSectionSelect: (sectionId: string) => void;
  isLoading?: boolean;
  examTitle: string;
  totalQuestions?: number;
}

export const SectionSelector: React.FC<SectionSelectorProps> = ({
  sections,
  onSectionSelect,
  isLoading = false,
  examTitle,
  totalQuestions = 0
}) => {
  const formatTime = (minutes: number) => {
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    }
    return `${minutes}m`;
  };

  const formatTimeFromSeconds = (seconds: number) => {
    if (seconds <= 0) return '0m';
    const minutes = Math.floor(seconds / 60);
    if (minutes >= 60) {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;
      return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
    }
    return `${minutes}m`;
  };

  const getQuestionsPerSection = () => {
    return totalQuestions > 0 ? Math.ceil(totalQuestions / sections.length) : 'TBD';
  };

  const getBorderColor = (status: string) => {
    switch (status) {
      case 'not_started': return 'border-l-blue-500';
      case 'in_progress': return 'border-l-amber-500';
      case 'completed': return 'border-l-green-500';
      case 'expired': return 'border-l-red-500';
      default: return 'border-l-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'not_started': return <PlayCircle className="w-5 h-5 text-blue-500" />;
      case 'in_progress': return <Timer className="w-5 h-5 text-amber-500" />;
      case 'completed': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'expired': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getProgressPercentage = (section: ExamSection) => {
    if (section.status === 'not_started') return 0;
    if (section.status === 'completed') return 100;
    if (section.status === 'expired') return 100;
    
    const totalSeconds = section.durationMinutes * 60;
    const spentSeconds = section.timeSpentSeconds || 0;
    return Math.min(Math.round((spentSeconds / totalSeconds) * 100), 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent mb-4">
            {examTitle}
          </h1>
          <div className="flex justify-center gap-8 mb-6">
            <div className="bg-white rounded-2xl p-6 shadow-md border border-blue-100 text-center min-w-[140px]">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500 rounded-xl mb-3">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <p className="text-3xl font-bold text-blue-600 mb-1">{totalQuestions}</p>
              <p className="text-sm font-medium text-gray-600">Total Questions</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md border border-purple-100 text-center min-w-[140px]">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-500 rounded-xl mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <p className="text-3xl font-bold text-purple-600 mb-1">{sections.length}</p>
              <p className="text-sm font-medium text-gray-600">Sections</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md border border-green-100 text-center min-w-[140px]">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500 rounded-xl mb-3">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <p className="text-3xl font-bold text-green-600 mb-1">
                {sections.reduce((total, section) => total + section.durationMinutes, 0)} min
              </p>
              <p className="text-sm font-medium text-gray-600">Total Duration</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 font-medium">
            Select a section to begin your examination
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {sections.map((section, index) => (
            <Card 
              key={section.sectionId} 
              className={`group hover:shadow-2xl transition-all duration-300 cursor-pointer border-l-4 ${getBorderColor(section.status)} ${
                section.status === 'not_started' ? 'hover:scale-[1.02] hover:-translate-y-1 shadow-lg' : 'hover:shadow-lg'
              } ${section.status === 'expired' ? 'opacity-75' : ''} bg-white`}
              onClick={() => section.status !== 'expired' && section.status !== 'completed' && onSectionSelect(section.sectionId)}
            >
              <CardHeader className="pb-6">
                <div className="flex items-center justify-between mb-4">
                  <CardTitle className="text-2xl font-bold flex items-center gap-3">
                    {getStatusIcon(section.status)}
                    <span className="group-hover:text-blue-600 transition-colors duration-200">
                      {section.name}
                    </span>
                  </CardTitle>
                  <Badge variant="secondary" className="text-sm font-medium px-4 py-2 bg-gray-100 text-gray-700">
                    Section {index + 1}
                  </Badge>
                </div>
                
                <div className="flex justify-between items-center mb-5">
                  <Badge 
                    variant={section.status === 'not_started' ? 'outline' : 'default'}
                    className={`text-sm font-semibold flex items-center gap-2 px-4 py-2 ${
                      section.status === 'not_started' ? 'text-blue-600 border-blue-300 bg-blue-50' :
                      section.status === 'in_progress' ? 'bg-amber-500 text-white' :
                      section.status === 'completed' ? 'bg-green-500 text-white' :
                      'bg-red-500 text-white'
                    }`}
                  >
                    {section.status === 'not_started' && <PlayCircle className="w-3 h-3" />}
                    {section.status === 'in_progress' && <Timer className="w-3 h-3" />}
                    {section.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                    {section.status === 'expired' && <AlertCircle className="w-3 h-3" />}
                    {section.status === 'not_started' ? 'Ready to Start' :
                     section.status === 'in_progress' ? 'In Progress' :
                     section.status === 'completed' ? 'Completed' : 'Expired'}
                  </Badge>
                </div>

                {section.status !== 'not_started' && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{getProgressPercentage(section)}%</span>
                    </div>
                    <Progress 
                      value={getProgressPercentage(section)} 
                      className={`h-2 ${
                        section.status === 'completed' ? '[&>div]:bg-green-500' :
                        section.status === 'expired' ? '[&>div]:bg-red-500' :
                        '[&>div]:bg-amber-500'
                      }`}
                    />
                  </div>
                )}
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl flex items-center gap-3 group-hover:from-blue-100 group-hover:to-blue-200 transition-all duration-200 border border-blue-200">
                    <div className="bg-blue-500 p-2 rounded-lg">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Duration</p>
                      <p className="text-blue-700 font-bold text-lg">{formatTime(section.durationMinutes)}</p>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl flex items-center gap-3 group-hover:from-purple-100 group-hover:to-purple-200 transition-all duration-200 border border-purple-200">
                    <div className="bg-purple-500 p-2 rounded-lg">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">Questions</p>
                      <p className="text-purple-700 font-bold text-lg">~{getQuestionsPerSection()}</p>
                    </div>
                  </div>
                </div>
                
                {section.status !== 'not_started' && (
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between text-sm mb-3">
                      <span className="font-semibold text-gray-700 flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        Time Status:
                      </span>
                      <span className={`font-bold px-2 py-1 rounded text-xs ${
                        section.remainingSeconds > 0 
                          ? 'text-blue-700 bg-blue-100' 
                          : 'text-red-700 bg-red-100'
                      }`}>
                        {section.remainingSeconds > 0 
                          ? `${formatTimeFromSeconds(section.remainingSeconds)} remaining`
                          : 'Time expired'
                        }
                      </span>
                    </div>
                    {section.timeSpentSeconds > 0 && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 flex items-center gap-2">
                          <Timer className="w-4 h-4" />
                          Time spent:
                        </span>
                        <span className="text-gray-800 font-semibold bg-white px-2 py-1 rounded text-xs">
                          {formatTimeFromSeconds(section.timeSpentSeconds)}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <Button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onSectionSelect(section.sectionId);
                  }}
                  disabled={isLoading || section.status === 'expired' || section.status === 'completed'}
                  className={`w-full flex items-center justify-center gap-3 font-bold text-base py-4 rounded-xl transition-all duration-200 ${
                    section.status === 'not_started' 
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl transform hover:scale-[1.02]' 
                      : section.status === 'in_progress'
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-lg hover:shadow-xl'
                      : 'bg-gray-100 text-gray-500 cursor-not-allowed border border-gray-200'
                  }`}
                  variant={section.status === 'not_started' || section.status === 'in_progress' ? 'default' : 'outline'}
                >
                  {section.status === 'not_started' && <PlayCircle className="w-5 h-5" />}
                  {section.status === 'in_progress' && <Timer className="w-5 h-5" />}
                  {section.status === 'completed' && <CheckCircle className="w-5 h-5" />}
                  {section.status === 'expired' && <AlertCircle className="w-5 h-5" />}
                  
                  {isLoading ? 'Loading...' : 
                   section.status === 'not_started' ? 'Start Section' :
                   section.status === 'in_progress' ? 'Resume Section' :
                   section.status === 'completed' ? 'Completed' : 'Expired'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 max-w-6xl mx-auto">
          <Card className="bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 border-indigo-200 shadow-xl">
            <CardContent className="p-10">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 text-2xl mb-2">
                  Important Instructions
                </h3>
                <p className="text-gray-600">Please read carefully before starting your examination</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-blue-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-500 p-3 rounded-lg flex-shrink-0">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Timer Start</h4>
                        <p className="text-gray-600">Once you start a section, the timer will begin immediately</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-amber-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start gap-4">
                      <div className="bg-amber-500 p-3 rounded-lg flex-shrink-0">
                        <Timer className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Time Limits</h4>
                        <p className="text-gray-600">Each section must be completed within its allocated time</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl border border-green-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start gap-4">
                      <div className="bg-green-500 p-3 rounded-lg flex-shrink-0">
                        <AlertCircle className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Connection</h4>
                        <p className="text-gray-600">Ensure stable internet connection throughout the exam</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-purple-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-start gap-4">
                      <div className="bg-purple-500 p-3 rounded-lg flex-shrink-0">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-900 text-lg mb-2">Navigation</h4>
                        <p className="text-gray-600">You can switch between sections during the exam</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SectionSelector;