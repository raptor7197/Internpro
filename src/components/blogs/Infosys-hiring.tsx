import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const InfosysHiring = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Hiring',
    title: 'Infosys Q2 Hiring Buzz: 20,000 Freshers Incoming Here\'s What You Need to Know',
    author: 'AIAT Team',
    publishDate: 'September 18, 2025',
    readTime: '4 min read',
    image: '/blog_6.png'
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
          <img src="/blog_6.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
            <div className="text-zinc-700 leading-relaxed space-y-6">
              
              {/* Intro */}
              <p className="text-lg sm:text-xl leading-relaxed text-zinc-800 font-medium">
                Hey graduates, pause that job-app scroll for a sec! While the IT world is buzzing with layoff news, here's your shot at hope: <strong>Infosys just dropped a major hiring announcement for Q2</strong>, and it's big. We're talking <strong>20,000 fresh openings</strong> for graduates, yes, you read that right!
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                This isn't just about numbers, it's a signal that the IT giant is betting on young tech talent to climb higher, especially with a strong push in <strong>AI, cloud, and digital skills</strong>. Curious how to ride this wave and become job-ready? Let's break it down.
              </p>

              {/* Section 1: What's Happening Right Now */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  What's Happening Right Now
                </h2>
                
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Infosys is upping its campus hiring game in Q2</strong>, inviting senior employees to join interview panels and connect directly with college campuses across India.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    The company's bold move? Hiring <strong>around 20,000 fresh graduates in 2025</strong>, solidifying its stand as a fresher-friendly tech leader.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    And the reason behind this surge? Growth in <strong>enterprise demand and AI projects</strong>, creating real momentum and more work for newcomers.
                  </li>
                </ul>
              </div>

              {/* Section 2: Why It Matters to You */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Why It Matters to You
                </h2>
                
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>No layoffs, but more opportunities:</strong> Unlike TCS, Infosys is choosing expansion over cuts, signaling confidence in fresh talent.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>AI + Skills = Career Fuel:</strong> Infosys has already trained <strong>275,000 employees</strong> in AI and digital tools, ensuring your skills won't just be relevant, they'll be in demand.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Campus interviews are back in full swing</strong>, and senior Infosys folks are now leading the charge on campuses!
                  </li>
                </ul>
              </div>

              {/* Section 3: What You Can Do Next */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  What You Can Do Next
                </h2>
                
                <ul className="space-y-3 text-base sm:text-lg">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Sharpen your tech basics:</strong> Brush up on Python, Java, cloud platforms (AWS/Azure), AI fundamentals, and full-stack development.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Polish your mindset:</strong> Build good communication skills, logical problem-solving, and confidence, they matter as much as your coding chops.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Show off your work:</strong> Projects, hackathons, and certifications help your resume stand out, even before the interviews begin.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Stay campus-ready:</strong> Keep checking your college portals and Infosys updates, because those Q2 campus invites are on their way!
                  </li>
                </ul>
              </div>

              {/* Your Moment to Shine Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Your Moment to Shine
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Infosys has turned the hiring dial up, and as a graduate, this is your VIP pass. Whether you're tech-savvy, AI-curious, or growth-hungry, this is your sign to gear up, show up, and make that jump.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    The IT giant is betting on fresh talent, and with <strong>20,000 opportunities</strong> up for grabs, your moment is now.
                  </p>
                </div>
              </div>

              {/* Key Stats Highlight */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h3 className="text-lg font-bold text-orange-900 mb-3">Key Numbers to Remember</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">20,000</div>
                    <div className="text-sm text-gray-600">Fresh graduate positions</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">275,000</div>
                    <div className="text-sm text-gray-600">Employees trained in AI</div>
                  </div>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#InfosysHiring</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#FresherJobs</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CampusHiring</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#ITJobs</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AISkills</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechCareers</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default InfosysHiring;