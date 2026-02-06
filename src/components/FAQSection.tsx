// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Plus, ChevronDown } from "lucide-react";
// import { cn } from "@/lib/utils";

// const faqs = [
//   {
//     id: "faq-1",
//     question: "Do I need prior coding experience to join AIAT?",
//     answer:
//       "No prior coding experience is required! Our program is designed for beginners and includes foundational modules to get you up to speed. We have students from all backgrounds - finance, marketing, engineering, and even fresh graduates. Our mentors will guide you through every step of your learning journey.",
//   },
//   {
//     id: "faq-2",
//     question: "What if I miss a live session?",
//     answer:
//       "Don't worry! All live sessions are recorded and available for lifetime access, so you can catch up at your own pace.",
//   },
//   {
//     id: "faq-3",
//     question: "Are the sessions recorded? Can I access them later?",
//     answer:
//       "Yes! Every session is professionally recorded. You get lifetime access to all recordings, materials, and community forums.",
//   },
//   {
//     id: "faq-4",
//     question: "Do I get internship help and job placement support?",
//     answer:
//       "Absolutely! Career support is a core part of our program, including counseling, resume optimization, and interview preparation.",
//   },
//   {
//     id: "faq-5",
//     question: "What are the payment options available?",
//     answer:
//       "We offer flexible payment options, including one-time payments with discounts, EMI options, and scholarships for eligible candidates.",
//   },
//   {
//     id: "faq-6",
//     question: "How much time do I need to dedicate weekly?",
//     answer:
//       "We recommend dedicating 10-15 hours per week. Our flexible schedule is designed to accommodate working professionals and students.",
//   },
//   {
//     id: "faq-7",
//     question: "What kind of projects will I build?",
//     answer:
//       "You'll build a portfolio of real-world projects like AI chatbots, data analysis dashboards, and recommendation systems.",
//   },
//   {
//     id: "faq-8",
//     question: "Is there a money-back guarantee?",
//     answer:
//       "Yes, we offer a 14-day money-back guarantee if you are not satisfied with the program.",
//   },
//   {
//     id: "faq-9",
//     question: "How is AIAT different from other online courses?",
//     answer:
//       "Our key differentiators are 1:1 personalized mentorship, a focus on real-world projects, and dedicated job placement support.",
//   },
//   {
//     id: "faq-10",
//     question: "What programming languages and tools will I learn?",
//     answer:
//       "You will master Python, TensorFlow, PyTorch, Scikit-learn, Pandas, Git, and other industry-standard tools.",
//   },
//   {
//     id: "faq-11",
//     question: "My Question isn't list here (send us feedback)",
//     answer:
//       "Please use the form below to send us your question, and our team will get back to you shortly.",
//   },
// ];

// const rightColumnFaqs1 = faqs.slice(6, 11);
// const rightColumnFaqs2 = faqs.slice(1, 6);

// const FAQSection = () => {
//   const [activeId, setActiveId] = useState(faqs[0].id);

//   const activeFaq = faqs.find((faq) => faq.id === activeId);

//   return (
//     <section id="faq" className="py-24 bg-slate-50/70">
//       <div className="container mx-auto px-4">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl font-bold text-zinc-900">
//             Frequently asked Questions
//           </h2>
//         </div>

//         <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
//           <div className="col-span-1 flex flex-col items-center pt-2">
//             <div className="space-y-6">
//               {faqs.slice(0, 6).map((faq) => (
//                 <button
//                   key={`icon-${faq.id}`}
//                   onClick={() => setActiveId(faq.id)}
//                   className={cn(
//                     "p-1 rounded-full transition-colors",
//                     activeId === faq.id
//                       ? "text-slate-500"
//                       : "text-slate-400 hover:text-slate-600"
//                   )}
//                   aria-label={faq.question}
//                 ></button>
//               ))}
//             </div>
//           </div>

//           <div className="col-span-12 lg:col-span-6">
//             <div className="relative w-full h-96">
//               <AnimatePresence mode="wait">
//                 {activeFaq && (
//                   <motion.div
//                     key={activeFaq.id}
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0, y: -10 }}
//                     transition={{ duration: 0.2 }}
//                     className="bg-white rounded-2xl p-8 shadow-lg w-full absolute inset-0"
//                   >
//                     <div className="flex items-start gap-4">
//                       <div className="w-5 h-0.5 bg-teal-400 mt-2.5 flex-shrink-0"></div>
//                       <div>
//                         <h3 className="font-semibold text-zinc-800 text-lg mb-3">
//                           {activeFaq.question}
//                         </h3>
//                         <p className="text-slate-600 leading-relaxed">
//                           {activeFaq.answer}
//                         </p>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </div>
//           </div>

//           <div className="col-span-12 lg:col-span-5">
//             <div className="space-y-1">
//               {rightColumnFaqs1.map((faq) => (
//                 <button
//                   key={faq.id}
//                   onClick={() => setActiveId(faq.id)}
//                   className={cn(
//                     "w-full flex justify-between items-center text-left p-4 rounded-lg transition-colors",
//                     activeId === faq.id
//                       ? "font-semibold text-zinc-800"
//                       : "text-zinc-600 hover:bg-slate-100"
//                   )}
//                 >
//                   <span>{faq.question}</span>
//                   <ChevronDown size={18} className="text-slate-400" />
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FAQSection;

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQSection = () => {
  const [openItems, setOpenItems] = useState({ 0: true }); // First item open by default

  const faqData = [
    {
      question: "Do I need prior coding experience to join AIAT?",
      answer: "No prior coding experience is required! Our program is designed for beginners and includes foundational modules to get you up to speed. We have students from all backgrounds - finance, marketing, engineering, and even fresh graduates. Our mentors will guide you through every step of your learning journey."
    },
    {
      question: "What kind of projects will I build?",
      answer: "You'll build real-world projects including AI chatbots, machine learning models, data analysis dashboards, automated workflows, and portfolio websites. Each project is designed to showcase practical skills that employers value."
    },
    {
      question: "What if I miss a live session?",
      answer: "All live sessions are recorded and available for replay. You can catch up at your own pace, and our mentors are available for one-on-one support if you need clarification on any topics you missed."
    },
    {
      question: "Is there a money-back guarantee?",
      answer: "Yes! We offer a 7-day money-back guarantee. If you're not satisfied with the program within the first week, we'll provide a full refund, no questions asked."
    },
    {
      question: "Are the sessions recorded? Can I access them later?",
      answer: "Absolutely! All sessions are recorded and stored in our learning management system. You'll have lifetime access to all course materials, recordings, and resources even after completing the program."
    },
    {
      question: "How is AIAT different from other online courses?",
      answer: "AIAT focuses on practical, hands-on learning with real mentors, live sessions, and personalized career support. Unlike pre-recorded courses, you get direct access to industry experts and a supportive community throughout your journey."
    },
    {
      question: "Do I get internship help and job placement support?",
      answer: "Yes! We provide comprehensive career support including resume building, LinkedIn optimization, interview preparation, and direct connections to our hiring partner network. 87% of our students land roles within 3 months."
    },
    {
      question: "What programming languages and tools will I learn?",
      answer: "You'll learn Python, SQL, Git, various AI tools like ChatGPT, Claude, and popular frameworks. We also cover no-code tools, data visualization platforms, and cloud services to make you industry-ready."
    },
    {
      question: "What are the payment options available?",
      answer: "We offer flexible payment options including one-time payment with discount, monthly installments, and EMI options. We also provide scholarship opportunities for deserving candidates."
    },
    // {
    //   question: "My Question isn't list here (send us feedback)",
    //   answer: "",
    //   isCustom: true
    // },
    {
      question: "How much time do I need to dedicate weekly?",
      answer: "We recommend 8-10 hours per week for optimal results. This includes attending live sessions, completing assignments, and working on projects. The program is designed to fit around your existing commitments."
    }
  ];

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const [feedbackText, setFeedbackText] = useState("");

  const handleSendFeedback = () => {
    if (feedbackText.trim()) {
      // Handle feedback submission here
      alert("Thank you for your feedback!");
      setFeedbackText("");
    }
  };

  return (
    <>
    
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Frequently asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full p-6 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
              >
                <span className="text-lg font-medium text-gray-800 pr-4">
                  {item.question}
                </span>
                <div className="flex-shrink-0 transition-transform duration-300 ease-in-out">
                  {openItems[index] ? (
                    <Minus className="w-6 h-6 text-gray-600 transform rotate-0" />
                  ) : (
                    <Plus className="w-6 h-6 text-gray-600 transform rotate-0" />
                  )}
                </div>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItems[index] ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6">
                  {item.isCustom ? (
                    <div className="space-y-4">
                      <textarea
                        value={feedbackText}
                        onChange={(e) => setFeedbackText(e.target.value)}
                        placeholder="Write your question or feedback here..."
                        className="w-full p-4 border border-gray-300 rounded-lg resize-none h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
                      />
                      <button
                        onClick={handleSendFeedback}
                        className="bg-blue-600 text-white px-8 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md"
                        >
                        Send
                      </button>
                    </div>
                  ) : (
                    <p className="text-gray-600 leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
     
    </section>
     <div className="text-center flex flex-col items-center py-16 bg-white">
  {/* Main Heading */}
  <h2 className="text-4xl font-bold text-zinc-900 mb-4">
    Start Your Transformation <span className="text-orange-500">Today</span>
  </h2>
  
  {/* Subheading */}
  <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-8">
    Choose your next step below and join thousands of successful graduates who transformed their careers with AIAT.
  </p>
  
  {/* CTA Button */}
  <a href="https://digitalhub.aiat.co.in/signup" className="bg-[#0052ac] text-white font-bold px-10 py-4 rounded-xl shadow-lg shadow-blue-500/30 transition-transform duration-200 hover:scale-105 active:scale-95">
    Transform Yourself Today
  </a>
  {/* Urgency Text */}
  <p className="mt-4 text-zinc-600">
    Only <span className="text-orange-500 font-semibold">47 seats left</span> in the next cohort
  </p>
</div>
                    </>
  );
};

export default FAQSection;