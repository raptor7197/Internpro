import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin, Copy } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const BlogPostPage = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'Top 7 Skills Every Graduate Needs in 2025!!',
    author: 'AIAT Team',
    publishDate: 'August 26, 2025',
    readTime: '6 min read',
    image: 'top-skills.jpg'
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
          <img src="../blog_1.jpg" className="w-full h-full object-cover" alt="Blog Hero" />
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
            
            {/* Share Button */}
            {/* <div className="relative ml-auto">
              <button 
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="flex items-center bg-zinc-100 hover:bg-zinc-200 px-3 py-2 rounded-md transition-colors"
              >
                <Share2 size={16} className="mr-2" />
                Share
              </button>
              
              {showShareMenu && (
                <div className="absolute right-0 top-12 bg-white border border-zinc-200 rounded-lg shadow-lg p-3 z-10 min-w-[200px]">
                  <div className="space-y-2">
                    <button className="flex items-center w-full text-left px-3 py-2 hover:bg-zinc-50 rounded-md">
                      <Facebook size={16} className="mr-3 text-blue-600" />
                      Facebook
                    </button>
                    <button className="flex items-center w-full text-left px-3 py-2 hover:bg-zinc-50 rounded-md">
                      <Twitter size={16} className="mr-3 text-blue-400" />
                      Twitter
                    </button>
                    <button className="flex items-center w-full text-left px-3 py-2 hover:bg-zinc-50 rounded-md">
                      <Linkedin size={16} className="mr-3 text-blue-700" />
                      LinkedIn
                    </button>
                    <button 
                      onClick={copyToClipboard}
                      className="flex items-center w-full text-left px-3 py-2 hover:bg-zinc-50 rounded-md"
                    >
                      <Copy size={16} className="mr-3 text-zinc-600" />
                      Copy Link
                    </button>
                  </div>
                </div> */}
              {/* )} */}
            {/* </div> */}
          </div>

          {/* Blog Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-zinc-700 leading-relaxed space-y-8">
              
              {/* Intro */}
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                The future of work isn't about <strong>degrees</strong>—it's about <strong>skills</strong>. 
                That's where <strong>InternPro by AIAT</strong> steps in. We don't just train graduates; 
                we help them build the <strong>Core 7 Career Skills</strong> that companies demand in 2025 and beyond.
              </p>

              <p className="text-base sm:text-lg leading-relaxed mb-8">Here's the breakdown:</p>

              {/* Skill 1: Digital Fluency */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Digital Fluency
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to get started:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>ChatGPT / Gemini</strong> – AI-assisted productivity</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Notion / Trello</strong> – workflow & project management</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Power BI / Tableau</strong> – data visualization basics</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Slack / MS Teams</strong> – seamless online collaboration</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Companies want employees who can adapt quickly to digital tools and automate workflows instead of getting stuck in manual processes.</p>
                </div>
              </div>

              {/* Skill 2: Problem Solving */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Problem Solving
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to sharpen it:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Brilliant.org / Khan Academy</strong> – logical reasoning & puzzles</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>LeetCode / HackerRank</strong> – structured problem-solving for tech roles</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Miro / FigJam</strong> – brainstorming & mapping solutions visually</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>PrepLounge / Harvard & Ivey Case Studies</strong> – practice real-world business problems</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Problem solvers save companies time, money, and stress.</p>
                </div>
              </div>

              {/* Skill 3: Communication */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Communication
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to polish it:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Grammarly / Quillbot</strong> – sharpen your writing</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Toastmasters Online</strong> – practice public speaking</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Loom</strong> – record crisp video updates</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>LinkedIn Posts</strong> – build your professional storytelling voice</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Every job role—technical or not—requires explaining ideas clearly and working with people.</p>
                </div>
              </div>

              {/* Skill 4: Adaptability */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Adaptability
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to stay flexible:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Coursera / Udemy / LinkedIn Learning</strong> – upskill fast</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Notion Templates</strong> – plan, pivot, and manage tasks efficiently</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>AI Tools (ChatGPT / Perplexity)</strong> – adapt to new workflows</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Jira / ClickUp</strong> – practice agile, iterative working</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Adaptable graduates don't panic when industries shift—they thrive.</p>
                </div>
              </div>

              {/* Skill 5: Collaboration */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Collaboration
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to collaborate smarter:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Google Workspace</strong> – docs, sheets, slides in real time</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Figma / Canva</strong> – design collaboration made easy</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Slack Channels / Discord Servers</strong> – daily team communication</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>GitHub</strong> – version control & teamwork for developers</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Collaboration = innovation. Companies need people who can co-create, not just contribute.</p>
                </div>
              </div>

              {/* Skill 6: Critical Thinking */}
              <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl border-l-4 border-red-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Critical Thinking
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to build it:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Notion Second Brain Setup</strong> – organize insights</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Obsidian / Roam Research</strong> – map and connect knowledge</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Harvard Business Review Cases</strong> – practice structured analysis</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Chess.com / Strategy Games</strong> – improve decision-making</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Employers want graduates who question assumptions, not just follow instructions.</p>
                </div>
              </div>

              {/* Skill 7: Leadership Mindset */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
                  Leadership Mindset
                </h2>
                
                <h3 className="text-lg font-bold text-zinc-800 mb-3">Tools to develop it:</h3>
                <ul className="space-y-2 mb-4">
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Trello / Asana</strong> – delegate & track tasks</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Slack / MS Teams</strong> – lead conversations, manage updates</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Coursera Leadership Courses</strong> – structured leadership learning</li>
                  <li className="flex items-start"><span className="w-2 h-2 bg-indigo-600 rounded-full mt-2 mr-3 flex-shrink-0"></span><strong>Volunteer Projects / Hackathons</strong> – practice leading small teams</li>
                </ul>
                <div className="bg-white p-3 rounded-lg border-l-4 border-orange-400">
                  <p className="text-sm"><strong>💡 Why it matters:</strong> Even as a fresher, taking ownership makes you stand out as future leadership material.</p>
                </div>
              </div>

              {/* InternPro Mindset Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 flex items-center">
                  🌐 The InternPro Mindset
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  At <strong>InternPro</strong>, learning isn't about memorizing theory. 
                  It's about <strong>real projects, real tools, and real teamwork.</strong>
                </p>

                <div className="bg-white/10 p-4 rounded-lg mb-4">
                  <p className="text-base">
                    📌 Our positioning is simple: <em>We bridge the gap between campus and corporate by making you job-ready, skill by skill.</em>
                  </p>
                </div>

                <p className="text-xl font-bold text-center">
                  ✨ Because in 2025, <strong>skills speak louder than CVs.</strong>
                </p>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerCore</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#InternPro</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#FutureOfWork</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#SkillBasedLearning</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#GraduateSuccess</span>
              </div>

            </div>
          </div>

          

          
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default BlogPostPage;