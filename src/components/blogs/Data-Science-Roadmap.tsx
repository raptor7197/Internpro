import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const DataScienceRoadmap = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Data Science',
    title: 'Data Science Simplified: A Beginner\'s Roadmap',
    author: 'AIAT Team',
    publishDate: 'September 18, 2025',
    readTime: '8 min read',
    image: '/blog_12.png'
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
          <img src="/blog_12.png" className="w-full h-full object-cover opacity-35" alt="Blog Hero" />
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
                In today's data-driven world, businesses, governments, and nonprofits are swimming in information. But raw data alone doesn't solve problems. Knowing how to ask the right questions, analyze, visualize, and make data-backed decisions is what turns it into opportunity. If you're a beginner eyeing a career in Data Science, here's your roadmap plus why the Data Science for Technologists course from AIAT (AIAT Digital Hub) could be your perfect launchpad.
              </p>

              {/* Why Data Science Section */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Why Data Science? Why Now
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm">
                      <strong>High demand in every sector:</strong> From finance and healthcare to marketing and public policy, data science skills are in shortage everywhere.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                    <p className="text-sm">
                      <strong>Growing complexity of problems:</strong> As global challenges (climate change, pandemics, market uncertainty) intensify, so does the need for people who can handle large, messy datasets and make sense of them.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <p className="text-sm">
                      <strong>Bridging the skills gap:</strong> Many entry-level aspirants know "Excel" or "basic statistics". But what employers really want is someone who can code, model, validate assumptions, interpret results, and communicate insights.
                    </p>
                  </div>
                </div>
              </div>

              {/* Roadmap Section */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Your Roadmap: From Zero to Data-Aware Professional
                </h2>
                
                <p className="mb-6 text-base sm:text-lg">
                  Here's a step-by-step path you can follow even if you're starting fresh:
                </p>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Stage</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">What to Learn</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Why It Matters</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">1. Foundations</td>
                        <td className="px-4 py-3 text-gray-700">Basic statistics (mean, median, variance), probability, hypothesis testing; coding in R or Python</td>
                        <td className="px-4 py-3 text-gray-700">You need these to understand what data is telling you, and what it isn't</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">2. Data Wrangling</td>
                        <td className="px-4 py-3 text-gray-700">Cleaning data, handling missing values, data profiling; exploratory data analysis (EDA)</td>
                        <td className="px-4 py-3 text-gray-700">Good insights come from good data; EDA reveals patterns, outliers, anomalies</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">3. Visualization</td>
                        <td className="px-4 py-3 text-gray-700">Data visualization (charts, graphs, dashboards), using tools/libraries; telling a story with data</td>
                        <td className="px-4 py-3 text-gray-700">Data needs narrative. Visuals help in persuading and communicating with stakeholders</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">4. Modeling</td>
                        <td className="px-4 py-3 text-gray-700">Regression, classification, clustering; model assumptions; evaluation metrics</td>
                        <td className="px-4 py-3 text-gray-700">These are core techniques used in real-world predictions and decision support</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">5. Projects</td>
                        <td className="px-4 py-3 text-gray-700">Working on datasets, case studies, projects; domain-specific applications</td>
                        <td className="px-4 py-3 text-gray-700">Practical experience makes you employable, builds confidence</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">6. Soft Skills</td>
                        <td className="px-4 py-3 text-gray-700">Critical thinking, collaboration, communicating results; understanding bias, privacy, fairness</td>
                        <td className="px-4 py-3 text-gray-700">Being technically proficient isn't enough; ethical and clear communication makes the difference</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* AIAT Course Section */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  How Data Science for Technologists by AIAT Maps to Your Path
                </h2>
                
                <p className="mb-6 text-base sm:text-lg">
                  If you follow the roadmap above, the AIAT course checks all the right boxes. Here's what you get and how it lines up:
                </p>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <p className="text-sm">
                      <strong>Course Duration and Level:</strong> A 16-week intermediate level course. Enough time to go deep without being overwhelming.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                    <p className="text-sm">
                      <strong>Hours and Rigor:</strong> 300-400 hours of rich learning experiences. This means you don't just skim over topics.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <p className="text-sm">
                      <strong>Core Skills Taught:</strong> Statistical analysis using R, Exploratory Data Analysis (EDA), data visualization, understanding and testing model assumptions.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <p className="text-sm">
                      <strong>Real-world applications:</strong> Students will learn to pick methods suited to problems, evaluate data quality, manipulate data etc.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-red-400">
                    <p className="text-sm">
                      <strong>Evaluation and Projects:</strong> Includes self-assessment and projects which push you to apply what you've learned. Best way to cement skills.
                    </p>
                  </div>
                  <div className="bg-white p-4 rounded-lg border-l-4 border-indigo-400">
                    <p className="text-sm">
                      <strong>Facilitator and Credibility:</strong> Course authored by AIAT with credentials and institutional backing. This lends weight when you show your course credentials to employers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Who Should Take Section */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Who Should Take This Course?
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  You'll benefit most if you are:
                </p>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    A graduate with minimal experience in data science, looking to build a strong foundation.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    A working professional (non-tech or tech adjacent) wanting to pivot into analysis, business intelligence or data roles.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Someone who prefers structured learning with projects rather than only self-study.
                  </li>
                </ul>
              </div>

              {/* Tips Section */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Tips to Maximize Your Learning
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Don't rush:</strong> Make sure to really spend time in the first few weeks mastering statistics and R basics.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Work on side projects as you go</strong> (Kaggle, open data, things around your interest). Helps to solidify what you learn.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Pair up with peers or mentors</strong> to review your work; feedback helps catch blind spots.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Document your journey:</strong> blog posts, GitHub notebooks, visualizations. These build your portfolio.
                  </li>
                </ul>
              </div>

              {/* Final Thoughts Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center">
                  Final Thoughts
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  If you follow a structured roadmap, invest effort, and keep building projects, you can go from beginner to confident data practitioner. The Data Science for Technologists course at AIAT offers one of the most well-rounded ways to do this: good depth, real projects, solid facilitation.
                </p>

                <div className="bg-white/10 p-4 rounded-lg mb-4">
                  <p className="text-base">
                    If you're serious about stepping into data science, this could be the right time. Enroll, commit, and let the data guide your journey.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#DataScience</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#BeginnerRoadmap</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#DataAnalytics</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIAT</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#LearningPath</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DataScienceRoadmap;
