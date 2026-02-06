import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const InfosysHiring = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career Guide',
    title: 'Soft Skills vs Hard Skills: What Matters More?',
    author: 'AIAT Team',
    publishDate: 'September 18, 2025',
    readTime: '5 min read',
    image: 'blog_7.png'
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
          <img src="/blog_6.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
            <div className="text-zinc-700 leading-relaxed space-y-6">
              
              {/* Intro */}
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                When it comes to building a successful career, one question keeps popping up: <strong>What matters more – soft skills or hard skills?</strong>
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                If you've been wondering which skills recruiters really care about, this blog is for you.
              </p>

              {/* Section 1: What Are Hard Skills */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Are Hard Skills?
                </h2>
                
                <p className="text-base sm:text-lg mb-4">
                  <strong>Hard skills</strong> are the technical abilities you can measure. Think of them as your "toolbox skills"
                </p>
                
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Coding in Python or Java
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Data analysis
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Graphic design
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Accounting & finance
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Digital marketing
                  </li>
                </ul>
                
                <p className="text-base sm:text-lg mt-4">
                  Hard skills are easy to list on your resume, recruiters use them to check if you can do the job.
                </p>
              </div>

              {/* Section 2: What Are Soft Skills */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Are Soft Skills?
                </h2>
                
                <p className="text-base sm:text-lg mb-4">
                  <strong>Soft skills</strong> are your people skills and personal traits. They show <strong>how</strong> you work rather than <strong>what</strong> you know.
                </p>
                
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Communication
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Teamwork
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Leadership
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Adaptability
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Problem-solving
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Emotional intelligence
                  </li>
                </ul>
                
                <p className="text-base sm:text-lg mt-4">
                  Soft skills are harder to measure but super important to stand out.
                </p>
              </div>

              {/* Section 3: The Real Debate */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Soft Skills vs Hard Skills – The Real Debate
                </h2>
                
                <p className="text-base sm:text-lg mb-4">
                  Here's the truth: <strong>Hard skills get you hired. Soft skills help you grow.</strong>
                </p>
                
                <p className="text-base sm:text-lg mb-4">
                  Recruiters look at both:
                </p>
                
                <ul className="space-y-3 text-base sm:text-lg mb-4">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Hard skills</strong> prove you have the knowledge.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Soft skills</strong> prove you can thrive in a team and handle challenges.
                  </li>
                </ul>
                
                <p className="text-base sm:text-lg">
                  A candidate with strong coding skills but poor communication may struggle in a collaborative project. On the other hand, a candidate with great communication but no technical know-how may not even get shortlisted.
                </p>
              </div>

              {/* Section 4: Why Soft Skills Are Game-Changer */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Why Soft Skills Are Becoming a Game-Changer
                </h2>
                
                <p className="text-base sm:text-lg mb-4">
                  In today's job market, <strong>soft skills are becoming more valuable than ever</strong>. Here's why:
                </p>
                
                <ul className="space-y-3 text-base sm:text-lg mb-4">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Companies want <strong>team players</strong> who can collaborate across departments.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Fast-changing industries need <strong>adaptable minds</strong>.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Problem-solvers and creative thinkers drive <strong>innovation</strong>.
                  </li>
                </ul>
                
                <div className="bg-white/70 p-4 rounded-lg">
                  <p className="text-base font-medium text-indigo-800">
                    <strong>Recruiters now say:</strong> "We can train you on tools, but we can't train you to be a good communicator."
                  </p>
                </div>
              </div>

              {/* Section 5: Striking the Perfect Balance */}
              <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-6 rounded-xl border-l-4 border-amber-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Striking the Perfect Balance
                </h2>
                
                <p className="text-base sm:text-lg mb-4">
                  So, what's the winning formula?
                </p>
                
                <div className="space-y-3 text-base sm:text-lg mb-4">
                  <div className="flex items-start">
                    <span className="text-green-600 font-bold text-lg mr-3">✅</span>
                    <span><strong>Build your hard skills</strong> – Learn, practice, get certified.</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-green-600 font-bold text-lg mr-3">✅</span>
                    <span><strong>Develop your soft skills</strong> – Communicate better, work in teams, stay curious.</span>
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-lg font-bold text-amber-800 text-center">
                    The sweet spot is having both.
                  </p>
                </div>
              </div>

              {/* Current Facts Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Current Facts / Numbers (2025)
                </h2>
                
                <ul className="space-y-4 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>92%</strong> of talent professionals say soft skills are equally or more important than hard skills.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>39%</strong> of worker's core skills are expected to change by 2030 (World Economic Forum)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>43%</strong> of job postings now include at least one soft skill requirement (Business Insider)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    In some Indian engineering colleges, placement rates rose from <strong>~50% to 85%</strong> after implementing early and continuous soft skills training.
                  </li>
                </ul>
              </div>

              {/* Key Takeaway */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h3 className="text-xl sm:text-2xl font-bold text-orange-900 mb-4">Key Takeaway</h3>
                <p className="text-base sm:text-lg mb-4">
                  <strong>Soft Skills vs Hard Skills?</strong> It's not a battle – it's a <strong>partnership</strong>.
                </p>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-base sm:text-lg font-medium text-orange-800">
                    <strong>Hard skills get you the job. Soft skills help you keep it and grow faster.</strong> If you want to stand out, work on both and become the well-rounded professional recruiters love.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SoftSkills</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#HardSkills</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerTips</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SkillDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#JobSearch</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#ProfessionalGrowth</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InfosysHiring;