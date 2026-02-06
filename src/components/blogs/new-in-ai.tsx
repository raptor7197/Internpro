import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';

const ChatGPTStudentUpdates = () => {
  const [showShareMenu, setShowShareMenu] = useState(false);

  const blogPost = {
    category: 'Technology',
    title: 'ChatGPT / OpenAI\'s New Release – Student Take-aways',
    author: 'AIAT Team',
    publishDate: 'October 24, 2025',
    readTime: '8 min read',
    image: 'chatgpt-student-updates.jpg'
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
  };

  return (
    <div className="bg-white">
      <Navbar />
      
      <div className="relative h-64 sm:h-80 md:h-96 w-full overflow-hidden">
        <div className="absolute inset-0 bg-zinc-700">
          <img src="../blog_20.jpeg" className="w-full h-full object-cover" alt="Blog Hero" />
        </div>
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
          <div className="text-center text-white px-4 max-w-4xl">
            <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full mb-4">
              {blogPost.category}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              {blogPost.title}
            </h1>
            <p className="text-base sm:text-lg mt-2 text-gray-200">From the AIAT Digital Hub Perspective</p>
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
                In November 2022, ChatGPT burst onto the scene and rapidly became one of the most-used AI tools for writing, studying, coding and problem-solving.
              </p>

              <p className="text-base sm:text-lg leading-relaxed">
                Today, the team at OpenAI has rolled out major updates in October 2025 — and as a student, you stand to gain in multiple meaningful ways. Here's a breakdown of what's new, why it matters, and how you can make the most of it in your studies and academic life.
              </p>

              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-600">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-6">
                  What's New?
                </h2>
                
                <div className="space-y-6">
                  <div className="bg-white p-5 rounded-lg border-l-4 border-blue-400">
                    <h3 className="text-lg font-bold text-blue-900 mb-3">Automatic "Memory" Management</h3>
                    <p className="text-base mb-3">
                      ChatGPT now automatically manages your "saved memories" — it keeps more relevant details in focus, moves less-important ones to the background, allows you to search, sort by newest/oldest, and even restore prior versions.
                    </p>
                    <p className="text-sm text-zinc-600">
                      For example: it will detect which pieces of your chats recur often or are recent, and prioritise those in its "top of mind" memory.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-indigo-400">
                    <h3 className="text-lg font-bold text-indigo-900 mb-3">Expanded Subscription Tier – "ChatGPT Go"</h3>
                    <p className="text-base mb-3">
                      A lower-cost plan called ChatGPT Go has been expanded into many more countries (71 new countries, bringing total to 89) and includes more messages, larger file uploads, expanded image-generation, longer memory, advanced data analysis.
                    </p>
                    <p className="text-sm text-zinc-600">
                      This means students in more places (including potentially in India / Asia) may get improved access at affordable pricing.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-3">New Connectors & Workplace Integrations</h3>
                    <p className="text-base mb-3">
                      For business/work-grade use, ChatGPT Business now includes the ChatGPT app for Slack, connectors for Notion, Linear, Intercom, etc.
                    </p>
                    <p className="text-sm text-zinc-600">
                      While this is more work-oriented, students working in group projects or internships can leverage these for collaboration.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-green-400">
                    <h3 className="text-lg font-bold text-green-900 mb-3">Model Improvements & Safety Enhancements</h3>
                    <p className="text-base mb-3">
                      The underlying models (for example GPT‑5, reasoning models, and the Model Spec) have been updated for better reasoning, safety and memory handling.
                    </p>
                    <p className="text-sm text-zinc-600">
                      This means more accurate answers, better handling of long context, and more reliable support when you're doing complex work.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-xl border-l-4 border-green-600">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-6">
                  Why It Matters for Students
                </h2>
                
                <p className="text-base mb-4">
                  With these updates in mind, here's how you as a student can benefit:
                </p>

                <div className="space-y-4">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-green-800">Better Personalisation:</strong> The improved memory system means ChatGPT can remember facets of your study habits, preferences, previous chats, etc. So over time you'll get responses that align better with you. For example: favourite subject, project status, upcoming exam topics.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-green-800">More Accessible Premium Tier:</strong> With ChatGPT Go and geographic expansion, students in more regions can get advanced features without the highest cost.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-green-800">Enhanced Collaboration:</strong> If you are doing group work, internships, or research projects, the connectors (Slack, Notion, etc) mean you can integrate ChatGPT into your workflow — summarising threads, generating ideas, converting notes into actionable tasks.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-green-800">Stronger Support for Complex Work:</strong> When writing a long essay, doing a research paper, deriving code, or working through a complicated concept, the model upgrades mean you'll get more reliable help — less repetition, fewer "I don't know" responses, better continuity.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-green-800">Portfolio & Project-Ready Tools:</strong> With increased file upload sizes, image generation, memory and collaboration features, you can build better portfolios (for internships, final projects) using ChatGPT as a partner.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-violet-50 p-6 rounded-xl border-l-4 border-purple-600">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-6">
                  Practical Tips for Students
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Start a "Study Memory"</h3>
                    <p className="text-base">
                      Make a dedicated chat where you tell ChatGPT your syllabus, courses, deadlines, favourite learning style. Let it store key facts. Then when you open ChatGPT later you can ask it things like "What should my next study focus be this week?" and it can refer to past chats.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Use ChatGPT in Group Projects</h3>
                    <p className="text-base">
                      If your team uses Slack or Notion, you can use the ChatGPT connector to bring discussions or notes in, and ask it to summarise, highlight action items, draft email/message to the team.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Build a Capstone/Internship Portfolio</h3>
                    <p className="text-base">
                      Upload your project files (slides, code, diagrams) into ChatGPT, ask it to help you refine, simplify, or polish them. Use the image generation to make a nicer cover slide or project thumbnail.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Leveraging the Memory Sorting</h3>
                    <p className="text-base">
                      Periodically go into your memory settings and prune or prioritise memories: mark which topics are most relevant, remove outdated ones. This will keep your interactions sharper.
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Be Critical & Safe</h3>
                    <p className="text-base">
                      Despite improvements, these models still make mistakes. Always verify facts, especially for academic use. And if you're uploading files with sensitive data, ensure you're comfortable with the privacy implications (even though improvements are being made).
                    </p>
                  </div>

                  <div className="bg-white p-5 rounded-lg border-l-4 border-purple-400">
                    <h3 className="text-lg font-bold text-purple-900 mb-2">Make Use of Region-specific Pricing</h3>
                    <p className="text-base">
                      Check if "Go" or other tiers are available in your country (India/Asia); evaluate the cost vs free tier benefits (longer memory, larger uploads, advanced data analysis) and decide if upgrading makes sense for your study goals.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-amber-50 p-6 rounded-xl border-l-4 border-orange-600">
                <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mb-6">
                  Things to Watch / Limitations
                </h2>
                
                <div className="space-y-3">
                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Memory isn't perfect:</strong> Even though the memory system is improved, ChatGPT will still sometimes mis-prioritise or remove things. Always keep your own backups of important info.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Cost vs Benefit:</strong> Upgrading to premium or certain tiers might make sense if you heavily rely on the tool, otherwise free tier + discipline may still suffice.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Integration Access:</strong> Some connectors & features (Slack app, Notion/Linear sync) may only be available under certain plans (Business, Team, Enterprise) or regions. Students may need to check eligibility.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Safety / Accuracy:</strong> While model safety has improved (e.g., better at handling distress, reasoning) there is no guarantee of perfect accuracy. For academic tasks especially, always cross-check.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Privacy Considerations:</strong> Uploading files, syncing data, using connectors could have privacy implications; as a student you should be aware of what you're sharing.
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-lg">
                    <p className="text-base">
                      <strong className="text-orange-800">Feature Roll-out:</strong> Some features may be rolling out gradually (by region or plan). You may not see everything immediately.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-zinc-900 to-gray-800 text-white p-8 rounded-xl mt-12">
                <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                  Final Word
                </h2>
                
                <p className="text-lg leading-relaxed mb-4">
                  Ultimately, for a student, ChatGPT's new release is less about just new bells and whistles, and more about making the tool truly fit-for-your-academic-journey.
                </p>

                <p className="text-base leading-relaxed mb-4">
                  It's about making ChatGPT feel more like a personalised study companion, a group project teammate, a portfolio assistant — rather than just a generic answer-bot.
                </p>

                <div className="bg-blue-600/20 p-4 rounded-lg">
                  <p className="text-base font-medium">
                    If you use it smartly — feed it your needs, integrate it into your workflow, and stay ethically critical — the 2025 updates make ChatGPT more powerful and relevant than ever for students.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-200">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#ChatGPT</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#OpenAI</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#StudentLife</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#AIforEducation</span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">#StudyTips</span>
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

export default ChatGPTStudentUpdates;