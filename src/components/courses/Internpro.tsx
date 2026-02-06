import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';
import { AvatarCircles } from "@/components/ui/avatar-circles";
import { Share2, Clock, Users, BookOpen, FileText, Award, TrendingUp, Plus, CheckCircle2 } from 'lucide-react';

type TabType = 'overview' | 'curriculum' | 'instructor' | 'faqs';

const InternProBasic = () => {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <Navbar />
      <div className="relative bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/courses_main.png"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
              Intern Pro (Basic)
            </h1>
            <p className="text-base sm:text-lg lg:text-xl mb-6 leading-relaxed text-gray-200">
              Intern Pro Basic is AIAT's foundational-level program designed to equip students with industry-ready skills through practical learning, mentorship, and guided projects
            </p>
            <p className="text-sm sm:text-base mb-6 text-gray-300">
              By: Karun Muppasani @Generalist
            </p>
            <div className="flex flex-row items-center gap-4 mb-6">
             <button className="flex flex-row items-center gap-2 px-8 py-2 rounded-md bg-slate-700 text-white font-bold transition duration-200 hover:bg-white hover:text-black border-2 border-transparent">
  <Clock className="w-4 h-4" />
  <span>12 Weeks</span>
</button>

  
        
              <div className="flex items-center gap-2">
                <AvatarCircles
                  numPeople={99}
                  avatarUrls={[
                    {
                      imageUrl: "../../../public/daksh.jpeg",
                      profileUrl: "https://github.com/raptor7197",
                    }, {
                      imageUrl: "https://avatars.githubusercontent.com/u/16860528",
                      profileUrl: "https://github.com/raptor7197",
                    }, {
                      imageUrl: "../../../vamsi.jpeg",
                      profileUrl: "https://github.com/raptor7197",
                    }, {
                      imageUrl: "../../../public/hanvith1.png",
                      profileUrl: "https://github.com/raptor7197",
                    }, {
                      imageUrl: "../../../public/vamsi.jpeg",
                      profileUrl: "https://github.com/raptor7197",
                    }
                  ]}
                />
                <span className="text-sm ml-2">More than 2000<br />
                  <span className="text-xs text-gray-300">
                    people successfully completed this course</span>
                </span>
              </div>
            </div>
            <button className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg px-3 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                Enroll Now
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left Content - 2/3 width */}
          <div className="lg:col-span-2">
            {/* Tabs */}
            <div className="bg-white rounded-t-lg border-b">
              <div className="flex overflow-x-auto">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'overview'
                    ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('curriculum')}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'curriculum'
                    ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                >
                  Curriculum
                </button>
                <button
                  onClick={() => setActiveTab('instructor')}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'instructor'
                    ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                >
                  Instructor
                </button>
                <button
                  onClick={() => setActiveTab('faqs')}
                  className={`px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === 'faqs'
                    ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                >
                  FAQs
                </button>
              </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-lg shadow-xl">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-900">
                    Courses description:
                  </h2>
                  <div className="space-y-4 text-gray-700 leading-relaxed border-2 border-dashed border-blue-200 p-6 rounded-lg">
                    <p>
                      InternPro offers an immersive internship simulation designed to help students understand the dynamics of today's work environments. The program recreates real-world professional settings, enabling participants to experience how industries operate, how teams communicate, and how global business relations influence decision-making.Guided by industry-led mentors, students will actively engage in sprint calls, collaborative projects, and cross-functional communication exercises that mirror the expectations of modern workplaces. Through continuous guidance and evaluation, interns will gain clarity on professional workflows, project ownership, and the interpersonal skills needed to thrive in diverse organizational contexts.
                    </p>
                    <p>
                      Beyond simulation, the program emphasizes reflective learning, allowing participants to critically assess their performance, receive constructive feedback, and refine their approach to professional problem-solving. This structured-yet-driven framework ensures that students are not only better prepared for internships and jobs but also equipped with the confidence and adaptability needed to succeed in dynamic, evolving industries.
                    </p>
                  </div>
                </div>
              )}

              {/* Curriculum Tab */}
              {activeTab === 'curriculum' && (
                <div className="p-6 sm:p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                      AIAT – InternPro Program
                    </h2>
                    <p className="text-sm text-gray-600">
                      Focus: Skill-building • Project-based Execution • Agile Frameworks • Career-readiness
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                    {/* Week 1 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 1</h3>
                      <h4 className="font-semibold mb-4">Onboarding & Skill Assessment</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Orientation + Tool Setup (GitHub, Slack, Notion, Drive)</li>
                        <li>• Baseline Skill Test (Frontend / Backend / Soft Skills)</li>
                        <li>• Intro Project Assigned</li>
                      </ul>
                    </div>


                    {/* Week 2 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 2</h3>
                      <h4 className="font-semibold mb-4">Sprint 1: Problem Understanding & User Flow</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Read Problem Statements</li>
                        <li>• User Research & Competitive Analysis</li>
                        <li>• Create User Personas & MVP Scope</li>
                      </ul>
                    </div>


                    {/* Week 3 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 3</h3>
                      <h4 className="font-semibold mb-4">Sprint Planning & Documentation</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Plan 10-Week Roadmap & Backlog</li>
                        <li>• Define Tech Stack</li>
                        <li>• Assign Team Roles (UI/UX, Dev, QA, Docs)</li>
                      </ul>
                    </div>


                    {/* Week 4 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 4</h3>
                      <h4 className="font-semibold mb-4">Sprint 2: Initial Build Phase</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Setup Frontend & Backend Structure</li>
                        <li>• Database Schema + API Framework</li>
                        <li>• Version Control with GitHub</li>
                      </ul>
                    </div>


                    {/* Week 5 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 5</h3>
                      <h4 className="font-semibold mb-4">Backend API Development</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Implement Core APIs (Auth, CRUD)</li>
                        <li>• Connect Frontend ↔ Backend</li>
                        <li>• Begin Peer Reviews & Issue Tracking</li>
                      </ul>
                    </div>


                    {/* Week 6 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 6</h3>
                      <h4 className="font-semibold mb-4">Sprint 3: Functionality Expansion</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Add Product Features & Logic</li>
                        <li>• Advanced UI Design + State Management</li>
                        <li>• Weekly Doubt Session #1</li>
                      </ul>
                    </div>


                    {/* Week 7 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 7</h3>
                      <h4 className="font-semibold mb-4">Sprint 4: Testing & Refinement</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Implement Unit & Integration Tests</li>
                        <li>• Performance Optimization</li>
                        <li>• Code Review & Refactoring</li>
                      </ul>
                    </div>


                    {/* Week 8 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 8</h3>
                      <h4 className="font-semibold mb-4">Sprint 5: Advanced Features</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Implement Advanced Features</li>
                        <li>• API Documentation</li>
                        <li>• Weekly Doubt Session #2</li>
                      </ul>
                    </div>


                    {/* Week 9 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 9</h3>
                      <h4 className="font-semibold mb-4">Sprint 6: UI/UX Polish</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• UI/UX Refinements</li>
                        <li>• Responsive Design Testing</li>
                        <li>• Accessibility Improvements</li>
                      </ul>
                    </div>


                    {/* Week 10 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 10</h3>
                      <h4 className="font-semibold mb-4">Sprint 7: Performance & Security</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Performance Optimization</li>
                        <li>• Security Audits & Fixes</li>
                        <li>• Load Testing</li>
                      </ul>
                    </div>


                    {/* Week 11 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 11</h3>
                      <h4 className="font-semibold mb-4">Sprint 8: Final Touches</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Final Bug Fixes</li>
                        <li>• Documentation Completion</li>
                        <li>• Final Presentation Prep</li>
                      </ul>
                    </div>


                    {/* Week 12 */}
                    <div className="bg-gradient-to-b from-[#002043] to-[#004BA0] text-white p-6 rounded-lg">
                      <h3 className="text-lg font-bold mb-3">WEEK 12</h3>
                      <h4 className="font-semibold mb-4">Demo Day & Graduation</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Final Project Presentation</li>
                        <li>• Code Walkthrough</li>
                        <li>• Certification & Next Steps</li>
                      </ul>
                    </div>
                  </div>

                  {/* Pagination */}
                  <div className="flex items-center justify-center gap-2">
                    <button className="p-2 rounded hover:bg-gray-100">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button className="w-8 h-8 rounded bg-blue-600 text-white font-medium">1</button>
                    <button className="w-8 h-8 rounded hover:bg-gray-100 font-medium">2</button>
                    <button className="p-2 rounded hover:bg-gray-100">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              )}

              {/* Instructor Tab */}
              {activeTab === 'instructor' && (
                <div className="p-6 sm:p-8 flex flex-col items-center">
                  {/* Centered image */}
                  <div className="mx-auto">
                    <img
                      className="w-58 h-58 bg-gray-200 rounded-lg object-cover"
                      src="../../../karun.png"
                      alt="Karun Muppasani"
                    />
                  </div>

                  {/* Text content */}
                  <div className="mt-4 w-full max-w-2xl">
                    {/* Top labels */}
                    <div className="flex justify-center w-full px-4 gap-6">
                      <p className="text-blue-600 font-medium mb-2 text-left">
                        Our Facilitator
                      </p>
                      <p className="text-blue-600 font-medium mb-2 text-right">
                        @Generalist
                      </p>
                    </div>
                    {/* Name */}
                    <h3 className="text-xl text-left font-bold text-gray-900 mb-2 text-center">
                      Karun Muppasani
                    </h3>
                    {/* Description */}
                    <p className="text-gray-700 leading-relaxed text-justify px-4">
                      Karun Muppasani is a mentor and educator with a strong multidisciplinary background, holding a B.Tech in Civil Engineering (India), an M.Tech in Structural Engineering (India), a PGDM in Civil Design and Technology (Canada), and an MSc in Project Management (UK). With international academic experience and a proven track record of guiding learners, he brings a unique blend of technical knowledge, project leadership, and global perspective to his mentorship. His passion lies in helping students bridge the gap between theory and practical application, empowering them to confidently navigate the evolving landscape of technology and innovation. As a mentor, he is committed to fostering critical thinking, problem-solving, and career readiness, ensuring that learners not only master their subjects but also gain the skills to thrive in a dynamic professional world.
                    </p>
                  </div>
                </div>
              )}

              {/* FAQs Tab */}
              {activeTab === 'faqs' && (
                <div className="p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-bold mb-6 text-gray-900 text-center">
                    Frequently asked Questions
                  </h2>
                  <div className="max-w-3xl mx-auto space-y-4">
  <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 group">
    <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
      <span className="flex items-center gap-3">
        <span className="relative w-5 h-5">
          <Plus className="w-5 h-5 text-gray-600 block group-open:hidden" />
          <span className="hidden group-open:block w-5 h-0.5 bg-gray-600 absolute top-1/2 -translate-y-1/2"></span>
        </span>
        Do I need to have prior Project Management and Tools experience?
      </span>
    </summary>
    <div className="mt-3 pl-8 text-gray-700">
      No, the InternPro program is designed to accommodate participants at various skill levels. We'll provide foundational training to get you started.
    </div>
  </details>

  <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 group">
    <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
      <span className="flex items-center gap-3">
        <span className="relative w-5 h-5">
          <Plus className="w-5 h-5 text-gray-600 block group-open:hidden" />
          <span className="hidden group-open:block w-5 h-0.5 bg-gray-600 absolute top-1/2 -translate-y-1/2"></span>
        </span>
        What if I miss a Live session?
      </span>
    </summary>
    <div className="mt-3 pl-8 text-gray-700">
      All live sessions are recorded and will be available for you to watch at your convenience. You won't miss any content.
    </div>
  </details>

  <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 group">
    <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
      <span className="flex items-center gap-3">
        <span className="relative w-5 h-5">
          <Plus className="w-5 h-5 text-gray-600 block group-open:hidden" />
          <span className="hidden group-open:block w-5 h-0.5 bg-gray-600 absolute top-1/2 -translate-y-1/2"></span>
        </span>
        Are there assessments covered? Can I access them?
      </span>
    </summary>
    <div className="mt-3 pl-8 text-gray-700">
      Yes, there are regular assessments throughout the course. You'll have unlimited access to practice assessments and final evaluations.
    </div>
  </details>

  <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 group">
    <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
      <span className="flex items-center gap-3">
        <span className="relative w-5 h-5">
          <Plus className="w-5 h-5 text-gray-600 block group-open:hidden" />
          <span className="hidden group-open:block w-5 h-0.5 bg-gray-600 absolute top-1/2 -translate-y-1/2"></span>
        </span>
        Do I get internship-ready and job document support?
      </span>
    </summary>
    <div className="mt-3 pl-8 text-gray-700">
      Yes, we provide comprehensive support including resume building, portfolio development, and interview preparation.
    </div>
  </details>

  <details className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 group">
    <summary className="font-semibold text-gray-900 cursor-pointer flex items-center justify-between">
      <span className="flex items-center gap-3">
        <span className="relative w-5 h-5">
          <Plus className="w-5 h-5 text-gray-600 block group-open:hidden" />
          <span className="hidden group-open:block w-5 h-0.5 bg-gray-600 absolute top-1/2 -translate-y-1/2"></span>
        </span>
        My duration isn't listed what on Feedback?
      </span>
    </summary>
    <div className="mt-3 pl-8 text-gray-700">
      Contact our support team for customized duration options and feedback schedules that match your needs.
    </div>
  </details>
</div>
                  <div className="text-center mt-8">
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                      View More
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - 1/3 width */}
          <div className="lg:col-span-1 space-y-6">
            {/* Pricing Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
              <div className="p-6">
                {/* Price */}
                <div className="text-center mb-6">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-4xl font-bold text-gray-900">₹4999</span>
                    <span className="text-gray-500 line-through">₹7999</span>
                  </div>
                  <p className="text-green-600 text-sm font-bold mt-2"> Limited Time Offer! - Grab it fast</p>
                </div>
                <div className="space-y-4 mb-6">
                  <h2 className="text-lg font-semibold text-gray-900 mb-2">Course details : </h2>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900">Level : Intermediate</h4>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900">Study period : 120 Days</h4>
                      <p className="text-sm text-gray-600">300-400 Hours</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900">Author : AIAT</h4>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-medium text-gray-900">Evaluation : Self - Evaluation/Project</h4>
                    </div>
                  </div>
                </div>
                <button className="w-full text-[#0058A3] border border-[#0058A3] py-3 rounded-lg font-semibold transition-colors mb-4">
                  Enroll Today &rarr;
                </button>
                
              </div>
            </div>

            {/* Blog Articles */}
            <div className="bg-gradient-to-tl from-[#F08F8A] to-[#4B8CCC] p-6 rounded-2xl shadow-lg max-w-sm text-white">
              <div className="mb-4">
                <span className="bg-white/20 text-white text-sm font-medium px-3 py-1 rounded-md">
                  Blog Articles
                </span>
              </div>
              <div className="space-y-4">
                {/* Blog 1 */}
                <div className="flex items-center bg-white rounded-xl p-3 shadow-md">
                  <div className="w-28 h-16 bg-gray-300 rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src="../blog_9.png"
                      alt="Blog 1"
                      className="object-cover object-center w-full h-full"
                    />
                  </div>
                  <div className="ml-4 text-gray-800">
                    <h3 className="text-sm font-semibold leading-tight">
                      What the H-1B Visa Fee Hike Means for Indian Students and U.S. Tech
                    </h3>
                    <a
                      href="/blog/visa-fee-hike"
                      className="text-xs text-gray-500 mt-1 flex items-center"
                    >
                      Read blog <span className="ml-1">›</span>
                    </a>
                  </div>
                </div>
                {/* Blog 2 */}
                <div className="flex items-center bg-white rounded-xl p-3 shadow-md">
                  <div className="w-28 h-16 bg-gray-300 rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src="../blog_12.png"
                      alt="Blog 2"
                      className="object-cover object-center w-full h-full"
                    />
                  </div>
                  <div className="ml-4 text-gray-800">
                    <h3 className="text-sm font-semibold leading-tight">
                      Building a Career in Cloud Computing: Focus on AWS & Azure
                    </h3>
                    <a
                      href="/blog/cloud-computing"
                      className="text-xs text-gray-500 mt-1 flex items-center"
                    >
                      Read blog <span className="ml-1">›</span>
                    </a>
                  </div>
                </div>
                {/* Blog 3 */}
                <div className="flex items-center bg-white rounded-xl p-3 shadow-md">
                  <div className="w-28 h-16 bg-gray-300 rounded-md overflow-hidden flex-shrink-0">
                    <img
                      src="../blog_5.png"
                      alt="Blog 3"
                      className="object-cover object-center w-full h-full"
                    />
                  </div>
                  <div className="ml-4 text-gray-800">
                    <h3 className="text-sm font-semibold leading-tight">
                      Top 7 Skills Every Graduate Needs in 2025
                    </h3>
                    <a
                      href="/blog/top-skills"
                      className="text-xs text-gray-500 mt-1 flex items-center"
                    >
                      Read blog <span className="ml-1">›</span>
                    </a>
                  </div>
                </div>
              </div>
              <div className="text-center mt-6">
                <a
                  href="/blogs"
                  className="text-white/90 hover:text-white text-sm font-medium"
                >
                  view more <span className="ml-1">›</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* More Courses Section */}
        <div className="mt-12 lg:mt-16">
          <h2 className="text-2xl sm:text-3xl font-lg text-center mb-8 text-gray-900">
            More Courses to Explore
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img className="w-full h-48 bg-gray-200" src="/courses_icon.png" alt="" />
                <div className="p-5">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    Beginner
                  </span>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">Intern Pro (Basic)</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    InternPro Offers An Immersive Internship Simulation Designed To Help Students Understand The Program Recreates Real-World Professional Settings
                  </p>
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>120 Days</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>6 Freshers</span>
                    </div>
                  </div>
                  <button className="w-full bg-[#0058A3] text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm">
                    View More
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="bg-[#0058A3] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Explore More Courses
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default InternProBasic;
