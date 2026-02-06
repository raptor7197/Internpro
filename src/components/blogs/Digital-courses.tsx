import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const DigitalCourses = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'How Short-Term Digital Courses Boost Employability',
    author: 'AIAT Team',
    publishDate: 'September 4, 2025',
    readTime: '5 min read',
    image: 'digital-courses.jpg'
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
          <img src="../blog_2.jpg" className="w-full h-full object-cover" alt="Blog Hero" />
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
                In today's fast-changing job market, skills matter more than ever. Employers are looking for candidates who are not only qualified but also adaptable, tech-savvy, and ready to add value from day one. This is where <strong>short-term courses in India</strong> have become game changers. For students, fresh graduates, and working professionals, short-term digital courses offer a smart and flexible way to boost employability.
              </p>

              {/* Point 1: Quick and Focused Learning */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Quick and Focused Learning
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Short-term digital courses are designed to cut through the noise. Instead of years of study, they teach you specific skills that employers want right now—whether it's digital marketing, full-stack web development, or data analytics.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm">
                    <strong>👉 At AIAT India,</strong> courses like <strong>ChatGPT for Business Leaders</strong>, <strong>Introduction to Project Management in IT</strong> are structured to deliver maximum impact in a short span of time.
                  </p>
                </div>
              </div>

              {/* Point 2: Industry-Relevant Skills */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Industry-Relevant Skills
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Companies are shifting towards digital-first strategies, and roles are evolving rapidly. Courses curated by industry experts ensure that learners gain knowledge that is up to date and aligned with employer expectations.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm">
                    <strong>👉 AIAT India's short-term programs</strong> are created in collaboration with industry mentors. For example, the <strong>MERN Stack Development</strong> trains students to build real-world applications—skills that are in high demand across tech firms.
                  </p>
                </div>
              </div>

              {/* Point 3: Flexibility and Accessibility */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Flexibility and Accessibility
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  One of the biggest advantages of short-term courses is flexibility. Since most are online, you can learn at your own pace, from anywhere. This makes them accessible to students across India, even in smaller towns, bridging the gap between talent and opportunity.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm">
                    <strong>👉 With AIAT India's digital learning platform,</strong> students gain access to mentor-led sessions, self-paced modules, and project-based learning—making it easier to balance studies, work, or personal commitments.
                  </p>
                </div>
              </div>

              {/* Point 4: Enhanced Career Opportunities */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Enhanced Career Opportunities
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Employers appreciate candidates who invest in continuous learning. Completing short-term courses not only strengthens your résumé but also shows initiative and adaptability—two qualities recruiters look for.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm">
                    <strong>👉 AIAT India</strong> enhances employability by offering not just courses but also <strong>InternPro</strong>, a project-based internship program where learners build real applications, work on industry projects, and showcase their skills directly to recruiters.
                  </p>
                </div>
              </div>

              {/* Point 5: Cost-Effective Upskilling */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Cost-Effective Upskilling
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Unlike expensive degrees, short-term courses are affordable. They deliver maximum value in minimum time, making them a smart investment for career growth.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm">
                    <strong>👉 AIAT India</strong> ensures affordability without compromising quality. Courses are priced to be student-friendly while providing access to industry-grade tools like <strong>GitHub</strong>, <strong>Figma</strong>, and <strong>ClickUp</strong>.
                  </p>
                </div>
              </div>

              {/* Final Thought Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center">
                  💡 Final Thought
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  The world of work is evolving faster than ever, and so should your skills. By enrolling in <strong>short-term courses in India</strong>—especially through platforms like <strong>AIAT India</strong>—you give yourself a competitive edge, whether you're starting out, changing fields, or simply upgrading your knowledge.
                </p>

                <div className="bg-white/10 p-4 rounded-lg mb-4">
                  <p className="text-base">
                    With AIAT India's curated programs, you don't just learn—you <strong>practice, build, and prepare yourself for the future of work</strong>.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#ShortTermCourses</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#DigitalLearning</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Employability</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SkillDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#InternPro</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIATIndia</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DigitalCourses;
