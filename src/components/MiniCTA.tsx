// import { Button } from "@/components/ui/button";
// import { Users, Star, Clock, ShieldCheck, Zap } from "lucide-react";
// import { BackgroundGradient } from "../components/ui/background-gradient";

// const FinalCTA = () => {
//   const trustBadges = [
//     { icon: Star, text: "4.8★ Google Reviews", count: "500+" },
//     { icon: ShieldCheck, text: "Mentor Verified", count: "35+" },
//     { icon: Users, text: "Alumni Network", count: "2,100+" },
//   ];

//   return (

//     <section className="bg-white py-12">
//       <div className="container mx-auto px-4">
//             <BackgroundGradient>
//         <div className="border-2 bg-slate-100 rounded-2xl p-8 lg:p-12">
//           <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
//               <div className="bg-[#004a99] text-white px-5 py-2.5 rounded-full flex items-center gap-2 mb-8 shadow-lg shadow-blue-500/40">
//                 <Clock className="w-5 h-5" />
//                 <span className="font-semibold text-sm">Applications Close Soon!</span>
//               </div>
//             <h1 className="text-4xl lg:text-5xl font-extrabold text-black mb-6">
//               <span className="inline-block  border-gray-400 pb-2">
//                 Already <span className="text-orange-500">2,100+ learners</span> joined. Limited Seats.
//               </span>
//             </h1>

//             <p className="text-lg text-gray-700 mb-8 max-w-2xl">
//                <span className="inline-block  border-dotted border-gray-400 pb-1">
//                 Don't miss your chance to transform your career with AI & emerging technologies
//                </span>
//             </p>

//                           Reserve Your Seat Now

//             {/* Trust Badges */}
//             <div className="grid md:grid-cols-3 gap-6 w-full my-8">
//               {trustBadges.map((badge, index) => (
//                 <div
//                 key={index}
//                 className="flex items-center justify-center p-4 bg-white border-2  shadow-lg rounded-lg"
//                 >
//                   <badge.icon className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0" />
//                   <div className="text-left">
//                     <div className="font-bold text-black">{badge.text}</div>
//                     <div className="font-bold text-gray-800">{badge.count}</div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="w-full mt-8 p-4 bg-amber-50 border-2  border-amber-400 rounded-lg">
//               <div className="flex items-center justify-center text-amber-900 font-semibold">
//                 <Clock className="w-5 h-5 mr-2" />
//                 <Zap className="w-5 h-5 mr-2 text-yellow-500 fill-current" />
//                 <span>
//                   Early Bird Discount: Save 30% - Ends in 48 hours!
//                 </span>
//               </div>
//             </div>

//           </div>
//         </div>
//               </BackgroundGradient>
//       </div>

//       {/* <div className="bg-slate-800">
//         <img src="../../public/overview bg.png" alt="" className="bg-opacity-80 bg-black w-5/6"/>
//         <div>

//         </div>
//       </div> */}
      
      
//     </section>
//   );
// };

// export default FinalCTA;

// // import { Lightbulb } from "lucide-react";

// // const PromiseSection = () => {
// //   const stats = [
// //     { value: "87%", label: "Job Placement Rate" },
// //     { value: "3", label: "Months Average" },
// //     { value: "100%", label: "Support Guarantee" },
// //   ];

// //   return (
// //     <section className="bg-gray-100 p-4 sm:p-8 flex items-center justify-center">
// //      
// //       <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl">
// //         
// //         <img
// //           src="../public/overview bg.png"
// //           alt="A team of professionals collaborating in an office."
// //           className="absolute inset-0 w-full h-full object-cover"
// //         />

// //        
// //         <div className="absolute inset-0 bg-black/75"></div>

// //        
// //         <div className="relative text-white p-8 sm:p-12 md:p-16 flex flex-col items-center text-center">
// //           <div className="flex items-center gap-3 mb-6">
// //             <Lightbulb className="w-8 h-8 text-yellow-400" />
// //             <h2 className="text-2xl font-bold">Here's Our Promise</h2>
// //           </div>

// //           <p className="text-xl md:text-2xl font-medium max-w-3xl mb-12 leading-relaxed">
// //             "87% of our learners landed a role or internship within 3 months of
// //             completing the program. We're so confident in our approach that we
// //             provide ongoing support until you succeed."
// //           </p>

// //           <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-3xl">
// //             {stats.map((stat, index) => (
// //               <div key={index} className="flex flex-col items-center">
// //                 <p className="text-5xl font-bold text-orange-400">
// //                   {stat.value}
// //                 </p>
// //                 <p className="text-lg font-semibold text-orange-400 mt-2">
// //                   {stat.label}
// //                 </p>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // };

// // export default PromiseSection;



import { Button } from "@/components/ui/button";
import { Users, Star, Clock, ShieldCheck, Zap, Lightbulb } from "lucide-react";
import { BackgroundGradient } from "../components/ui/background-gradient";

const CombinedCTASections = () => {
  const trustBadges = [
    { icon: Star, text: "4.8★ Google Reviews", count: "500+" },
    { icon: ShieldCheck, text: "Mentor Verified", count: "35+" },
    { icon: Users, text: "Alumni Network", count: "2,100+" },
  ];

  const stats = [
    { value: "87%", label: "Job Placement Rate" },
    { value: "3", label: "Months Average" },
    { value: "100%", label: "Support Guarantee" },
  ];

  return (
    <div>
      {/* Final CTA Section */}
      <section className="bg-white py-12">
        <div className="container mx-auto px-4">
          <BackgroundGradient>
            <div className="border-2 bg-slate-100 rounded-2xl p-8 lg:p-12">
              <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                <div className="bg-[#004a99] text-white px-5 py-2.5 rounded-full flex items-center gap-2 mb-8 shadow-lg shadow-blue-500/40">
                  <Clock className="w-5 h-5" />
                  <span className="font-semibold text-sm">Applications Close Soon!</span>
                </div>
                
                <h1 className="text-4xl lg:text-5xl font-extrabold text-black mb-6">
                  <span className="inline-block border-gray-400 pb-2">
                    Already <span className="text-orange-500">2100+ learners</span> joined. Limited Seats.
                  </span>
                </h1>

                <p className="text-lg text-gray-700 mb-8 max-w-2xl">
                  <span className="inline-block border-dotted border-gray-400 pb-1">
                    Don't miss your chance to transform your career with AI & emerging technologies
                  </span>
                </p>

                <a href="https://digitalhub.aiat.co.in/signup">
                  <Button className="bg-[#1e40af] hover:bg-[#1d4ed8] text-white px-8 py-7 text-lg font-semibold rounded-md shadow-lg mb-8 ">
                  Reserve Your Seat Now
                </Button>
                </a>

                {/* Trust Badges */}
                <div className="grid md:grid-cols-3 gap-6 w-full my-8">
                  {trustBadges.map((badge, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center p-4 bg-white border-2 shadow-lg rounded-lg"
                    >
                      <badge.icon className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0" />
                      <div className="text-left">
                        <div className="font-bold text-black">{badge.text}</div>
                        <div className="font-bold text-gray-800">{badge.count}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="w-full mt-8 p-4 bg-amber-50 border-2 border-amber-400 rounded-lg">
                  <div className="flex items-center justify-center text-amber-900 font-semibold">
                    <Clock className="w-5 h-5 mr-2" />
                    <Zap className="w-5 h-5 mr-2 text-yellow-500 fill-current" />
                    <span>
                      Early Bird Discount: Save 30% - Ends in 48 hours!
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </BackgroundGradient>
        </div>
      </section>

      {/* Promise Section */}
      <section className="bg-gray-100 p-4 sm:p-8 flex items-center justify-center">
        <div className="relative w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl">
          {/* Background Image */}
          <img
            src="../overview bg.png"
            alt="A team of professionals collaborating in an office."
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/75"></div>

          {/* Content */}
          <div className="relative text-white p-8 sm:p-12 md:p-16 flex flex-col items-center text-center">
            <div className="flex items-center gap-3 mb-6">
              <Lightbulb className="w-8 h-8 text-yellow-400" />
              <h2 className="text-2xl font-bold">Here's Our Promise</h2>
            </div>

            <p className="text-xl md:text-2xl font-medium max-w-3xl mb-12 leading-relaxed">
              "87% of our students landed a role or internship within 3 months of completing the program. We are so confident in our approach that we provide ongoing support until you succeed."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full max-w-3xl">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col items-center">
                  <p className="text-5xl font-bold text-orange-400">
                    {stat.value}
                  </p>
                  <p className="text-lg font-semibold text-orange-400 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div>
          
        </div>
      </section>
      
      {/* Hiring Partners - Image Section */}
      <section className="bg-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-zinc-900">
            Our Hiring Partners
          </h2>
          <p className="text-center text-zinc-600 mt-2 mb-8">
            Collaborating with industry leaders to provide real-world internship opportunities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Card 1 */}
            <div className="group bg-white border border-zinc-200 rounded-2xl shadow-md p-6 sm:p-8 transition transform hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center justify-start h-16 mb-6">
                {/* Replace src with local logo path */}
                <img src="/godhaar_logo.png" alt="Godhaar" className="h-full w-auto object-contain" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-3">
                Proud Hiring Partner of AIAT Intern Pro
              </h3>
              <p className="text-zinc-600 mb-4">
                Empowering AIAT learners with real-world internship and hiring opportunities through a trusted partnership with Godhaar.
              </p>
              <p className="text-[#0058A3] font-medium mb-6">
                “Through AIAT Intern Pro’s partnership with Godhaar.com, I secured my first data analytics internship.”
              </p>
              <div className="text-zinc-900 font-semibold">Sai Kumar</div>
              <div className="text-zinc-600 text-sm mb-6">AIAT Intern (2025)</div>
              <a href="https://Godhaar.com" className="inline-block bg-[#0058A3] text-white px-5 py-3 rounded-lg font-semibold shadow-sm hover:shadow-md focus:outline-none">
                Find Internships via Godhaar
              </a>
            </div>

            {/* Card 2 */}
            <div className="group bg-white border border-zinc-200 rounded-2xl shadow-md p-6 sm:p-8 transition transform hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-center justify-start h-16 mb-6">
                {/* Replace src with local logo path */}
                <img src="/Inforepos_logo.png" alt="Inforepos" className="h-full w-auto object-contain" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mb-3">
                New-Age Hiring Partner of AIAT Intern Pro
              </h3>
              <p className="text-zinc-600 mb-4">
                Connecting AIAT students with dynamic tech companies through Inforepos.in - a platform driving smart internship placements.
              </p>
              <p className="text-[#0058A3] font-medium mb-6">
                “Thanks to Inforepos.in and AIAT Intern Pro, I found a role that matched my skills perfectly.”
              </p>
              <div className="text-zinc-900 font-semibold">Priya Reddy</div>
              <div className="text-zinc-600 text-sm mb-6">AIAT Intern (2025)</div>
              <a href="https://inforepos.in/" className="inline-block bg-[#0058A3] text-white px-5 py-3 rounded-lg font-semibold shadow-sm hover:shadow-md focus:outline-none">
                Find Internships via Inforepos
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CombinedCTASections;