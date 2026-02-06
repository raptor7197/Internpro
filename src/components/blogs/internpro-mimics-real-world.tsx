import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const InternProWorkplaceProjects = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career Development',
    title: 'How InternPro Mimics Real Workplace Projects',
    author: 'AIAT Team',
    publishDate: 'October 29, 2025',
    readTime: '6 min read',
    image: 'internpro-workplace.jpg'
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="bg-white">
      <Navbar />
      
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-zinc-700">
          <img src="../Blog_22.png" className="w-full h-full object-cover" alt="Blog Hero" />
        </div>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {blogPost.category}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {blogPost.title}
            </h1>
            <p className="text-base sm:text-lg mt-2 text-gray-200">From the AIAT Digital Hub Perspective</p>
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

          <div className="prose prose-lg max-w-none">
            <div className="text-zinc-700 leading-relaxed space-y-8">
              
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                In today's fast-paced job market, employers no longer just want degrees, they want skills, adaptability, and proof of real-world experience. That's exactly where InternPro makes a difference.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                InternPro isn't a typical online internship or classroom course. It's a hands-on, project-based experience designed to replicate the real-world environment of today's tech and business workplaces , preparing students to perform from day one.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                Here's how InternPro bridges the gap between classroom learning and industry expectations:
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Real Company Projects — Not Simulations
                </h2>
                
                <p className="mb-4 text-base">
                  At InternPro, learners don't work on hypothetical assignments. They collaborate on industry-aligned projects that reflect actual company challenges — from building a marketing strategy for a startup to designing a full-stack web app.
                </p>

                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                  <p className="text-base">
                    Each project mirrors real business workflows, ensuring participants understand how theory applies in practice.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Agile Team Collaboration
                </h2>
                
                <p className="mb-4 text-base">
                  Just like in professional workplaces, InternPro teams follow an Agile workflow.
                </p>

                <p className="mb-4 text-base">
                  Participants take on roles such as project managers, developers, analysts, or designers and collaborate through sprints, daily stand-ups, and review meetings.
                </p>

                <p className="mb-4 text-base">
                  This builds skills in team coordination, communication, and problem-solving, all of which are key to success in modern organizations.
                </p>

                <div className="bg-green-100 p-4 rounded-lg">
                  <p className="text-base font-semibold text-green-900">
                    💡 You learn to plan, execute, and deliver — just like a real team in a tech company.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Mentorship That Feels Like Industry Supervision
                </h2>
                
                <p className="mb-4 text-base">
                  Each InternPro team is guided by an industry mentor — a working professional who acts like a team lead or project manager.
                </p>

                <p className="mb-4 text-base">
                  Mentors don't just evaluate; they guide, challenge, and help learners think like professionals.
                </p>

                <p className="mb-4 text-base">
                  Through regular reviews and feedback loops, participants refine both their technical output and professional conduct.
                </p>

                <div className="bg-purple-100 p-4 rounded-lg">
                  <p className="text-base font-semibold text-purple-900">
                    🎯 It's not just about what you do, but how you deliver it.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Tool Stack of the Real Workplace
                </h2>
                
                <p className="mb-4 text-base">
                  InternPro uses the same platforms that modern companies rely on — from Slack and Trello to GitHub, Canva, and Google Workspace.
                </p>

                <p className="mb-4 text-base">
                  This exposure helps participants become tool-proficient and workflow-ready, making the transition to an actual job smoother and faster.
                </p>

                <div className="bg-orange-100 p-4 rounded-lg">
                  <p className="text-base font-semibold text-orange-900">
                    🧰 You graduate with experience using the same digital ecosystem as your future employer.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Deliverables That Build a Real Portfolio
                </h2>
                
                <p className="mb-4 text-base">
                  Every project in InternPro ends with a tangible deliverable — a working app, a campaign case study, or a data report.
                </p>

                <p className="mb-4 text-base">
                  These outcomes aren't theoretical. They form part of each student's professional portfolio, giving them a competitive edge in interviews and freelancing opportunities.
                </p>

                <div className="bg-teal-100 p-4 rounded-lg">
                  <p className="text-base font-semibold text-teal-900">
                    📂 By the end of 12 weeks, you don't just have a certificate — you have proof of skill.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-xl border-l-4 border-pink-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Performance Reviews and Deadlines
                </h2>
                
                <p className="mb-4 text-base">
                  Workplace-like accountability is built into the program. Participants experience deadlines, quality checks, and peer reviews, mirroring how real companies measure performance.
                </p>

                <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                  <p className="text-base">
                    This structure teaches discipline, prioritization, and delivery under time constraints — skills every employer values.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
                  The "Work-Ready" Outcome
                </h2>
                
                <p className="mb-4 text-base">
                  By the end of the InternPro journey, learners don't just understand how companies function — they've lived it.
                </p>

                <p className="mb-4 text-base">
                  They emerge as workplace-ready professionals who can integrate into teams, handle responsibilities, and deliver results without extensive onboarding.
                </p>

                <div className="bg-indigo-100 p-4 rounded-lg">
                  <p className="text-base font-semibold text-indigo-900">
                    🚀 InternPro transforms students into contributors — not just learners.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Conclusion: Learn by Doing, Work by Learning
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  The future of education is experiential, and InternPro is leading that change.
                </p>

                <p className="text-base leading-relaxed mb-4">
                  By simulating real workplace projects, it turns learning into doing — and doing into career growth.
                </p>

                <p className="text-base leading-relaxed mb-6">
                  Whether you're a student, fresher, or early professional, InternPro is your 12-week shortcut to real-world readiness.
                </p>

                <div className="bg-green-600/20 p-5 rounded-lg border-l-4 border-green-400">
                  <p className="text-lg font-bold mb-2">
                    Ready to experience real work before your first job?
                  </p>
                  <p className="text-base">
                    👉 <strong>Apply for InternPro today</strong> and start building your portfolio like a pro.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#InternPro</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#RealWorldExperience</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#CareerDevelopment</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#AIATDigitalHub</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#WorkplaceReady</span>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">#Internship</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InternProWorkplaceProjects;