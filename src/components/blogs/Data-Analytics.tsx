import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const DataAnalytics = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'From Beginner to Pro: AI & Data Analytics Pathways',
    author: 'AIAT Team',
    publishDate: 'September 12, 2025',
    readTime: '6 min read',
    image: 'ai-data-pathways.jpg'
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    // You can add a toast notification here
  };

  return (
    <div className="bg-white">
      <Navbar />
      
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-zinc-700">
          <img src="../blog_5.png" className="w-full h-full object-cover" alt="Blog Hero" />
        </div>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {blogPost.category}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {blogPost.title}
            </h1>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <a href="/blogs">
            <button className="flex items-center text-zinc-600 hover:text-zinc-900 transition-colors font-semibold">
          <ArrowLeft size={20} className="mr-2" />
          Back to Blogs
        </button>
        </a>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-4xl mx-auto">
          
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-zinc-600 mb-8 pb-6 border-b border-zinc-200">
            <div className="flex items-center">
              <User size={16} className="mr-2" />
              {blogPost.author}
            </div>
            <div className="flex items-center">
              <Calendar size={16} className="mr-2" />
              {blogPost.publishDate}
            </div>
            <div className="flex items-center">
              <Clock size={16} className="mr-2" />
              {blogPost.readTime}
            </div>
          </div>

          {/* Blog Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-zinc-700 leading-relaxed space-y-8">
              
              {/* Intro */}
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                AI and Data Analytics are among the fastest-growing career fields today. But the journey from a beginner to a professional can feel overwhelming if you don't know where to start.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                Here's a <strong>step-by-step pathway</strong> that mirrors your learning journey — simple, structured, and achievable.
              </p>

              {/* Step 1: Foundation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Build Your Foundation – Math + Excel + Python/R
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium text-zinc-800">
                  Every pro starts with the basics.
                </p>

                <ul className="space-y-2 mb-4 text-base sm:text-lg">
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Brush up on <strong>math fundamentals</strong> (statistics, probability, linear algebra).</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Learn <strong>Excel</strong> for quick data handling and visualization.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Pick up a beginner-friendly programming language like <strong>Python</strong> or <strong>R</strong>.</li>
                </ul>
              </div>

              {/* Step 2: Hands-On Practice */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Move into Hands-On Practice – SQL + Small Projects + ML Basics
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium text-zinc-800">
                  Once your foundation is strong, start solving real problems.
                </p>

                <ul className="space-y-2 mb-4 text-base sm:text-lg">
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Learn <strong>SQL</strong> to manage and query databases.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Do <strong>small projects</strong>—like analyzing sales data or creating a dashboard.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Explore <strong>machine learning basics</strong> such as regression, classification, and clustering.</li>
                </ul>
              </div>

              {/* Step 3: Advanced Tools */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Advance with Tools – AI/ML + TensorFlow + PyTorch
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium text-zinc-800">
                  Now it's time to step into advanced territory.
                </p>

                <ul className="space-y-2 mb-4 text-base sm:text-lg">
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Learn how <strong>AI and ML models</strong> work in practice.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Get familiar with powerful frameworks like <strong>TensorFlow</strong> and <strong>PyTorch</strong>.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Experiment with projects in computer vision, natural language processing, or predictive modeling.</li>
                </ul>
              </div>

              {/* Step 4: Choose Your Path */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Choose Your Path – Data Analytics or AI Engineer
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium text-zinc-800">
                  By now, you'll have a strong toolkit. Next, pick your specialization:
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Data Analytics</h3>
                    <p className="text-sm text-blue-700">Focus on business insights, dashboards, and decision-making.</p>
                  </div>
                  <div className="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-400">
                    <h3 className="font-bold text-indigo-800 mb-2">AI Engineer</h3>
                    <p className="text-sm text-indigo-700">Dive deeper into algorithms, automation, and model deployment.</p>
                  </div>
                </div>
              </div>

              {/* Step 5: Showcase Skills */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Showcase Your Skills – Projects + GitHub + Internships
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium text-zinc-800">
                  Skills are powerful, but proof of skills is even better.
                </p>

                <ul className="space-y-2 mb-4 text-base sm:text-lg">
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Build and share projects on <strong>GitHub</strong>.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Document your journey on LinkedIn to attract recruiters.</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>Apply for <strong>internships, hackathons, and freelance projects</strong>.</li>
                </ul>
              </div>
              {/* Final Words Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Final Words
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  The path from beginner to pro in AI & Data Analytics is not a sprint—it's a <strong>guided journey</strong>. Start with the basics, grow through projects, master advanced tools, specialize, and finally, prove your expertise with a strong portfolio.
                </p>

                <div className="bg-white/10 p-4 rounded-lg mb-4">
                  <p className="text-base">
                    Your future in AI & Data Analytics begins with Step 1 today.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AICareer</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#DataAnalytics</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#MachineLearning</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Python</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TensorFlow</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerGrowth</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DataAnalytics;