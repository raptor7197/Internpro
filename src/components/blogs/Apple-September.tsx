import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const AppleLaunch = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Tech Industry',
    title: 'Apple September Launch & What It Means for Tech Jobs',
    author: 'AIAT Team',
    publishDate: 'September 9, 2025',
    readTime: '6 min read',
    image: 'apple-launch.jpg'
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
          <img src="../blog_3.jpg" className="w-full h-full object-cover opacity-35" alt="Blog Hero" />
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
                Every September, tech watchers worldwide turn their attention to Apple's annual product launch. This year, the event—taglined <em>"Awe-dropping"</em>—is happening on <strong>September 9, 2025</strong>, at the Steve Jobs Theater in Cupertino. Apple is expected to debut the <strong>iPhone 17 lineup</strong>, possibly including a sleeker "iPhone Air," new Apple Watch models, upgraded iPads, and perhaps even refreshed Vision Pro hardware.
              </p>

              {/* Point 1: Accelerating Automation */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Accelerating Automation and Its Impact on Manufacturing Jobs
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  According to recent reports, Apple is mandating increased <strong>automation among its suppliers</strong>, such that the introduction of robots and automated processes is now often required to secure contracts.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                    <p className="text-sm">
                      <strong>Short-term effect:</strong> This may reduce demand for lower-skilled factory roles, replacing manual labor with machines.
                    </p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm">
                      <strong>Long-term outcome:</strong> Rising need for <strong>automation engineers</strong>, <strong>robotics specialists</strong>, and <strong>systems integrators</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Point 2: AI Integration */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  AI Integration Driving Demand Across the Ecosystem
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Apple's product roadmap is increasingly shaped by <strong>Apple Intelligence</strong>, its AI-focused ecosystem. While not all features may debut this September, expectations of AI rollouts in future iOS versions and devices are high.
                </p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                  <ul className="text-sm space-y-2">
                    <li>• This push amplifies demand for <strong>AI specialists</strong>, <strong>machine learning engineers</strong>, <strong>data scientists</strong>, and <strong>AI UX/UI designers</strong>.</li>
                    <li>• The synergy of software and hardware innovation also creates openings in <strong>product coordination</strong>, <strong>user experience research</strong>, and <strong>AI ethics and compliance</strong>.</li>
                  </ul>
                </div>
              </div>

              {/* Point 3: Broad Impact Table */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  A Broad Impact on Tech Employment
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Sector</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Potential Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Manufacturing & Automation</td>
                        <td className="px-4 py-3 text-gray-700">Fewer manual jobs, more opportunities for skilled automation and robotics engineers.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Research & Development</td>
                        <td className="px-4 py-3 text-gray-700">Surge in roles for software, AI, chip design, and systems engineering talent.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Supply Chain & Operations</td>
                        <td className="px-4 py-3 text-gray-700">Growth in logistics, project management, and quality control across U.S. facilities.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Skilled Labor & Training</td>
                        <td className="px-4 py-3 text-gray-700">Demand for specialized skills may encourage reskilling in AI, robotics, and hardware.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Point 4: Bottom Line */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Bottom Line: What This Means for Job Seekers and the Industry
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <p className="text-sm">
                      <strong>For professionals:</strong> It's a pivotal time to cultivate skills in <strong>automation</strong>, <strong>AI/ML</strong>, <strong>chip engineering</strong>, and <strong>embedded systems</strong>—roles that are gaining prominence.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm">
                      <strong>For the broader job market:</strong> Apple's aggressive U.S. investment not only protects its supply chain from geopolitical risk but also gives rise to <strong>high-value, high-skill employment opportunities</strong>.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <p className="text-sm">
                      <strong>For economic ecosystems:</strong> Cities housing Apple's expanded operations may experience significant economic uplift, fueled by innovation clusters and engineering talent magnetism.
                    </p>
                  </div>
                </div>
              </div>

              {/* Final Note Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center">
                  🍎 Final Note
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Apple's September 2025 launch is not just about gadgets—it's a glimpse into the company's future strategy of <strong>automation, AI expansion, and domestic manufacturing</strong>. 
                </p>

                <div className="bg-white/10 p-4 rounded-lg mb-4">
                  <p className="text-base">
                    For tech professionals, it's a signpost: <strong>evolve your skills in automation and AI, and you'll be at the forefront of this transformation</strong>.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AppleLaunch</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechJobs</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Automation</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#ArtificialIntelligence</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Manufacturing</span>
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

export default AppleLaunch;