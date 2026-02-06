import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const CloudComputingCareer = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Technology',
    title: 'Building a Career in Cloud Computing: Focus on AWS & Azure',
    author: 'AIAT Team',
    publishDate: 'September 21, 2025',
    readTime: '9 min read',
    image: 'cloud-computing-career.jpg'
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
          <img src="../blog_14.png" className="w-full h-full object-cover" alt="Blog Hero" />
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
                In a world increasingly powered by the cloud, professionals who master cloud technologies are in high demand. Whether you're a recent graduate or looking to switch fields, specializing in cloud platforms like AWS or Azure can open doors to many lucrative and meaningful roles. In this article, we'll walk you through how to build a strong cloud computing career, from fundamental skills to advanced specialization, with pointers and references to help you along the way.
              </p>

              {/* 1. Why Cloud Computing */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">1</span>
                  Why Cloud Computing?
                </h2>
                
                <ul className="space-y-3 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Rapid growth:</strong> Cloud adoption is accelerating across industries, creating soaring demand for cloud engineers, architects, and security specialists.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Transferable skills:</strong> Core cloud concepts (networking, storage, compute, security) are somewhat consistent across platforms, so once you learn one, picking up others becomes easier.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Innovation driver:</strong> Technologies like AI, serverless, data analytics, and IoT are often built using cloud services.
                  </li>
                </ul>

                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400 mt-4">
                  <p className="text-sm italic">
                    "Whether you're apprehensive about a cloud career... you may find a relatable learner journey to spark your own cloud career progression."
                  </p>
                </div>
              </div>

              {/* 2. Choose Your Platform */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-green-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">2</span>
                  Choose Your Primary Platform (AWS or Azure)
                </h2>
                
                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-orange-50 p-4 rounded-lg border-l-4 border-orange-400">
                    <h3 className="font-bold text-orange-800 mb-2">AWS</h3>
                    <ul className="space-y-1 text-sm text-orange-700">
                      <li>• Market leader with broad adoption</li>
                      <li>• Rich and mature service catalogue</li>
                      <li>• Large ecosystem of community support</li>
                      <li>• Very beginner-friendly certifications</li>
                    </ul>
                  </div>
                  
                  <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-2">Azure</h3>
                    <ul className="space-y-1 text-sm text-blue-700">
                      <li>• Tight integration with Microsoft ecosystem</li>
                      <li>• Strong in hybrid cloud and enterprise</li>
                      <li>• Generous free tiers for developers</li>
                      <li>• Compelling for enterprise environments</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm">
                    <strong>How to decide?</strong> Look at the job market in your region: Are more roles asking for AWS or Azure experience? Also consider where your interests lie (startups vs enterprise). Many learners begin with one, then expand to the other over time.
                  </p>
                </div>
              </div>

              {/* 3. Build Foundation */}
              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">3</span>
                  Build a Solid Foundation
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Before diving deep, make sure your fundamentals are strong:
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Networking:</strong> IP addressing, subnets, routing, load balancing, DNS.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Operating Systems:</strong> Linux and Windows basics, managing files, processes, security.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Virtualization / Containers:</strong> Understand VMs, containers, hypervisors, Docker, Kubernetes basics.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Programming / Scripting:</strong> Python, PowerShell, Bash, to automate tasks.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Databases & Storage:</strong> SQL, NoSQL, object storage, relational databases.
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <strong>Security & IAM:</strong> Identity, access management, encryption, security best practices.
                  </li>
                </ul>

                <div className="bg-white p-3 rounded-lg mt-4">
                  <p className="text-sm">
                    These building blocks will help you understand cloud services with clarity, rather than just memorizing.
                  </p>
                </div>
              </div>

              {/* 4. Hands-On Practice */}
              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-orange-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">4</span>
                  Hands-On Practice
                </h2>
                
                <p className="mb-4 text-base sm:text-lg font-medium">
                  Theory alone won't suffice. Real skills come from doing:
                </p>

                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-orange-800 mb-2">Use free tiers / sandbox environments:</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• AWS free tier (12 months + always-free services)</li>
                      <li>• Azure free account with credits</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-orange-800 mb-2">Build small projects:</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Deploy a web app (frontend + backend)</li>
                      <li>• Set up a static website with CDN</li>
                      <li>• Create serverless functions</li>
                      <li>• Configure monitoring, alerts, logging</li>
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <h3 className="font-bold text-orange-800 mb-2">Use labs and guided environments:</h3>
                    <ul className="space-y-1 text-sm">
                      <li>• Platforms like A Cloud Guru (course + labs)</li>
                      <li>• Cloud training sandboxes, hands-on labs from AWS / Azure</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* 5. Certification Pathways */}
              <div className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-xl border-l-4 border-teal-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-teal-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">5</span>
                  Certification Pathways & Roadmap
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Certifications help validate your knowledge and increase credibility. Below is a typical progression:
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-white p-4 rounded-lg border-l-4 border-orange-400">
                    <h3 className="font-bold text-orange-800 mb-3">AWS Certification Roadmap</h3>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Foundational:</strong> AWS Certified Cloud Practitioner</li>
                      <li><strong>Associate:</strong> Solutions Architect | Developer | SysOps</li>
                      <li><strong>Professional:</strong> Solutions Architect Pro, DevOps Engineer Pro, Security Specialty</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-4 rounded-lg border-l-4 border-blue-400">
                    <h3 className="font-bold text-blue-800 mb-3">Azure Certification Path</h3>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Fundamental:</strong> Azure Fundamentals (AZ-900)</li>
                      <li><strong>Associate:</strong> Azure Administrator, Developer, Security Engineer</li>
                      <li><strong>Expert:</strong> Azure Solutions Architect, DevOps Engineer</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg">
                  <h3 className="font-bold text-teal-800 mb-2">Tips:</h3>
                  <ul className="space-y-1 text-sm">
                    <li>• Start with a foundational exam to build confidence</li>
                    <li>• Don't rush, give yourself time for hands-on experience</li>
                    <li>• Use official study guides, exam samples, and community resources</li>
                  </ul>
                </div>
              </div>

              {/* 6. Gain Real-World Experience */}
              <div className="bg-gradient-to-r from-pink-50 to-rose-50 p-6 rounded-xl border-l-4 border-pink-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">6</span>
                  Gain Real-World Experience
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  To stand out, complement certifications with real project experience:
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Internships / co-ops
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Freelancing or micro projects
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Contribute to team projects in your current organization
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Create your own cloud-based mini apps or tools
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-pink-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Write blog posts or document your projects (portfolio)
                  </li>
                </ul>

                <div className="bg-white p-3 rounded-lg mt-4">
                  <p className="text-sm">
                    Experience helps you tie theory with real challenges: cost optimization, scaling, edge cases, failures.
                  </p>
                </div>
              </div>

              {/* 7. Specialize & Differentiate */}
              <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-6 rounded-xl border-l-4 border-indigo-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-indigo-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">7</span>
                  Specialize & Differentiate
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  Cloud is broad; specialization helps you stand out. Some directions:
                </p>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="bg-white p-3 rounded-lg text-sm">• Cloud architecture & design</div>
                  <div className="bg-white p-3 rounded-lg text-sm">• DevOps / Infrastructure as Code</div>
                  <div className="bg-white p-3 rounded-lg text-sm">• Cloud security / compliance</div>
                  <div className="bg-white p-3 rounded-lg text-sm">• Data engineering / analytics / ML</div>
                  <div className="bg-white p-3 rounded-lg text-sm">• Serverless / event-driven architectures</div>
                  <div className="bg-white p-3 rounded-lg text-sm">• Multi-cloud / cloud migrations</div>
                </div>

                <div className="bg-white p-3 rounded-lg mt-4">
                  <p className="text-sm">
                    Stay updated with emerging areas too: edge computing, AI in cloud, FinOps, etc.
                  </p>
                </div>
              </div>

              {/* 8. Continuous Learning */}
              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-6 rounded-xl border-l-4 border-yellow-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-yellow-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">8</span>
                  Continuous Learning & Networking
                </h2>
                
                <p className="mb-4 text-base sm:text-lg">
                  The cloud landscape evolves fast. Success depends on staying current.
                </p>

                <ul className="space-y-2 text-base">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Follow blogs, newsletters, cloud provider updates
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Join communities, meetups, forums (Reddit, Discord)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Attend webinars, workshops, conferences
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Share knowledge: blogging, presentations, open source
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-yellow-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    Learn from real-world case studies and post-mortems
                  </li>
                </ul>
              </div>

              {/* 9. Challenges & Solutions */}
              <div className="bg-gradient-to-r from-red-50 to-rose-50 p-6 rounded-xl border-l-4 border-red-600">
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-4 flex items-center">
                  <span className="bg-red-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3">9</span>
                  Challenges & How to Overcome Them
                </h2>
                
                <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Challenge</th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-900">Solution / Tip</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Feeling overwhelmed by breadth of services</td>
                        <td className="px-4 py-3 text-gray-700">Focus first on core services (compute, networking, storage) then expand</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Passing exams but lacking hands-on depth</td>
                        <td className="px-4 py-3 text-gray-700">Emphasize labs, side projects, mini deployments</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Staying motivated over long learning path</td>
                        <td className="px-4 py-3 text-gray-700">Break tasks into small jobs, celebrate small successes</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-medium text-gray-900">Market competition</td>
                        <td className="px-4 py-3 text-gray-700">Build a portfolio, contribute to open source, seek internships</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Summary Section */}
              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Summary & Call to Action
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Building a career in cloud computing, especially focusing on AWS or Azure, is not just about exams. It's a journey of learning, doing, and evolving.
                </p>

                <div className="bg-white/10 p-4 rounded-lg">
                  <p className="text-base">
                    Start with a strong foundation, supplement your knowledge with hands-on projects, get certified, accumulate experience, and specialize in a niche that excites you.
                  </p>
                </div>
              </div>

              {/* Hashtags */}
              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CloudComputing</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AWS</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#Azure</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#CloudCareer</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#DevOps</span>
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

export default CloudComputingCareer;