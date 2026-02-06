import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin, Copy } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const Cybersecurity2025Roadmap = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Career',
    title: 'Cybersecurity in 2025: Career Roadmap',
    author: 'AIAT Team',
    publishDate: 'October 26, 2025',
    readTime: '12 min read',
    image: '/Blog_21.jpeg'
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
          <img src="/Blog_21.jpeg" className="w-full h-full object-cover opacity-35" alt="Blog Hero" />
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Blog Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-600 mb-8">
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
            <div className="flex items-center ml-auto">
              <button
                onClick={() => setShowShareMenu(!showShareMenu)}
                className="flex items-center text-zinc-600 hover:text-zinc-900 transition-colors"
              >
                <Share2 size={16} className="mr-2" />
                Share
              </button>
              {showShareMenu && (
                <div className="absolute right-0 mt-8 w-48 bg-white rounded-md shadow-lg border border-zinc-200 z-10">
                  <div className="py-2">
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center w-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                    >
                      <Copy size={16} className="mr-3" />
                      Copy Link
                    </button>
                    <a
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center w-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                    >
                      <Facebook size={16} className="mr-3" />
                      Share on Facebook
                    </a>
                    <a
                      href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center w-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                    >
                      <Twitter size={16} className="mr-3" />
                      Share on Twitter
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center w-full px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100"
                    >
                      <Linkedin size={16} className="mr-3" />
                      Share on LinkedIn
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Blog Content */}
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-zinc-700 leading-relaxed mb-8">
              In a world driven by AI, automation, and cloud computing, cybersecurity has never been more critical. 
              By 2025, global cybercrime costs are expected to hit $10.5 trillion annually (Cybersecurity Ventures, 2024), 
              creating an urgent demand for skilled cybersecurity professionals across every industry.
            </p>

            <p className="text-lg text-zinc-700 leading-relaxed mb-8">
              So if you're wondering how to start or grow a cybersecurity career in 2025, this roadmap will guide you — 
              step by step — from fundamentals to advanced specializations.
            </p>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Why Cybersecurity Matters More Than Ever</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Every company, government, and institution is now digital — which also means every one of them is vulnerable. 
              From AI-powered phishing to ransomware attacks, threats are becoming more sophisticated.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Top 3 reasons cybersecurity is booming in 2025:</h3>
            
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">1.</span>
                  <div>
                    <strong>AI & Automation Risks</strong> – Attackers are using AI to automate cyberattacks faster than ever before.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">2.</span>
                  <div>
                    <strong>Cloud Dependency</strong> – As data shifts to the cloud, security roles around cloud architecture are skyrocketing.
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="font-bold text-blue-600 mr-3">3.</span>
                  <div>
                    <strong>Regulatory Expansion</strong> – Governments worldwide are introducing strict data protection and compliance laws (like GDPR, India's DPDP Act, etc.), driving demand for experts who can ensure compliance.
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                💡 <strong>According to ISC², the global cybersecurity workforce gap reached 4 million professionals in 2024 — and continues to grow.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 1: Build a Strong Foundation</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Before you can become a cybersecurity expert, you need to master the basics of IT and networking.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Key topics to start with:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li>Operating Systems (Windows, Linux basics)</li>
              <li>Networking Fundamentals (TCP/IP, DNS, Firewalls)</li>
              <li>System Administration</li>
              <li>Scripting languages (Python, Bash, PowerShell)</li>
            </ul>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Recommended Certifications:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li>CompTIA IT Fundamentals+</li>
              <li>Cisco CCNA (Networking Essentials)</li>
            </ul>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                🎓 <strong>If you're a student, start by exploring "Introduction to Cybersecurity" or "Networking Essentials" courses offered by Cisco, Coursera, or AIAT Digital Hub.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 2: Learn Core Cybersecurity Skills</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Once you're comfortable with networking and systems, dive into security concepts that form the backbone of every cybersecurity job.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Core areas to learn:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li>Network Security</li>
              <li>Threat Analysis & Risk Management</li>
              <li>Ethical Hacking Basics</li>
              <li>Vulnerability Assessment</li>
              <li>Incident Response</li>
              <li>Cryptography & Secure Protocols</li>
            </ul>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Certifications to consider:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li><strong>CompTIA Security+</strong> – Industry-recognized entry-level certification</li>
              <li><strong>Certified Ethical Hacker (CEH)</strong> – Great for learning penetration testing</li>
              <li><strong>(ISC)² SSCP</strong> – Ideal for beginners seeking a structured learning path</li>
            </ul>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 3: Choose Your Career Path (Specializations)</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Cybersecurity is a vast field. By 2025, the most in-demand specializations include:
            </p>

            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white border border-zinc-200 rounded-lg">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Domain</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Role Example</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">What You'll Do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Network Security</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Network Security Engineer</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Protect infrastructure from unauthorized access</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Application Security</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">AppSec Specialist</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Secure software and APIs during development</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Cloud Security</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Cloud Security Architect</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Design secure cloud systems (AWS, Azure, GCP)</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Ethical Hacking / Pen Testing</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Red Team Analyst</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Simulate attacks to find vulnerabilities</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Cyber Forensics</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Forensic Investigator</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Trace and analyze digital evidence</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Governance, Risk, and Compliance (GRC)</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Security Analyst</td>
                    <td className="px-6 py-4 text-sm text-zinc-500">Ensure organizations meet data protection laws</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                🌐 <strong>Tip: Cloud Security and AI Risk Management are the fastest-growing cybersecurity fields of 2025.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 4: Get Hands-On Experience</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Employers don't just look for certificates — they want proof of practical ability.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Ways to gain real-world exposure:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li><strong>Internships & Bootcamps:</strong> Join project-based programs like InternPro or AIAT Digital Hub's Cybersecurity Bootcamp, which simulate real corporate security environments.</li>
              <li><strong>Labs & Simulators:</strong> Use online labs like TryHackMe, Hack The Box, or Cybrary.</li>
              <li><strong>Open Source Contributions:</strong> Participate in security audits or bug bounty programs (Google, HackerOne, Bugcrowd).</li>
            </ul>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                🧠 <strong>Pro Tip: Build a portfolio of your vulnerability reports, security scripts, or mini research papers — it sets you apart in job interviews.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 5: Build Your Professional Profile</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Cybersecurity careers grow through continuous learning and visibility.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">How to stand out:</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li>Create a LinkedIn profile highlighting your certifications and projects.</li>
              <li>Follow cybersecurity news and threat intelligence blogs.</li>
              <li>Contribute to GitHub or Medium with cybersecurity write-ups.</li>
              <li>Attend conferences like DEF CON, Black Hat, or Nullcon (India).</li>
            </ul>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                💬 <strong>Networking with industry experts is just as important as technical knowledge.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Step 6: Aim for Advanced Certifications</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              As you gain 2–5 years of experience, upgrade to advanced credentials that position you for leadership or consulting roles.
            </p>

            <h3 className="text-2xl font-bold text-zinc-900 mb-4 mt-8">Advanced Certifications (2025 Must-Haves):</h3>
            
            <ul className="list-disc list-inside space-y-2 text-lg text-zinc-700 mb-6">
              <li><strong>CISSP</strong> (Certified Information Systems Security Professional)</li>
              <li><strong>CISM</strong> (Certified Information Security Manager)</li>
              <li><strong>AWS/Azure Certified Security Specialist</strong></li>
              <li><strong>Certified Cloud Security Professional (CCSP)</strong></li>
            </ul>

            <p className="text-lg text-zinc-700 leading-relaxed mb-8">
              These certifications validate deep expertise and open doors to high-paying roles like Security Architect, SOC Manager, or CISO.
            </p>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Cybersecurity Career Outlook in 2025</h2>
            
            <div className="overflow-x-auto mb-8">
              <table className="min-w-full bg-white border border-zinc-200 rounded-lg">
                <thead className="bg-zinc-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Metric</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Value / Trend (2025)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Global Cybersecurity Market</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">$276 Billion (Statista, 2025)</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Average Entry-Level Salary (India)</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">₹6–8 LPA</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Average Global Salary (Mid-Level)</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">$100,000+ (Cyberseek, 2025)</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-zinc-900">Fastest Growing Roles</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-zinc-500">Cloud Security, AI Threat Analyst, Penetration Tester</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <p className="text-lg text-zinc-700">
                🔥 <strong>Cybersecurity is not just a job — it's a long-term, high-growth career with global mobility and strong demand.</strong>
              </p>
            </div>

            <h2 className="text-3xl font-bold text-zinc-900 mb-6 mt-12">Final Thoughts</h2>
            
            <p className="text-lg text-zinc-700 leading-relaxed mb-6">
              Cybersecurity in 2025 isn't just about stopping hackers — it's about protecting trust in a digital world. 
              Whether you're a student, a tech enthusiast, or a career switcher, the roadmap is clear:
            </p>

            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-8 mb-8">
              <p className="text-xl text-zinc-700 text-center">
                👉 <strong>Start learning today, practice every day, and evolve with the technology.</strong>
              </p>
              <p className="text-lg text-zinc-600 text-center mt-4">
                Your cybersecurity journey starts now.
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cybersecurity2025Roadmap;
