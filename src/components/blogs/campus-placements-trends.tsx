import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const CampusPlacements2025 = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'Campus Placements 2025: Trends Emerging Now',
    author: 'AIAT Team',
    publishDate: 'September 20, 2025',
    readTime: '6 min read',
    image: 'campus-placements-2025.jpg'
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
          <img src="../blog_13.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                The world of campus placements is evolving faster than ever. Companies are no longer just looking for high GPAs; they are seeking <strong>holistic talent</strong>, students who combine technical skills, problem-solving ability, adaptability, and soft skills. As we move through 2025, several emerging trends are reshaping how students prepare, how companies recruit, and what the future workforce will look like.
              </p>

              {/* Trend 1: Tech-First, Skill-Driven Recruitment */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Tech-First, Skill-Driven Recruitment
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  With industries embracing AI, cloud computing, data analytics, and digital transformation, companies are increasingly seeking candidates who <strong>bring applied skills to the table</strong>.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Coding & AI skills are in demand:</strong> Recruiters prefer candidates who can demonstrate practical experience through projects, hackathons, and internships.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Hands-on experience matters:</strong> Certifications in cloud platforms, cybersecurity, or AI/ML can give students a competitive edge.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Platforms like AIAT Digital Hub</strong> help students upskill in these areas through industry-aligned courses, bridging the gap between academics and real-world requirements.
                  </li>
                </ul>
              </div>

              {/* Trend 2: Rise of Hybrid & Remote Assessment */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Rise of Hybrid & Remote Assessment
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  The pandemic accelerated virtual recruitment, and the trend is <strong>here to stay</strong>.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Online coding tests, virtual interviews, and AI-powered assessment tools are now common.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Students must not only excel in technical knowledge but also in <strong>communication, digital etiquette, and adaptability</strong>.
                  </li>
                </ul>
              </div>

              {/* Trend 3: Soft Skills Take Center Stage */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Soft Skills Take Center Stage
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Recruiters increasingly emphasize <strong>communication, leadership, and teamwork</strong>.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Problem-solving ability and critical thinking are evaluated alongside technical aptitude.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Mock interviews, group discussions, and presentations are now integral parts of the placement process.
                  </li>
                </ul>
              </div>

              {/* Trend 4: Diversity & Inclusion */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Diversity & Inclusion in Campus Hiring
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Companies are consciously <strong>building diverse and inclusive teams</strong>, looking beyond traditional metrics.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Emphasis on gender diversity, differently-abled talent, and representation from tier-2/3 colleges is growing.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Students from various backgrounds are being given equal opportunities if they show the right <strong>skills and mindset</strong>.
                  </li>
                </ul>
              </div>

              {/* Trend 5: Career Readiness Programs */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Focus on Career Readiness Programs
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Universities and institutions are now partnering with training hubs and industry experts to ensure students are <strong>job-ready from day one</strong>.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Career readiness programs include <strong>resume building, mock interviews, mentorship, and skill development courses</strong>.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Platforms like AIAT Digital Hub offer structured pathways that help students prepare for campus placements and emerging job roles.
                  </li>
                </ul>
              </div>

              {/* Trend 6: Data-Driven Hiring */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-xl border-l-4 border-pink-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Data-Driven Hiring Decisions
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Companies are using <strong>analytics and AI tools</strong> to assess candidate performance more efficiently.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Performance in assessments, soft skills, and project portfolios are all analyzed systematically.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    This trend emphasizes the importance of maintaining a <strong>well-rounded profile</strong>, academic excellence, skill certificates, projects, and internships.
                  </li>
                </ul>
              </div>

              {/* Trend 7: Experiential Learning */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
                  Growing Emphasis on Experiential Learning
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Real-world exposure through <strong>internships, live projects, and competitions</strong> is becoming critical.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Students who can demonstrate hands-on problem-solving abilities have a <strong>higher chance of getting placed</strong>.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Experiential learning also builds confidence and domain knowledge, helping students transition smoothly into corporate roles.
                  </li>
                </ul>
              </div>

              {/* Conclusion Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Conclusion
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Campus placements in 2025 are no longer just about marks or degrees. They are about <strong>skills, adaptability, experience, and mindset</strong>. Students who combine technical proficiency with soft skills, practical exposure, and strategic upskilling will stand out in an increasingly competitive environment.
                </p>

                <div className="bg-blue-600/20 p-4 rounded-lg">
                  <p className="text-base font-medium">
                    Pro Tip: Explore platforms like AIAT Digital Hub to upskill, gain hands-on experience, and get placement-ready for the future of work.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CampusPlacements</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Placements2025</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerTrends</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SkillDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#JobReadiness</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIATDigitalHub</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CampusPlacements2025;