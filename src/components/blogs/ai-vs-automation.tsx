import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const AIvsAutomation = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Technology',
    title: 'AI vs Automation: What Students Must Learn to Future-Proof Their Careers',
    author: 'AIAT Team',
    publishDate: 'September 23, 2025',
    readTime: '8 min read',
    image: 'ai-vs-automation.jpg'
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
          <img src="../blog_16.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                In today's fast-evolving tech landscape, students often hear two buzzwords side by side: automation and artificial intelligence (AI). While they're related, they are not the same. Understanding how they differ, and more importantly, what to learn, can make the difference between being replaced by machines or becoming the person who builds them.
              </p>

              {/* Automation vs AI Comparison */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Automation vs AI: What's the difference?
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Feature</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Automation</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">AI (Artificial Intelligence)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Definition</td>
                        <td className="px-4 py-3 text-gray-700">Replacing or simplifying repetitive tasks via rules, scripts, fixed workflows</td>
                        <td className="px-4 py-3 text-gray-700">Systems that can learn, adapt, predict, and make decisions, often on data they haven't seen before</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Example</td>
                        <td className="px-4 py-3 text-gray-700">Macro that fills form fields, script that sends emails, conveyor-belt robot</td>
                        <td className="px-4 py-3 text-gray-700">Chatbots, self-driving car components, recommendation engines, computer vision, predictive analytics</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Scope</td>
                        <td className="px-4 py-3 text-gray-700">Deterministic, rule-based, limited adaptability</td>
                        <td className="px-4 py-3 text-gray-700">Flexible, probabilistic, capable of generalization and ongoing learning</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Goal</td>
                        <td className="px-4 py-3 text-gray-700">Reduce manual effort, increase consistency</td>
                        <td className="px-4 py-3 text-gray-700">Mimic human intelligence in specialized tasks; augment decision-making</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-white p-4 rounded-lg mt-4">
                  <p className="text-sm font-medium">
                    <strong>In short:</strong> automation handles the "if X then Y" logic at scale; AI handles "what should X be in the first place?" or "what is the best next step?" given ambiguity.
                  </p>
                </div>
              </div>

              {/* Learning Roadmap */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Students Should Learn: Roadmap & Skills
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Foundation: programming & data structures</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Python, Java, or other languages</li>
                      <li>• Algorithms & data structures</li>
                      <li>• Basics of version control (Git)</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <h3 className="font-bold text-purple-800 mb-2">Data & statistics</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Descriptive statistics, probability</li>
                      <li>• Data cleaning, feature engineering</li>
                      <li>• Exploratory data analysis</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                    <h3 className="font-bold text-orange-800 mb-2">Automation & scripting</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Shell / command-line scripting</li>
                      <li>• Task scheduling, workflows (cron, Airflow)</li>
                      <li>• Basic API usage & integration</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <h3 className="font-bold text-green-800 mb-2">Machine learning & AI fundamentals</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Regression, classification, clustering</li>
                      <li>• Neural networks, deep learning</li>
                      <li>• Model evaluation, overfitting, bias/variance</li>
                      <li>• Feature importance, explainability</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-teal-400">
                    <h3 className="font-bold text-teal-800 mb-2">Deployment, MLOps & infrastructure</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Containerization (Docker)</li>
                      <li>• Model serving (Flask, FastAPI)</li>
                      <li>• Monitoring, versioning, model pipelines</li>
                      <li>• Ethical AI, fairness, privacy</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400">
                    <h3 className="font-bold text-pink-800 mb-2">Soft skills & domain adaptation</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Problem framing & design thinking</li>
                      <li>• Communication & collaboration</li>
                      <li>• Domain knowledge (healthcare, finance, manufacturing, etc.)</li>
                      <li>• Keeping up with research & trends</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* AIAT Digital Hub Section */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  How AIAT Digital Hub Helps You Bridge the Gap
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-lg">
                    <h3 className="font-bold text-purple-800 mb-3 text-lg">Long Courses (InternPro / Deep Tracks)</h3>
                    <p className="text-sm mb-3">These courses dive deeper, combining practical work and mentorship to help you build real systems. Some of the courses you'll find are:</p>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        <strong>AI for Next Generation</strong> – focused on generative models, advanced AI techniques.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        <strong>Data Science for Technologists</strong> – for bridging data science with engineering skills.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        <strong>Software Engineering for Data Science</strong> – combining software practices with ML workflows.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        <strong>Business Intelligence & Data Visualization</strong> – turning data into insights via visualization.
                      </li>
                    </ul>
                    <div className="bg-purple-50 p-3 rounded-lg mt-3">
                      <p className="text-xs italic">These long courses typically include a virtual internship component so that your learning is grounded in real-world application.</p>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-lg">
                    <h3 className="font-bold text-purple-800 mb-3 text-lg">Short Courses (Fundamental Building Blocks)</h3>
                    <p className="text-sm mb-3">If you're starting out, Digital Hub also offers modular short courses to help you gain foundational skills. Some of these are:</p>
                    <div className="grid sm:grid-cols-2 gap-2">
                      <div className="text-sm">• Introduction to Programming</div>
                      <div className="text-sm">• Web Development Fundamentals</div>
                      <div className="text-sm">• Introduction to Cybersecurity Toolkit</div>
                      <div className="text-sm">• Introduction to Data Analytics</div>
                      <div className="text-sm">• Cloud Computing</div>
                      <div className="text-sm">• Networking, Databases</div>
                      <div className="text-sm">• ChatGPT for Business Leaders</div>
                      <div className="text-sm">• Introduction to Project Management in IT</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg mt-3">
                      <p className="text-xs italic">These shorter courses help you validate interest, build confidence, and prepare you for more advanced tracks.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* How to Use the Roadmap */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  How You Can Use This Roadmap + Digital Hub to Advance
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">1</span>
                    <div>
                      <strong>Start with foundational short courses.</strong> Pick "Introduction to Programming," "Introduction to Data Analytics," "Intro to Databases," etc. They give you the basics you need to understand how data and logic flows work.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">2</span>
                    <div>
                      <strong>Move into specialization.</strong> Once comfortable, choose one long course track based on your interest, e.g. Data Science, AI for your engineering discipline, Software Engineering for Data Science.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">3</span>
                    <div>
                      <strong>Work on real-world projects.</strong> The long courses via InternPro include a project/internship component, so you'll not just learn theory, you'll build something you can show to employers.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">4</span>
                    <div>
                      <strong>Iterate and cross-learn.</strong> After finishing one track, you can take adjacent courses (e.g. switch from AI for Mechanical to business intelligence) to broaden your skill set.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-orange-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold mr-3 flex-shrink-0 mt-0.5">5</span>
                    <div>
                      <strong>Stay current with electives.</strong> Use short or bespoke courses (like "ChatGPT for Business Leaders") to stay updated with emerging tech and domain trends.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Why AI Sets You Apart */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Why Learning AI (Not Just Automation) Will Set You Apart
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Problem complexity matters.</strong> Automation can handle structured tasks, but real challenges involve ambiguity, where AI shines.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Higher ceilings.</strong> As an AI-capable engineer or data scientist, you can push into R&D, strategy, product design, and leadership roles.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Sustainability.</strong> As more tasks are automated, the future jobs will demand skills of adaptation, creative problem solving, and AI oversight.
                    </div>
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <div>
                      <strong>Portfolio strength.</strong> AI projects are often more impressive, recommendation engines, image classifiers, NLP assistants. These show you can handle messy domain problems, not just boilerplate scripts.
                    </div>
                  </li>
                </ul>
              </div>

              {/* Conclusion Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Conclusion
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Automation took over routine work. AI is now pushing into complex decision-making. For students, learning automation provides a necessary baseline, but mastery of AI is what will truly open doors to future roles.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    With its blend of short foundational courses and deeper long tracks (including internship-style project work), <strong>AIAT Digital Hub offers a clear pathway for students to level up</strong>. Whether you're just starting or seeking specialization, aligning your learning journey with AI + automation fluency is one of the smartest career moves you can make.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIvsAutomation</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#FutureProof</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#MachineLearning</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIATDigitalHub</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerDevelopment</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechSkills</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AIvsAutomation;