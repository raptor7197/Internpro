
// // // ----------------------
// // // Mentors-
// // // -------
// // // Murli Nair, Academic Director, AIAT, 15 yrs exp in Tech & IT.
// // // _---------
// // // Karun Muppasani, Project Manager, Startup Curator, 9+ years exp in SaaS & Tech.
// // // -----

// // // Revanth Guthala, Data Scientist, Samsung. 7+ Yrs exp.
// // // -----
// // // Hemanth G, Data Analyst, 5+ yrs exp in Global MNC's.
// // // --------
// // // Shiva Raju, Business Generalist, 4 years exp in IT & Saas.
// // // ------
// // // Nikanksha Jain, Data Scientist, 7+ years in Global MNC's.

// // // -----------------------------
// // // 1. Aakanksha Verma – Bengaluru, India
// // //
// // // "InternPro by AIAT was the game-changer I needed. I went from scattered self-learning to a structured 12-week program with real project experience and weekly mentor feedback. Demo Days helped me gain confidence, and my GitHub finally looks like something I can show to recruiters. I even got shortlisted for two interviews within a month of completion!"

// // // 2. Ethan Nguyen – Melbourne, Australia
// // // Program: Career Counselling Track
// // // "I was overwhelmed trying to pivot from retail to a tech career. AIAT's counselling session helped me map my transferable skills, plan a learning path, and prepare a solid portfolio. The guidance felt very personalized — not cookie-cutter. I now have a roadmap that makes sense for the Australian job market, and I’ve already started applying to roles with more clarity and confidence."

// // // 3. Riya Thomas – Kochi, India
// // // Program: Industry Advantage Track (IPAT) – Data Analytics
// // // "The IPAT program gave me access to simulated job tasks, industry tools like Power BI, and the kind of career prep I never got in college. Each mock interview gave me a Job Readiness Score (JRS), which helped me work on specific areas. The one-on-one feedback was practical, and I feel 10x more prepared for data analyst roles now."

// // // 4. Liam Carter – Sydney, Australia
// // // Program: InternPro + Career Mentorship Add-on
// // // "I joined InternPro hoping to build a portfolio, but I walked out with much more — hands-on projects, code reviews, and structured milestones each week. The mentorship add-on gave me industry insights specific to the Australian hiring market. I’ve since started a contract role and already feel ahead of peers who are still job-hunting the traditional way."

// import { useState } from "react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   ArrowRight,
//   XCircle,
//   CheckCircle2,
//   Briefcase,
//   FileUser,
//   BrainCircuit,
//   Code,
//   Megaphone,
//   Users,
//   Presentation,
//   UserCog,
//   BookOpen,
//   Bot,
//   Palette,
//   Linkedin,
//   Clock,
//   Search,
//   Cloud,
//   Sparkles,
//   MessageCircle,
//   TrendingUp,
//   GitBranch,
//   Rocket,
// } from "lucide-react";

// const skills = [
//   { name: "Python & ML", icon: Code, category: "Technical" },
//   { name: "Prompt Engineering", icon: Bot, category: "Technical" },
//   { name: "GitHub Projects", icon: GitBranch, category: "Technical" },
//   { name: "Data Science", icon: TrendingUp, category: "Technical" },
//   { name: "AI Tools Mastery", icon: BrainCircuit, category: "Technical" },
//   { name: "No-Code Tools", icon: Sparkles, category: "Technical" },
//   { name: "Cloud Basics", icon: Cloud, category: "Technical" },
//   { name: "ChatGPT Hacks", icon: Sparkles, category: "Technical" },
//   { name: "Canva Designing", icon: Palette, category: "Technical" },
//   { name: "Notion Mastery", icon: BookOpen, category: "Technical" },

//   { name: "Communication", icon: MessageCircle, category: "Professional" },
//   { name: "Career Confidence", icon: Rocket, category: "Professional" },
//   { name: "Public Speaking", icon: Megaphone, category: "Professional" },
//   { name: "Team Collaboration", icon: Users, category: "Professional" },
//   { name: "Portfolio Building", icon: Briefcase, category: "Professional" },
//   { name: "Personal Branding", icon: UserCog, category: "Professional" },
//   { name: "Project Management", icon: Presentation, category: "Professional" },
//   { name: "Time Management", icon: Clock, category: "Professional" },
//   { name: "Storytelling", icon: BookOpen, category: "Professional" },
//   { name: "Resume Building", icon: FileUser, category: "Professional" },
//   { name: "LinkedIn Optimization", icon: Linkedin, category: "Professional" },
//   { name: "Interview Readiness", icon: CheckCircle2, category: "Professional" },
//   { name: "Freelancing", icon: Briefcase, category: "Professional" },
//   { name: "Research Skills", icon: Search, category: "Professional" },
// ];

// const skillTabs = [
//   { label: "Technical", value: "Technical" },
//   { label: "Professional", value: "Professional" },
//   { label: "All", value: "All" },
// ];

// const TransformationSection = () => {
//   const [activeTab, setActiveTab] = useState("Technical");

//   // Data for the Before/After comparison cards
//   const beforeAfter = [
//     {
//       before: {
//         icon: XCircle,
//         title: "Confused About Career Path",
//         description: "Uncertain about which tech direction to pursue",
//       },
//       after: {
//         icon: CheckCircle2,
//         title: "Clear Career Vision",
//         description: "Confident about your AI/tech specialization path",
//       },
//     },
//     {
//       before: {
//         icon: XCircle,
//         title: "No Real Portfolio",
//         description: "Generic projects that don't stand out",
//       },
//       after: {
//         icon: GitBranch,
//         title: "GitHub Portfolio",
//         description: "Impressive projects showcasing real skills",
//       },
//     },
//     {
//       before: {
//         icon: XCircle,
//         title: "Generic Resume",
//         description: "Same template as everyone else",
//       },
//       after: {
//         icon: FileUser,
//         title: "Interview-Ready Resume",
//         description: "Optimized for AI/tech roles with proven results",
//       },
//     },
//   ];

//   // Responsive: show tabs only on mobile, show all skills on desktop
//   // We'll use Tailwind's responsive classes for this

//   // Filter skills based on tab
//   const filteredSkills =
//     activeTab === "All"
//       ? skills
//       : skills.filter((skill) => skill.category === activeTab);

//   return (
//     <section className="min-h-screen w-full flex items-center justify-center bg-[#022750] text-white py-16">
//       <div className="w-11/12 max-w-7xl mx-auto flex flex-col items-center">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-bold text-white mb-4">
//             Here's How You Transform After This Program
//           </h2>
//           <p className="text-lg text-white/80 max-w-3xl mx-auto">
//             See the dramatic difference our program makes in just 8-12 weeks
//           </p>
//         </div>
//         <div className="space-y-4 mb-20 w-5/6">
//           {beforeAfter.map((comparison, index) => (
//             <div
//               key={index}
//               className="bg-[#0A3D78] border border-white  rounded-md p-6"
//             >
//               <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
//                 <div className="flex flex-col items-start text-left">
//                   <div className="flex items-center gap-2 mb-2">
//                     <comparison.before.icon className="w-5 h-5 text-red-500" />
//                     <span className="font-bold text-white">Before</span>
//                   </div>
//                   <h3 className="font-semibold text-white text-lg">
//                     {comparison.before.title}
//                   </h3>
//                   <p className="text-white/70 text-sm">
//                     {comparison.before.description}
//                   </p>
//                 </div>

//                 <div className="flex justify-center">
//                   <ArrowRight className="w-8 h-8 text-orange-400" />
//                 </div>
//                 <div className="flex flex-col items-end text-right">
//                   <div className="flex items-center gap-2 mb-2">
//                     <span className="font-bold text-white">After</span>
//                     <div className="relative">
//                       <comparison.after.icon className="w-5 h-5 text-green-300 opacity-70" />
//                       <comparison.after.icon className="w-5 h-5 text-green-400 absolute top-0 left-0 blur-[2px]" />
//                     </div>
//                   </div>
//                   <h3 className="font-semibold text-white text-lg">
//                     {comparison.after.title}
//                   </h3>
//                   <p className="text-white/70 text-sm">
//                     {comparison.after.description}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="text-center w-full">
//           <h3 className="text-3xl font-bold text-white mb-8">
//             Skills You'll Master
//           </h3>

//           {/* Tabs for mobile only */}
//           <div className="flex justify-center mb-6 gap-2 sm:hidden">
//             {skillTabs.map((tab) => (
//               <button
//                 key={tab.value}
//                 className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
//                   activeTab === tab.value
//                     ? "bg-[#014DA4] text-white shadow"
//                     : "bg-[#001D3E] text-white/70 border border-slate-500"
//                 }`}
//                 onClick={() => setActiveTab(tab.value)}
//                 type="button"
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           {/* Mobile: show filtered skills, Desktop: show all skills */}
//           <div className="flex flex-wrap justify-center gap-3">
//             {/* Mobile: filtered by tab, Desktop: always show all */}
//             {(
//               // On mobile, show filteredSkills; on sm+ show all skills
//               // Use Tailwind's hidden/sm:flex to control
//               <>
//                 {/* Mobile */}
//                 <div className="flex flex-wrap justify-center gap-3 w-full sm:hidden">
//                   {filteredSkills.map((skill, index) => (
//                     <Badge
//                       key={index}
//                       className="rounded-lg bg-gradient-to-br from-[#001D3E] to-[#014DA4] text-white/90 border border-slate-400 px-4 py-2 text-sm transition-all duration-300 ease-in-out hover:bg-blue-800 hover:scale-105 cursor-pointer"
//                     >
//                       <skill.icon className="w-4 h-4 mr-2" />
//                       {skill.name}
//                     </Badge>
//                   ))}
//                 </div>
//                 {/* Desktop */}
//                 <div className="hidden sm:flex flex-wrap justify-center gap-3 w-full">
//                   {skills.map((skill, index) => (
//                     <Badge
//                       key={index}
//                       className="rounded-lg bg-gradient-to-br from-[#001D3E] to-[#014DA4] text-white/90 border border-slate-400 px-4 py-2 text-sm transition-all duration-300 ease-in-out hover:bg-blue-800 hover:scale-105 cursor-pointer"
//                     >
//                       <skill.icon className="w-4 h-4 mr-2" />
//                       {skill.name}
//                     </Badge>
//                   ))}
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TransformationSection;

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  XCircle,
  CheckCircle2,
  GitBranch,
  FileUser,
  BookOpen,
  Clock,
  Megaphone,
  Users,
  Presentation,
  Linkedin,
  Code,
  Sparkles,
  Cloud,
  BrainCircuit,
} from "lucide-react";

const skills = [
  { name: "Python & ML", icon: Code, category: "Technical" },
  { name: "Prompt Engineering", icon: BrainCircuit, category: "Technical" },
  { name: "GitHub Projects", icon: GitBranch, category: "Technical" },
  { name: "Data Science", icon: BrainCircuit, category: "Technical" },
  { name: "AI Tools Mastery", icon: BrainCircuit, category: "Technical" },
  { name: "No-Code Tools", icon: Sparkles, category: "Technical" },
  { name: "Cloud Basics", icon: Cloud, category: "Technical" },
  { name: "ChatGPT Hacks", icon: Sparkles, category: "Technical" },
  { name: "Canva Designing", icon: BookOpen, category: "Technical" },
  { name: "Notion Mastery", icon: BookOpen, category: "Technical" },
  { name: "Communication", icon: Megaphone, category: "Professional" },
  // { name: "Career Confidence", icon: Rocket, category: "Professional" },
  { name: "Public Speaking", icon: Megaphone, category: "Professional" },
  { name: "Team Collaboration", icon: Users, category: "Professional" },
  { name: "Portfolio Building", icon: Presentation, category: "Professional" },
  // { name: "Personal Branding", icon: UserCog, category: "Professional" },
  { name: "Project Management", icon: Presentation, category: "Professional" },
  { name: "Time Management", icon: Clock, category: "Professional" },
  { name: "Storytelling", icon: BookOpen, category: "Professional" },
  { name: "Resume Building", icon: FileUser, category: "Professional" },
  { name: "LinkedIn Optimization", icon: Linkedin, category: "Professional" },
  { name: "Interview Readiness", icon: CheckCircle2, category: "Professional" },
  // { name: "Freelancing", icon: Briefcase, category: "Professional" },
  // { name: "Research Skills", icon: Search, category: "Professional" },
];

const skillTabs = [
  { label: "Technical", value: "Technical" },
  { label: "Professional", value: "Professional" },
  { label: "All", value: "All" },
];

const TransformationSection = () => {
  const [activeTab, setActiveTab] = useState("Technical");

  const beforeAfter = [
    {
      before: {
        icon: XCircle,
        title: "Confused About Career Path",
        description: "Uncertain about which tech direction to pursue",
      },
      after: {
        icon: CheckCircle2,
        title: "Clear Career Vision",
        description: "Confident about your AI/tech specialization path",
      },
    },
    {
      before: {
        icon: XCircle,
        title: "No Real Portfolio",
        description: "Generic projects that don't stand out",
      },
      after: {
        icon: GitBranch,
        title: "GitHub Portfolio",
        description: "Impressive projects showcasing real skills",
      },
    },
    {
      before: {
        icon: XCircle,
        title: "Generic Resume",
        description: "Same template as everyone else",
      },
      after: {
        icon: FileUser,
        title: "Interview-Ready Resume",
        description: "Optimized for AI/tech roles with proven results",
      },
    },
  ];

  const filteredSkills =
    activeTab === "All" ? skills : skills.filter((s) => s.category === activeTab);

  return (
    <section className="min-h-screen w-full flex items-center justify-center bg-[#022750] text-white py-16">
      <div className="w-11/12 max-w-7xl mx-auto flex flex-col items-center">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-white mb-2">
            Here's How You Transform After This Program
          </h2>
          <p className="text-lg text-white/80">
            See the dramatic difference our program makes in just 8-12 weeks
          </p>
        </div>

        {/* Before/After Cards with empty image spaces on the sides */}
        <div className="w-full grid grid-cols-1 md:grid-cols-1 gap-6 mb-10">
          {beforeAfter.map((item, idx) => (
            <div key={idx} className="flex items-stretch bg-[#0A3D78] border border-white rounded-md p-6">
              {/* Left: Before with empty picture slot */}
              <div className="flex-1 flex items-center">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <item.before.icon className="w-5 h-5 text-red-500" />
                    <span className="font-bold">Before</span>
                  </div>
                  <h3 className="font-semibold text-lg">{item.before.title}</h3>
                  <p className="text-white/70 text-sm">{item.before.description}</p>
                </div>
              </div>

              {/* Separator with arrow */}
              <div className="flex items-center justify-center px-4 hidden md:flex">
                <ArrowRight className="w-6 h-6 text-orange-400" />
              </div>

              {/* Right: After with empty picture slot */}
              <div className="flex-1 text-right">
                <div className="flex justify-end items-center gap-2 mb-2">
                  <span className="font-bold">After</span>
                  <span className="relative inline-block w-5 h-5">
                    <item.after.icon className="w-5 h-5 text-green-300 opacity-70" />
                    <item.after.icon className="w-5 h-5 text-green-400 absolute top-0 left-0 blur-[2px]" />
                  </span>
                </div>
                <h3 className="font-semibold text-lg">{item.after.title}</h3>
                <p className="text-white/70 text-sm">{item.after.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Sections: Skills Mastery */}
        <div className="text-center w-full">
          <h3 className="text-3xl font-bold mb-4">Skills You'll Master</h3>

          <div className="flex justify-center mb-6 gap-2 sm:hidden">
            {skillTabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`px-4 py-2 rounded-full font-semibold text-sm transition-all duration-200 ${
                  activeTab === tab.value
                    ? "bg-[#014DA4] text-white shadow"
                    : "bg-[#001D3E] text-white/70 border border-slate-500"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {/* Mobile: show filtered; Desktop: show all for visual parity with image */}
            <div className="flex flex-wrap justify-center gap-3 w-full sm:hidden">
              {filteredSkills.map((s, i) => (
                <Badge key={i} className="rounded-lg bg-gradient-to-br from-[#001D3E] to-[#014DA4] text-white/90 border border-slate-400 px-4 py-2 text-sm transition-all duration-300 hover:bg-blue-800 hover:scale-105 cursor-pointer">
                  <s.icon className="w-4 h-4 mr-2" />
                  {s.name}
                </Badge>
              ))}
            </div>

            <div className="hidden sm:flex flex-wrap justify-center gap-3 w-full">
              {skills.map((s, i) => (
                <Badge key={i} className="rounded-lg bg-gradient-to-br from-[#001D3E] to-[#014DA4] text-white/90 border border-slate-400 px-4 py-2 text-sm transition-all duration-300 hover:bg-blue-800 hover:scale-105 cursor-pointer">
                  <s.icon className="w-4 h-4 mr-2" />
                  {s.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;
