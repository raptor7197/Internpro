import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const CareerMistakesFreshers = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'Top 10 Career Mistakes Freshers Make (From a Recruiter\'s Perspective)',
    author: 'AIAT Team',
    publishDate: 'October 19, 2025',
    readTime: '9 min read',
    image: 'career-mistakes-freshers.jpg'
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="bg-white">
      <Navbar />
      
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-zinc-700">
          <img src="../blog_18.jpg" className="w-full h-full object-cover" alt="Blog Hero" />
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

          <div className="prose prose-lg max-w-none">
            <div className="text-zinc-700 leading-relaxed space-y-8">
              
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                Starting your career is exciting, but also confusing. You're full of enthusiasm, ambition, and ideas, yet recruiters often see the same avoidable mistakes that hold freshers back from landing great opportunities.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                After reviewing thousands of resumes and interviews, here's what we, recruiters and hiring managers, really wish freshers understood before stepping into the job market.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Treating the Resume Like a Formality
                </h2>
                
                <p className="mb-3 text-base"><strong>What recruiters see:</strong> Generic templates, irrelevant achievements, and a long list of buzzwords.</p>
                <p className="mb-3 text-base"><strong>Reality check:</strong> Your resume is your first impression. Recruiters spend less than 10 seconds scanning it.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-green-400 mt-4">
                  <p className="font-bold text-green-800 mb-2">What to do instead:</p>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      Keep it 1 page.
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      Highlight projects, internships, and measurable impact ("Reduced response time by 30%" sounds better than "Worked on APIs").
                    </li>
                    <li className="flex items-start">
                      <span className="w-1.5 h-1.5 bg-green-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                      Tailor your resume for each role.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Applying Without Research
                </h2>
                
                <p className="mb-3 text-base"><strong>Mistake:</strong> Sending the same application to 50 companies without understanding what each does.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> It screams "I just need a job", not "I care about your company."</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-green-400 mt-4">
                  <p className="font-bold text-green-800 mb-2">Fix it: Spend 10-15 minutes on:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Company website</li>
                    <li>• LinkedIn page</li>
                    <li>• Recent news / products</li>
                  </ul>
                  <p className="text-sm mt-2">Mention something specific in your cover letter or interview, it immediately sets you apart.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Chasing Job Titles, Not Skills
                </h2>
                
                <p className="mb-3 text-base">Freshers often look for "Data Analyst," "Marketing Executive," or "Software Engineer" titles, even when they lack core skills.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> The title doesn't matter if you can't show capability.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400 mt-4">
                  <p className="font-bold text-purple-800 mb-2">Fix it: Focus on building skills first, title later.</p>
                  <p className="text-sm">Short-term internships, freelancing, or real-world projects (like those at AIAT Digital Hub) give you portfolio-proof, which recruiters value far more than fancy degree lines.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Not Respecting Timelines & Communication
                </h2>
                
                <p className="mb-3 text-base">Ignoring interview emails, showing up late, or replying days later are major red flags.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> If you can't communicate now, what about when you're on the job?</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400 mt-4">
                  <p className="font-bold text-orange-800 mb-2">Fix it:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Acknowledge every email within 24 hours.</li>
                    <li>• Confirm interview details.</li>
                    <li>• Follow up politely, not desperately.</li>
                  </ul>
                  <p className="text-sm mt-2 font-medium">Professionalism always stands out.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Weak Interview Communication
                </h2>
                
                <p className="mb-3 text-base"><strong>Mistake:</strong> Memorized answers, unclear explanations, or filler words ("Umm," "Like," "You know").</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> We don't expect perfection, we expect clarity and authenticity.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-teal-400 mt-4">
                  <p className="font-bold text-teal-800 mb-2">Fix it:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Practice explaining your projects in simple terms.</li>
                    <li>• Use the STAR method (Situation, Task, Action, Result).</li>
                    <li>• Be confident in saying "I don't know, but I'd love to learn."</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-xl border-l-4 border-pink-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Ignoring Soft Skills
                </h2>
                
                <p className="mb-3 text-base">Freshers often underestimate how much teamwork, adaptability, and attitude matter.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> Skills can be taught. Mindset can't.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-pink-400 mt-4">
                  <p className="font-bold text-pink-800 mb-2">Fix it: Develop:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Communication & collaboration</li>
                    <li>• Time management</li>
                    <li>• Problem-solving mindset</li>
                  </ul>
                  <p className="text-sm mt-2">Even in tech roles, people skills are what get you promoted.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
                  Not Showcasing Projects or Work Samples
                </h2>
                
                <p className="mb-3 text-base"><strong>Mistake:</strong> Saying "I've learned XYZ" without showing proof.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> We love candidates who show, not tell.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-indigo-400 mt-4">
                  <p className="font-bold text-indigo-800 mb-2">Fix it:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Add a portfolio link, GitHub, or Behance (depending on your domain).</li>
                    <li>• Include academic or personal projects, even small ones.</li>
                    <li>• If you've taken a digital course, highlight what you built during it.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-xl border-l-4 border-yellow-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">8</span>
                  Ignoring LinkedIn & Personal Branding
                </h2>
                
                <p className="mb-3 text-base">Many freshers either don't have a LinkedIn profile or copy-paste their resume into it.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> LinkedIn isn't optional, it's your public resume.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-yellow-400 mt-4">
                  <p className="font-bold text-yellow-800 mb-2">Fix it:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Add a professional photo & headline ("Aspiring Data Analyst | Excel | Power BI | Python").</li>
                    <li>• Post about what you're learning.</li>
                    <li>• Engage with industry professionals, visibility brings opportunity.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl border-l-4 border-red-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">9</span>
                  Not Investing in Continuous Learning
                </h2>
                
                <p className="mb-3 text-base"><strong>Mistake:</strong> Thinking college was the end of learning.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> The job market changes faster than curriculums.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-red-400 mt-4">
                  <p className="font-bold text-red-800 mb-2">Fix it: Keep upskilling through:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Micro-courses (AI, Cloud, Digital Marketing, Data Analytics, etc.)</li>
                    <li>• Industry certifications</li>
                    <li>• Project-based learning programs like AIAT Digital Hub, where you build instead of just watch.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-6 rounded-xl border-l-4 border-emerald-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">10</span>
                  Giving Up Too Soon
                </h2>
                
                <p className="mb-3 text-base">Rejections sting, but they're part of every recruiter's story too.</p>
                <p className="mb-3 text-base"><strong>Recruiter's POV:</strong> Persistence often beats talent. The ones who follow up, learn, and reapply after improving, they're the ones we remember.</p>
                
                <div className="bg-white p-4 rounded-lg border-l-4 border-emerald-400 mt-4">
                  <p className="font-bold text-emerald-800 mb-2">Fix it:</p>
                  <ul className="space-y-1 text-sm">
                    <li>• Treat every rejection as feedback.</li>
                    <li>• Refine your skills. Reapply smarter.</li>
                  </ul>
                  <p className="text-sm mt-2 font-medium">Your attitude matters as much as your aptitude.</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Final Thought
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  The truth is, no fresher is "perfect". Recruiters don't expect you to have years of experience. What we do expect is:
                </p>

                <ul className="space-y-2 text-base mb-4">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    A learner's mindset
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Professional communication
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-400 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Willingness to grow
                  </li>
                </ul>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    Avoid these 10 mistakes, and you won't just get hired, you'll build a career that lasts.
                  </p>
                </div>

                <div className="bg-blue-600/20 p-4 rounded-lg mt-4">
                  <p className="text-base font-medium">
                    Ready to become industry-ready? Explore skill-based, project-driven courses at AIAT Digital Hub and turn your potential into performance.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerAdvice</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Freshers</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#JobSearch</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#RecruiterPerspective</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerMistakes</span>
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

export default CareerMistakesFreshers;