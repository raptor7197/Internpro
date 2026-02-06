import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const H1BVisaFeeHike = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Immigration',
    title: 'The $100,000 Surprise: What the H-1B Visa Fee Hike Means for Indian Students and U.S. Tech',
    author: 'AIAT Team',
    publishDate: 'September 23, 2025',
    readTime: '8 min read',
    image: 'blog_8.png'
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="bg-white">
      <Navbar />
      
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-zinc-700">
          <img src="./blog_8.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                So you were planning to study computer science, do a master's in data science, land a job at a Silicon Valley firm, ride the H-1B to the U.S., settle in, maybe get a green card one day. Well... buckle up. The recent move to hike the fee for new H-1B visa applications to <strong>US$100,000</strong> has just made that "American Dream" roadmap a lot messier.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                Here's how this shocker plays out for Indian students, for U.S. tech firms, and for the entire IT ecosystem. (Yes, there are trade-offs. Yes, some surprises. No, it's not all doom and gloom.)
              </p>

              {/* What Changed Section */}
              <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl border-l-4 border-red-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  What Changed?
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    The fee hike is for new H-1B applications, effective as of September 21, 2025.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    If you already hold an H-1B (or renewals), the old rules apply. This is not for you unless you leave and try to come back under a "new petition."
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Before this, fees were in the few thousands of dollars; now the new fee dwarfs that for new petitions.
                  </li>
                </ul>
              </div>

              {/* Impact on Indian Students */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Impact on Indian Students: The "Ouch" Zones
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Trend</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">What It Means</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Cost barrier increases</td>
                        <td className="px-4 py-3 text-gray-700">Students taking loans or from middle-income families will now have to factor in a huge upfront cost if they expect sponsorship. Might make some think twice about applying to certain US companies.</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Employer hesitancy</td>
                        <td className="px-4 py-3 text-gray-700">Employers may become far more picky about who to sponsor. Entry-level roles or uncertain hires might get passed over, because who wants to pay $100K for somebody unproven?</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Revised career planning</td>
                        <td className="px-4 py-3 text-gray-700">Some might pivot: stay in India; work for off-shore or near-shore branches; or try alternate visas (if possible).</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Increased competition</td>
                        <td className="px-4 py-3 text-gray-700">Only the "cream of the crop" roles may get H-1Bs. Students may feel more pressure: better grades, more projects, maybe go to U.S. universities for "master's-with-OPT/STEM OPT" to boost their odds.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Impact on U.S. IT Industry */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Impact on U.S. IT Industry: The Ripples
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Yes, the U.S. firms are going to feel this. Not just about fairness, but about cost, operations, talent. Some of the likely effects:
                </p>

                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Selective hiring & role changes</h3>
                    <p className="text-sm text-blue-700">Many H-1B filings will be reserved for critical roles. Casual or lower risk roles might go to locals. The sponsorship cost will force companies to re-evaluate whether remote/outsourced or local hiring makes more sense.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-purple-400">
                    <h3 className="font-bold text-purple-800 mb-2">Cost margins get squeezed</h3>
                    <p className="text-sm text-purple-700">For Indian IT companies or firms that had large numbers of H-1B visa holders, this adds a big fixed cost. Profit margins on U.S. contracts may take a hit. Deals might be repriced or structured differently to accommodate the new costs.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-green-400">
                    <h3 className="font-bold text-green-800 mb-2">Shift in location strategy</h3>
                    <p className="text-sm text-green-700">To avoid heavy costs, companies may move more work offshore (India, Latin America, etc.) or use near-shore models. They may also increase hiring of U.S. citizens or green card holders.</p>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                    <h3 className="font-bold text-orange-800 mb-2">Project timeline and scale issues</h3>
                    <p className="text-sm text-orange-700">Because of higher fixed costs and delays (legal, administrative, etc.), scaling up on-site/U.S.-based teams could slow. Some projects may be rescoped. Some clients may resist paying more.</p>
                  </div>
                </div>
              </div>

              {/* Long-Term Consequences */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Long-Term Consequences (Yes, we've thought this through)
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Talent shortage or reshaping:</strong> The U.S. has long depended on foreign STEM talent via H-1B (especially from India). Limiting access via cost will mean either the U.S. needs to build more domestic talent (faster) or adjust expectations.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Innovation and competitiveness risk:</strong> If key roles go unfilled or get filled at lower quality (due to budget constraints), there could be knock-on effects on R&D, product delivery speed, and global competitiveness.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Diversity & brain drain effects:</strong> Fewer international students may come, or fewer may stay. That reduces diversity of thought, lowers cross-pollination of ideas.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Shift in migration of ambition:</strong> Indian students may start looking at Canada, Australia, or other countries with more favorable visas. U.S. attractiveness could decline (slightly) for certain talent segments.
                  </li>
                </ul>
              </div>

              {/* Possible Mitigations */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Possible Mitigations & Silver Linings
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium">
                  Yes, there are some ways forward. Because otherwise, what's the point of being hopeful?
                </p>

                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Indian IT companies are already reducing H-1B dependency, hiring more locally in the U.S., using offshore delivery models.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Students can plan alternative paths: OPT/STEM OPT, master's from U.S. schools (though expensive), internships, or working in places that allow remote work for U.S. firms.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    U.S. firms might lobby for exemptions or carve-outs for certain roles (e.g. very high skilled, critical infrastructure, R&D) to reduce the "fee burden" for essential hires.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    For some students, considering global tech hubs outside the U.S. may make sense as well.
                  </li>
                </ul>
              </div>

              {/* Facts to Keep in Mind */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-xl border-l-4 border-yellow-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Facts to Keep in Mind (So You Don't Panic)
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    This $100,000 fee is one-time, for new applications only. Not for renewals.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    India accounts for ~71% of approved beneficiaries for H-1B last year. So the impact is disproportionately large for Indian students and IT professionals.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    The Indian IT sector revenues are heavily U.S.-dependent: about 55-60% (some reports say ~57%) of revenues come from U.S. business.
                  </li>
                </ul>
              </div>

              {/* Bottom Line */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4">
                  Bottom Line (Because LinkedIn Likes Those)
                </h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-bold text-teal-800 mb-3">If you're an Indian student eyeing the U.S.:</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Factor in this cost. It may change your ROI calculation dramatically.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Be extra strategic about what you study, where you apply, which companies are likely to sponsor.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Keep options open: remote, nearshore, companies in other countries, or even staying in India with global clients.
                      </li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-teal-800 mb-3">If you're working in U.S. IT / hiring:</h3>
                    <ul className="space-y-2 text-sm">
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Re-assess your staffing model: is it still cost-effective to sponsor via H-1B, or should you invest more in local hiring / remote / offshore?
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Prepare for renegotiations, client pushback, contract repricing.
                      </li>
                      <li className="flex items-start">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                        Watch policy turns; legal challenges may slow or modify how this works in practice.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Final Thought Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Final Thought
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Some decisions (especially in policy) are made for political reasons, and they sometimes forget there are real people with student debt, visa dreams, and code to ship. The new H-1B fee is one of those decisions with serious ripple effects. Indian students, the U.S. tech ecosystem, companies big and small, everyone's going to have to adapt.
                </p>

                <p className="text-base leading-relaxed mb-4">
                  Whether that leads to better talent development (domestic + foreign), more equitable tech teams, or simply a lot of frustrated grads waiting longer for their break... Well, that is yet to be seen.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    But hey, at least now the "cost of chasing the American Dream" has a number you can't ignore. <strong>$100,000 isn't pocket change, even for dreams.</strong>
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#H1BVisa</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#IndianStudents</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#USImmigration</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#TechIndustry</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CareerPlanning</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#PolicyImpact</span>
              </div>

            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default H1BVisaFeeHike;