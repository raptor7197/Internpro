import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const GoogleIndiaHiring = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'Google India Hiring News — Analysis for Students',
    author: 'AIAT Team',
    publishDate: 'September 22, 2025',
    readTime: '8 min read',
    image: 'google-india-hiring.jpg'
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
          <img src="../blog_15.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                For students and early career professionals in India eyeing roles in top tech firms, announcements around hiring at Google often carry big weight. But what's real, what's hype, and what should you really focus on? In this blog post, we dig into the latest on Google India's hiring, confirmed facts, emerging signals, and tips to position yourself better.
              </p>

              {/* 1. What We Know */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  What We Know: Current Hiring Listings & Scope
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Active Job Openings in India</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        On Google's official careers portal (India filter), there are approximately 351 active roles spanning software, cloud, program & product domains.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Other sources report "400+ tech + non-tech roles" currently being recruited across India.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Roles cover everything from Software Engineering, Data Science, Product Management to Marketing, Sales, Operations.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <h3 className="font-bold text-green-800 mb-2">Growth of Big Tech in India</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        FAAMNG companies expanded their India headcount by 16% in the past year, driven by AI, cloud & high-end work.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Google's hiring push is often linked to making India a "global capability center," shifting more core and R&D roles to India.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Among Indian IT firms, many are cutting or restructuring, while Big Tech continues to hire.
                      </li>
                    </ul>
                  </div>

                  <p className="text-base italic bg-white p-3 rounded-lg">
                    For many students, Google India may present a more stable opportunity compared to fluctuations in local IT firms.
                  </p>
                </div>
              </div>

              {/* 2. Contrasting Signals */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Contrasting Signals & Challenges
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-400">
                    <h3 className="font-bold text-red-800 mb-2">Layoffs & Role Cuts</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Google has recently cut 100+ jobs in its design / UX / research teams as part of a cost-cutting / refocus on AI strategy.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-red-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        These cuts suggest that even at a company widely seen as growing, certain roles (especially non-core ones) may come under pressure if they don't align with evolving priorities.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-yellow-400">
                    <h3 className="font-bold text-yellow-800 mb-2">Hiring Policy & Political Pressure</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        U.S. President Donald Trump has publicly urged tech giants like Google and Microsoft to halt hiring in India and focus on hiring Americans instead.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        However, supply/demand dynamics in the tech world may limit how much companies comply with such directives. India remains a critical talent pool.
                      </li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <h3 className="font-bold text-purple-800 mb-2">Hiring Process Adjustments</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Google's CEO Sundar Pichai has said the company is bringing back in-person interviews due to concerns about AI-assisted cheating during virtual interviews.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        This change means candidates must be ready to demonstrate their skills in person, not rely solely on remote coding tests or take-home assignments.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 3. What This Means for Students */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  What This Means for Students / Job Aspirants
                </h2>
                
                <div className="space-y-3">
                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-2">Focus on High-Demand Skills</h3>
                    <p className="text-sm">Given Google's priorities, roles in AI, ML, cloud, infrastructure, data science, system design are likely safer bets. Soft/creative roles (UX, design research) may face more volatility.</p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-2">Build Strong Technical Foundations</h3>
                    <ul className="space-y-1 text-sm mt-2">
                      <li>• Deep knowledge of data structures, algorithms, system design, distributed systems, ML theory</li>
                      <li>• Showcase projects, open source contributions, or side projects that reflect real engineering rigor</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-2">Prepare for In-Person Rounds</h3>
                    <p className="text-sm">Since Google is reintroducing onsite interviews, practice not just coding, but problem solving live, whiteboarding, and clear communication.</p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-2">Keep an Eye on Google's Strategy in India</h3>
                    <ul className="space-y-1 text-sm mt-2">
                      <li>• Watch for new centers, R&D hubs, or special projects in India</li>
                      <li>• Google recently inaugurated a Safety Engineering Centre in Hyderabad (its first in Asia-Pacific)</li>
                      <li>• Track leadership changes: Ragini Das has joined Google India as Head of Startups</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-green-800 mb-2">Resilience & Diversification</h3>
                    <p className="text-sm">Don't depend solely on Google. Build a portfolio of skills attractive to other Big Tech, product firms, or AI startups.</p>
                  </div>
                </div>
              </div>

              {/* 4. Suggested Insights */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Key Insights to Track
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Metric</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Why It Helps</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Google India job listings over time</td>
                        <td className="px-4 py-3 text-gray-700">Shows growth / fluctuations in hiring</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Big Tech India Headcount Growth</td>
                        <td className="px-4 py-3 text-gray-700">Puts Google's hiring in context (16% growth)</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Tech vs Overall Hiring in India</td>
                        <td className="px-4 py-3 text-gray-700">Validates that tech hiring remains strong</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Role Cuts vs Role Creation</td>
                        <td className="px-4 py-3 text-gray-700">Visual contrast of shifting priorities (100+ design cuts vs AI/ML growth)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 5. Risks & Caveats */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-xl border-l-4 border-yellow-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Risks & Caveats (Fact Check)
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Google's public listings show only currently open roles. Internal or stealth hiring may exist beyond public view.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Media reports of "shifting core team roles to India" or global layoffs may exaggerate how many actual roles are being moved vs newly posted.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Political pressure (e.g. US statements) may influence perception but not always actual hiring strategy. Many Big Tech firms continue expanding India operations.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Reinstating in-person interviews is a recent pivot. Its full impact on candidate experience is yet to be seen.
                  </li>
                </ul>
              </div>

              {/* 6. Actionable Tips */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Actionable Tips for Students
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Track Google's India job listings weekly</strong> – subscribe to alerts for roles in Bangalore, Hyderabad, Mumbai, etc.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Master core CS & ML topics</strong> – algorithmic thinking, statistics, system design that are future-proof.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Build a project portfolio</strong> – small but solid projects (e.g. ML model, infra tool, open-source) help distinguish you.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Practice for in-person interviews</strong> – whiteboards, live coding, explaining thought process aloud.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Stay updated on Google's India announcements</strong> – e.g. new centers, India-focused R&D, startup programs.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Diversify applications</strong> – don't rely exclusively on Google; also consider AI startups, product firms, research labs.
                  </li>
                </ul>
              </div>

              {/* Key Stats Highlight */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600 mt-8">
                <h3 className="text-lg font-bold text-indigo-900 mb-3">Key Numbers to Remember</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">351+</div>
                    <div className="text-sm text-gray-600">Active job openings in India</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">16%</div>
                    <div className="text-sm text-gray-600">Big Tech India headcount growth</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-indigo-600">100+</div>
                    <div className="text-sm text-gray-600">Design/UX roles cut recently</div>
                  </div>
                </div>
              </div>

              {/* Conclusion Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  The Bottom Line
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Google India continues to hire actively, but the landscape is nuanced. Focus on AI, ML, and core engineering skills. Prepare for in-person interviews. Stay informed about strategic shifts and diversify your options.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    The opportunity is real, but so is the competition. <strong>Position yourself strategically, build tangible skills, and stay adaptable.</strong>
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#GoogleIndia</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechHiring</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerTips</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#BigTech</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SoftwareEngineering</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#JobSearch</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default GoogleIndiaHiring;