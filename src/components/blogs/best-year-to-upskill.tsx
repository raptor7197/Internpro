import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const BestYearUpskill = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career Development',
    title: 'Why 2025 Is the Best Year to Upskill Position Yourself for the Future',
    author: 'AIAT Team',
    publishDate: 'September 29, 2025',
    readTime: '7 min read',
    image: ''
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
          <img src="../blog_9.png" className="w-full h-full object-cover " alt="Blog Hero" />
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
                The world of work is changing faster than ever. New technologies, shifting economies, environmental focus, and global competition are reshaping what employers want. If you want not just to survive, but to thrive in your career, 2025 is a perfect moment to invest in yourself. Upskilling now means you stay relevant, become more valuable, and open doors for the new kinds of jobs coming in.
              </p>

              {/* What's Driving the Change */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-6">
                  What's Driving the Change
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-blue-800 mb-3">Technology & AI Acceleration</h3>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Artificial Intelligence, machine learning, automation and big data are no longer futuristic, they're now central to many industries. Companies increasingly expect employees who understand these tools.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        The pace of change: roles most exposed to AI are seeing skill requirements evolve much faster than roles that are less exposed.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-blue-800 mb-3">Skills Gaps Are a Major Barrier</h3>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Many employers report that lack of the right skills is among the biggest obstacles to business transformation.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        To stay competitive, both workers and organisations must close those gaps.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-blue-800 mb-3">New Skills Will Be Valued More Than Degrees in Some Fields</h3>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Skill-based hiring is rising, especially in fields linked to AI, green tech, data, cybersecurity, or roles that require adaptability and creative thinking.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Employers are increasingly looking for proof that you can do something, not just that you studied it. Certifications, portfolios, micro-credentials, real-world projects are gaining importance.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-blue-800 mb-3">Human & Soft Skills Still Matter — Even More</h3>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Skills like analytical thinking, resilience, curiosity, adaptability, communication, leadership & social influence are among those that distinguish thriving jobs from declining ones.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        As more routine tasks become automated, uniquely human skills will be what make someone irreplaceable.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-blue-800 mb-3">Global & Local Trends Support Upskilling</h3>
                    <ul className="space-y-2 text-base">
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        Many organisations, both public and private globally, are planning large-scale upskilling and reskilling efforts.
                      </li>
                      <li className="flex items-start">
                        <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        In local economies too, there is rising demand for skilled talent in tech, green energy, health, digital services etc. The supply of "future-ready" workers is still limited, which makes being skilled an asset.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* What Makes 2025 Special */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Makes 2025 Special — And Why You Should Act Now
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Many of the trends that we have been anticipating are converging in 2025: AI adoption, environmental urgency, remote work, digital transformation. When many forces act together, change happens faster.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Waiting has opportunity cost: those who adapt early will likely catch better roles, higher pay, more growth. Those who delay risk being left behind.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Several reports suggest that by 2030 the gap between skills required and skills possessed will widen unless people act now.
                  </li>
                </ul>
              </div>

              {/* Skills to Focus On */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Skills to Focus On in 2025
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Skill Area</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Why It's Important</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">AI & Machine Learning / Data Analytics</td>
                        <td className="px-4 py-3 text-gray-700">Businesses need to make sense of data, automate repetitive work, predict trends.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Cybersecurity & Networks</td>
                        <td className="px-4 py-3 text-gray-700">As more work goes digital, security risk grows. Experts in these areas are scarce.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Digital Literacy / Tech Tools</td>
                        <td className="px-4 py-3 text-gray-700">Even non-tech roles will need comfort with collaboration tools, cloud, digital workflows.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Creative Thinking / Innovation</td>
                        <td className="px-4 py-3 text-gray-700">When many tasks are automated, creativity and ability to solve new problems matter more.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Adaptability / Resilience</td>
                        <td className="px-4 py-3 text-gray-700">Being able to learn, adapt, change roles, adjust to disruptions sets you apart.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Human Skills: Leadership, Communication, Emotional Intelligence</td>
                        <td className="px-4 py-3 text-gray-700">AI can't replicate these; these are still what glue teams and organisations together.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* How to Upskill Smartly */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  How to Upskill Smartly
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Choose relevant, trusted learning paths:</strong> online courses, certifications, workshops, micro-credentials. Make sure the skills taught align with market demand.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Blend hard and soft skills:</strong> Technical skills plus human skills is a powerful combo.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Practical experience:</strong> Apply what you learn through side projects, volunteering, freelancing etc. Projects build evidence in your portfolio.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Stay curious & keep learning:</strong> Upskilling isn't once-off. Make learning continuous.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Be flexible:</strong> Be open to shifting roles, industries, working remotely, hybrid models.
                  </li>
                </ul>
              </div>

              {/* Possible Objections */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Possible Objections & How to Overcome Them
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-400">
                    <p className="text-sm">
                      <strong>"I don't have time"</strong> → Use micro-learning, shorter courses, online platforms, flexible schedules.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-yellow-400">
                    <p className="text-sm">
                      <strong>"It costs too much"</strong> → Many free or low-cost-high-value resources exist; companies may sponsor; scholarships; use crowd-sourcing of knowledge (peer groups).
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <p className="text-sm">
                      <strong>"What if my current role becomes irrelevant?"</strong> → That's exactly the point: broader skills give you mobility. Even if one job fades, you can transition into growing ones.
                    </p>
                  </div>
                </div>
              </div>

              {/* Call to Action Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  The Time Is Now
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  The convergence of technology, changing work patterns, and economic shifts makes 2025 a pivotal year for professional development. Those who invest in learning today will be the ones thriving tomorrow.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    Don't wait for change to happen to you. <strong>Make it work for you by upskilling strategically and consistently.</strong>
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Upskilling2025</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#FutureSkills</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AISkills</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SkillBasedHiring</span>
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

export default BestYearUpskill;