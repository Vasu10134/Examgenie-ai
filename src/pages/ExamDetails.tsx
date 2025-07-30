import React from "react";
import { Button } from "@/components/ui/button";

const ExamDetails = () => {
  return (
    <div className="min-h-screen bg-gradient-to-t from-black via-gray-900 to-indigo-600 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Section: Title + Description */}
        <h1 className="text-4xl font-bold mb-2">IBPS Clerk</h1>
        <p className="text-sm text-gray-300 mb-6">Institute of Banking Personnel Selection Clerk exam</p>

        {/* ⬇️ 4 Column Grid (Exam Overview + Start Exam Card) */}
        <div className="grid md:grid-cols-4 gap-6">
          {/* Exam Overview */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4">📊 Exam Overview</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-xl font-bold">120</p>
                <p className="text-xs text-gray-400">Minutes</p>
              </div>
              <div>
                <p className="text-xl font-bold">100</p>
                <p className="text-xs text-gray-400">Questions</p>
              </div>
              <div>
                <p className="text-xl font-bold">89,000</p>
                <p className="text-xs text-gray-400">Participants</p>
              </div>
              <div>
                <p className="text-xl font-bold text-yellow-400">Medium</p>
                <p className="text-xs text-gray-400">Difficulty</p>
              </div>
            </div>
          </div>

          {/* Start Exam Card */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4 col-span-2">
            <h2 className="text-lg font-semibold mb-4">Ready to Start?</h2>
            <p className="text-sm mb-4">Begin your IBPS Clerk examination now</p>
            <Button className="w-full mb-3 bg-purple-600 hover:bg-purple-700">
              Start Exam Now
            </Button>
            <Button className="w-full bg-black text-white hover:bg-gray-900">
              Practice Mode
            </Button>
          </div>
        </div> {/* ✅ closing 4-col grid */}

        {/* Instructions Section */}
        <div className="bg-black/30 border border-gray-700 rounded-lg p-6 my-6">
          <h2 className="text-lg font-semibold mb-4">📝 Instructions</h2>
          <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
            <li>Total time allowed: 120 minutes</li>
            <li>Total questions: 100</li>
            <li>Each question carries equal marks</li>
            <li>There is no negative marking</li>
            <li>You can review and change your answers before submitting</li>
            <li>Make sure you have a stable internet connection</li>
            <li>Do not refresh or close the browser during the exam</li>
            <li>Submit your exam before the time expires</li>
          </ul>
        </div>

        {/* Bottom Grid: Quick Facts & Related Exams */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Quick Facts */}
          <div className="bg-black/30 border border-gray-700 rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4">⚡ Quick Facts</h2>
            <ul className="text-sm space-y-2">
              <li>
                <strong>Category:</strong>{" "}
                <span className="text-yellow-400">Banking & Finance</span>
              </li>
              <li>
                <strong>Level:</strong>{" "}
                <span className="text-yellow-400">Medium</span>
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
              <li>
                <strong>SBI PO (Probationary Officer)</strong>
                <br />
                <span className="text-gray-400">100 questions • 180 mins</span>
              </li>
              <li>
                <strong>IBPS PO</strong>
                <br />
                <span className="text-gray-400">100 questions • 160 mins</span>
              </li>
              <li>
                <strong>SBI Clerk</strong>
                <br />
                <span className="text-gray-400">100 questions • 120 mins</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamDetails;
