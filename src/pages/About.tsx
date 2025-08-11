import React from 'react';
import Layout from '../components/Layout';

const About: React.FC = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-white rounded-2xl p-4 md:p-16 mt-16 flex flex-col gap-24 max-w-6xl mx-auto">
        {/* Mission Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 flex justify-center order-1 md:order-1">
            {/* Placeholder illustration */}
            <div className="w-72 h-48 bg-blue-100 rounded-full flex items-center justify-center relative">
              <div className="absolute left-8 top-16 w-20 h-8 bg-blue-300 rounded-lg flex items-center justify-center text-xs font-bold text-white">AI POWER</div>
              <div className="absolute right-8 top-8 w-20 h-8 bg-green-400 rounded-lg flex items-center justify-center text-xs font-bold text-white">PERSONALIZED</div>
              <div className="w-24 h-24 bg-yellow-200 rounded-full flex items-center justify-center text-4xl">🎓</div>
              <div className="absolute bottom-4 right-16 w-12 h-12 bg-green-200 rounded-full flex items-center justify-center text-2xl">🤖</div>
            </div>
          </div>
          <div className="flex-1 order-2 md:order-2 text-left">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Mission</h2>
            <p className="text-lg text-gray-600">Empowering every exam aspirant in India with AI-driven, personalized, and accessible preparation tools. Unlock your potential with content tailored just for you.</p>
          </div>
        </section>

        {/* Founding Story Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 order-2 md:order-1 text-left">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Founding Story</h2>
            <p className="text-lg text-gray-600 mb-4">examgenie-ai was born from the struggles of millions of Indian students facing overwhelming competition and generic study material. Our founders, once aspirants themselves, envisioned a smarter way to prepare—one that adapts to your needs, strengths, and goals.</p>
            <p className="text-lg text-gray-600">With a passion for technology and education, they built examgenie-ai to make exam prep not just effective, but enjoyable and stress-free. Today, we help thousands of users across India achieve their dreams, one personalized question at a time.</p>
          </div>
          <div className="flex-1 flex flex-col gap-6 order-1 md:order-2 items-center">
            {/* Placeholder illustrations */}
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-purple-200 rounded-full flex items-center justify-center text-3xl">📚</div>
              <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center text-3xl">💡</div>
            </div>
            <div className="flex gap-4">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-3xl">🧑‍💻</div>
              <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center text-3xl">🤝</div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <div className="flex-1 flex justify-center order-1 md:order-1">
            {/* Placeholder illustration */}
            <div className="w-72 h-48 bg-green-100 rounded-full flex items-center justify-center relative">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-4xl border-4 border-green-300">✨</div>
              <div className="absolute bottom-8 right-8 w-16 h-16 bg-yellow-200 rounded-full flex items-center justify-center text-2xl">📈</div>
            </div>
          </div>
          <div className="flex-1 order-2 md:order-2 text-left">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why examgenie-ai?</h2>
            <ul className="list-disc pl-6 text-lg text-gray-600 space-y-2">
              <li>AI-powered, hyper-personalized content for every user</li>
              <li>Customizable study plans and practice tests</li>
              <li>Minimal, distraction-free interface</li>
              <li>Real-time progress tracking and insights</li>
              <li>Perfect for all competitive exam aspirants</li>
              <li>Accessible anywhere, anytime</li>
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;