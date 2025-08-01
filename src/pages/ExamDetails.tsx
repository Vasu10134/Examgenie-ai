import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { exams } from "@/data/examsInfo";
import { Button } from "@/components/ui/button";

const ExamDetails = () => {
  const { examId } = useParams();
  const navigate = useNavigate();
  const exam = exams.find((e) => e._id === examId);

  if (!exam) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-black">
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
    <div className="min-h-screen bg-white text-black p-6">
      <div className="max-w-6xl mx-auto">

        {/* 🔙 Back Button */}
        <Button
          variant="outline"
          className="mb-6 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
          onClick={() => navigate(-1)}
        >
          ← Back to Categories
        </Button>

        {/* ✅ Title + Description */}
        <h1 className="text-4xl font-bold mb-2">{exam.name}</h1>
        <p className="text-sm text-gray-700 mb-6">{exam.description}</p>

        {/* 📊 Exam Info + Start Section */}
        <div className="grid md:grid-cols-4 gap-6">
          {/* Overview */}
          <div className="bg-white border border-blue-600 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">📊 Exam Overview</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {/* Individual Stat Box */}
              <div className="border border-blue-600 rounded-md p-4 text-center">
                <p className="text-2xl font-bold">{exam.durationMinutes}</p>
                <p className="text-xs text-gray-600 mt-1">Minutes</p>
              </div>

              <div className="border border-blue-600 rounded-md p-4 text-center">
                <p className="text-2xl font-bold">{exam.totalQuestions}</p>
                <p className="text-xs text-gray-600 mt-1">Questions</p>
              </div>

              <div className="border border-blue-600 rounded-md p-4 text-center">
                <p className="text-2xl font-bold">{exam.participants || "N/A"}</p>
                <p className="text-xs text-gray-600 mt-1">Participants</p>
              </div>

              <div className="border border-blue-600 rounded-md p-4 text-center">
                <p className="text-2xl font-bold">{exam.difficulty || "Medium"}</p>
                <p className="text-xs text-gray-600 mt-1">Difficulty</p>
              </div>
            </div>
          </div>

          {/* Start Exam Card */}
          <div className="bg-white border border-blue-600 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">✅ Ready to Start?</h2>
            <p className="text-sm mb-4">Begin your <strong>{exam.name}</strong> examination now</p>
            <Button className="w-full mb-3 bg-blue-600 hover:bg-blue-700 text-white">
              Start Exam Now
            </Button>
            <Button
              variant="outline"
              className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white"
            >
              Practice Mode
            </Button>
          </div>
        </div>

        {/* 📝 Instructions */}
        <div className="bg-white border border-blue-600 rounded-lg p-6 my-6">
          <h2 className="text-lg font-semibold mb-4 text-blue-700">📝 Instructions</h2>
          <ul className="list-disc list-inside text-sm text-black space-y-1">
            <li>Total time allowed: {exam.durationMinutes} minutes</li>
            <li>Total questions: {exam.totalQuestions}</li>
            <li>Each question carries equal marks</li>
            <li>No negative marking</li>
            <li>You can review and change answers before submitting</li>
            <li>Stable internet connection required</li>
            <li>Do not refresh or close the browser</li>
            <li>Submit before time expires</li>
          </ul>
        </div>

        {/* Bottom Section */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Quick Facts */}
          <div className="bg-white border border-blue-600 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">⚡ Quick Facts</h2>
            <ul className="text-sm space-y-2">
              <li><strong>Category:</strong> {exam.category}</li>
              <li><strong>Level:</strong> {exam.difficulty || "Medium"}</li>
              <li><strong>Type:</strong> Multiple Choice</li>
              <li><strong>Attempts:</strong> Unlimited</li>
            </ul>
          </div>

          {/* Related Exams */}
          <div className="bg-white border border-blue-600 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4 text-blue-700">📚 Related Exams</h2>

            {relatedExams.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedExams.map((rel) => (
                  <div
                    key={rel._id}
                    className="border border-blue-600 rounded-md p-4"
                  >
                    <p className="text-base font-semibold text-black">{rel.name}</p>
                    <p className="text-sm text-gray-700 mt-1">
                      {rel.totalQuestions} questions • {rel.durationMinutes} mins
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-sm">No related exams found.</p>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ExamDetails;
