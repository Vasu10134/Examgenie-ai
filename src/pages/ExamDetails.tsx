import React from "react";
import { Button } from "@/components/ui/button";
import { useParams, useNavigate } from "react-router-dom";
import { exams } from "@/data/examsInfo";

const ExamDetails = () => {

  const { examId } = useParams();
  const exam = exams.find((e) => e._id === examId);
  const navigate = useNavigate();

  if (!exam) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Exam not found.
      </div>
    );
  }

  const relatedExams = exams
    .filter((e) => e.category === exam.category && e._id !== exam._id)
    .slice(0, 3);

  const handleStartExam = () => {
    navigate("/test", {
      state: {
        examId: exam._id,
        mode: "exam",
      },
    });
  };

  const handlePracticeMode = () => {
    navigate("/test", {
      state: {
        examId: exam._id,
        mode: "practice",
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-t from-black via-gray-900 to-indigo-600 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <h1 className="text-4xl font-bold mb-2">{exam.name}</h1>
        <p className="text-sm text-gray-300 mb-6">{exam.description}</p>

        {/* Grid: Overview + Start Card */}
        <div className="grid md:grid-cols-4 gap-6">
          {/* Overview */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4">📊 Exam Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xl font-bold">{exam.durationMinutes}</p>
                <p className="text-xs text-gray-400">Minutes</p>
              </div>
              <div>
                <p className="text-xl font-bold">{exam.totalQuestions}</p>
                <p className="text-xs text-gray-400">Questions</p>
              </div>
              <div>
                <p className="text-xl font-bold">{exam.participants || "N/A"}</p>
                <p className="text-xs text-gray-400">Participants</p>
              </div>
              <div>
                <p className="text-xl font-bold text-yellow-400">{exam.difficulty || "Medium"}</p>
                <p className="text-xs text-gray-400">Difficulty</p>
              </div>
            </div>
          </div>

          {/* Start Exam Card */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4">Ready to Start?</h2>
            <p className="text-sm mb-4">Begin your {exam.name} examination now</p>
            <Button onClick={handleStartExam} className="w-full mb-3 bg-purple-600 hover:bg-purple-700">
              Start Exam Now
            </Button>
            <Button onClick={handlePracticeMode} className="w-full bg-black text-white hover:bg-gray-900">
              Practice Mode
            </Button>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-black/30 border border-gray-700 rounded-lg p-6 my-6">
          <h2 className="text-lg font-semibold mb-4">📝 Instructions</h2>
          <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
            <li>Total time allowed: {exam.durationMinutes} minutes</li>
            <li>Total questions: {exam.totalQuestions}</li>
            <li>Each question carries equal marks</li>
            <li>There is no negative marking</li>
            <li>You can review and change your answers before submitting</li>
            <li>Make sure you have a stable internet connection</li>
            <li>Do not refresh or close the browser during the exam</li>
            <li>Submit your exam before the time expires</li>
          </ul>
        </div>

        {/* Bottom Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Quick Facts */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4">⚡ Quick Facts</h2>
            <ul className="text-sm space-y-2">
              <li>
                <strong>Category:</strong>{" "}
                <span className="text-yellow-400">{exam.category}</span>
              </li>
              <li>
                <strong>Level:</strong>{" "}
                <span className="text-yellow-400">{exam.difficulty || "Medium"}</span>
              </li>
              <li>
                <strong>Type:</strong> Multiple Choice
              </li>
              <li>
                <strong>Attempts:</strong> Unlimited
              </li>
            </ul>
          </div>

          {/* Related Exams */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4">📚 Related Exams</h2>
            <ul className="text-sm space-y-2">
              {relatedExams.map((rel) => (
                <li key={rel._id}>
                  <strong>{rel.name}</strong>
                  <br />
                  <span className="text-gray-400">
                    {rel.totalQuestions} questions • {rel.durationMinutes} mins
                  </span>
                </li>
              ))}
              {relatedExams.length === 0 && (
                <p className="text-gray-400 text-sm">No related exams found.</p>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamDetails;
