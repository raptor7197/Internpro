import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const IndiaAIStartupSurge = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Technology',
    title: 'India\'s AI Startup Surge – Opportunities for Students',
    author: 'AIAT Team',
    publishDate: 'September 29, 2025',
    readTime: '7 min read',
    image: '../blog_10.png'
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
          <img src="../blog_10.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                India is doing more than just talking about artificial intelligence. A surge of startups, investment, and governmental support shows this is becoming one of the most exciting times to be a student interested in AI. If you are studying tech, computer science, or related fields, now is the moment to pay attention.
              </p>

              {/* What the Surge Looks Like */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What the Surge Looks Like (The Facts)
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    India's AI / generative AI startup count is growing fast. One report says there were <strong>890+ GenAI startups</strong> in the first half of 2025.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    In 2024, AI startups in India raised about <strong>USD 780.5 million</strong>, up ~39.9% from the previous year.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    The AI market in India is expected to more than triple by 2027, reaching around <strong>USD 17 billion</strong>, growing at an annual rate of 25-35% between 2024-2027.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    India already has a large talent base: over <strong>420,000 people</strong> working in AI roles and high skills penetration.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Productivity gains: Generative AI is estimated to boost the productivity of India's ~$254 billion IT industry by <strong>43-45%</strong> over the next few years.
                  </li>
                </ul>
              </div>

              {/* Why This Matters for Students */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Why This Matters for Students (Your Window of Opportunity)
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Because of these trends, as a student you have several advantages and areas to aim for:
                </p>

                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <h3 className="font-bold text-green-800 mb-2">More funding, more chances</h3>
                    <p className="text-sm text-green-700">With large funding rounds happening, there are more internships, more R&D roles, and more startup-roles for students and early-career engineers.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-emerald-400">
                    <h3 className="font-bold text-emerald-800 mb-2">Demand for specialized skills</h3>
                    <p className="text-sm text-emerald-700">Startups are not just building generic apps; they want domain knowledge (e.g. healthcare, agriculture, local languages), data engineering, model training & fine-tuning, deployment, etc. If you build these skills, you stand out.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-teal-400">
                    <h3 className="font-bold text-teal-800 mb-2">Language / local content is a big opening</h3>
                    <p className="text-sm text-teal-700">India's linguistic diversity is huge, and many AI models still struggle with regional languages or code-mixing. Projects like Krutrim LLM are building multilingual foundation models tailored for India. Also, startups like Sarvam AI are working on vernacular foundation models, voice bots, etc.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-cyan-400">
                    <h3 className="font-bold text-cyan-800 mb-2">Government & policy tailwinds</h3>
                    <p className="text-sm text-cyan-700">Initiatives like the IndiaAI Mission, increasing compute capacity, more incubators, and grants are making it easier to access infrastructure, mentorship, and startup support.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Easier to build small and scale</h3>
                    <p className="text-sm text-blue-700">Because costs (for talent, operations, etc.) are still relatively lower compared to many global markets, students who start early can pilot, test, and iterate without needing huge budgets. And the growth potential is real.</p>
                  </div>
                </div>
              </div>

              {/* Challenges to Be Aware Of */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Challenges to Be Aware Of
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  No startup boom is without its pitfalls. As you think "AI startup future," also consider:
                </p>

                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Data challenges</strong> especially for Indian languages: availability, quality, biases. Training good models needs clean, representative data.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Compute & resources:</strong> GPU/TPU access, cloud credit, high-performance hardware are expensive. Not all students or small startups will get easy access.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Competition & hype:</strong> Many ideas will sound similar. Execution matters. If many jump into the same narrow domain, differentiation will be tough.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Regulatory, ethical, privacy concerns:</strong> AI models must handle data ethically, respect privacy, understand fairness. These are areas where risks exist and can slow you down.
                  </li>
                </ul>
              </div>

              {/* What Students Should Do */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Students Should Do (Action Plan)
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Here are some tactical steps students can take to make the most of this surge:
                </p>

                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Build strong foundations:</strong> Learn machine learning, deep learning, programming, statistics. Also get comfortable with deployment, ops, data pipelines, etc.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Work on projects in local / vernacular settings:</strong> Do a project that serves Indian languages or local problems, this could give you both novelty and impact.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Contribute to open source & research:</strong> Helps in understanding state-of-art, getting noticed, and improving skills. Projects like Krutrim LLM show what's possible.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Internships / startup experience:</strong> Even small roles in startups or labs give exposure to real workflows, ambiguity, and scaling issues.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Keep an eye on newer roles emerging:</strong> Roles like prompt engineering, AI operations, ethical AI, data annotation / curation are growing. Be ready to pivot.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Network & mentorship:</strong> Use incubators, university labs, startup hackathons, AI clubs. Mentors can help avoid early mistakes.
                  </li>
                </ul>
              </div>

              {/* Key Stats Highlight */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600 mt-8">
                <h3 className="text-lg font-bold text-teal-900 mb-3">Key Numbers to Remember</h3>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">890+</div>
                    <div className="text-sm text-gray-600">GenAI startups (H1 2025)</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">$780.5M</div>
                    <div className="text-sm text-gray-600">Funding raised in 2024</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg">
                    <div className="text-2xl font-bold text-teal-600">$17B</div>
                    <div className="text-sm text-gray-600">Expected market by 2027</div>
                  </div>
                </div>
              </div>

              {/* Conclusion Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Conclusion
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  India's AI startup surge isn't just a headline, it's a growing ecosystem, with real money, real opportunities, and real challenges. For students, it's a rare moment: enough momentum that entering now gives you both learning and impact potential.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    If you focus on building strong, meaningful skills and choose problems that matter locally, you can ride this wave well.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIStartups</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#IndiaAI</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#GenAI</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechCareers</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#StudentOpportunities</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIIndia</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default IndiaAIStartupSurge;