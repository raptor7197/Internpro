// // import { useEffect, useState } from "react";
// // import { ArrowRight, Download, Users, Clock, MapPin } from "lucide-react";
// // import mobileheroImage from "/hero_bg_mobile.png?url";

// // const MobileHeroSection = () => {
// //   const [students, setStudents] = useState(0);
// //   const [completionRate, setCompletionRate] = useState(0);
// //   const [mentors, setMentors] = useState(0);

// //   useEffect(() => {
// //     const animateValue = (
// //       setter: (val: number) => void,
// //       target: number,
// //       duration: number
// //     ) => {
// //       let start = 0;
// //       const increment = target / (duration / 30);
// //       const interval = setInterval(() => {
// //         start += increment;
// //         if (start >= target) {
// //           start = target;
// //           clearInterval(interval);
// //         }
// //         setter(Math.floor(start));
// //       }, 30);
// //     };

// //     animateValue(setStudents, 2000, 1400);
// //     animateValue(setCompletionRate, 90, 1000);
// //     animateValue(setMentors, 35, 1000);
// //   }, []);

// //   return (
// //     <section className="relative bg-white overflow-hidden m-2 mt-5 rounded-lg mb-6">
// //       <div className="relative w-full overflow-hidden rounded-lg">
// //         <img
// //           src={mobileheroImage}
// //           alt="AIAT mobile hero"
// //           className="w-full h-[68vh] object-cover"
// //         />

// //         <div className="absolute inset-0 flex flex-col justify-start items-center text-center p-4 pt-6 gap-3">
// //           <h1 className="text-black text-2xl font-bold leading-tight tracking-tight max-w-[22rem]">
// //             Launch Your Tech Career in AI,
// //             <br />
// //             with Worldclass Training
// //             <span className="ml-1 bg-[#F9AD4B] bg-clip-text text-transparent inline-block">
// //               Mentorship
// //             </span>{" "}
// //             <br />
// //             and Projects to get Real Results.
// //           </h1>
// //           <br />

// //           <p className="text-slate-600 text-md leading-relaxed">
// //             Join over 2,000 students who transformed their careers through
// //             expert mentorship and hands-on experience.
// //             </p>
// //           </div>

// //           <div className="flex flex-wrap items-center justify-center gap-4 border-none">
// //             <div className="flex items-center gap-2">
// //               <Clock className="w-5 h-5 fill-blue-400 border-none" />
// //               <span className="text-sm">8–12 Weeks</span>
// //             </div>
// //             <div className="flex items-center gap-2 ">
// //               <MapPin className="w-5 h-5 fill-blue-400 border-none" />
// //               <span className="text-sm">Online / Hybrid</span>
// //             </div>
// //             <div className="flex items-center gap-2 ">
// //               <Users className="w-5 h-5 fill-blue-400 border-none" />
// //               <span className="text-sm">1:1 Mentorship</span>
// //             </div>
// //           </div>
// //           <div className="px-1 pt-4 pb-2 flex flex-col gap-3 w-full max-w-sm">
// //             <a
// //               href="AIAT-Brochure-2025.pdf"
// //               download="AIAT-Brochure-2025.pdf"
// //               className="inline-flex items-center justify-center bg-white text-[#0058A3] border border-blue-600 font-semibold px-3 py-4 rounded-lg text-sm transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg hover:shadow-xl"
// //             >
// //               <Download className="w-5 h-5 ml-2 mr-2 " /> Download Brochure
// //             </a>

// //             <a
// //               href="https://digitalhub.aiat.co.in/signup"
// //               className="inline-flex items-center justify-center text-white bg-[#0058A3] font-medium px-6 py-4 rounded-lg text-sm transition-transform duration-300 ease-in-out hover:scale-105 shadow-md hover:shadow-lg border-2 border-blue-600"
// //             >
// //               <ArrowRight className="w-5 h-5 mr-2" />
// //               Register Now
// //             </a>
// //           </div>
// //         </div>

// //       {/* <div className="px-3 pt-4 pb-2 space-y-3">
// //         <a
// //           href="AIAT-Brochure-2025.pdf"
// //           download="AIAT-Brochure-2025.pdf"
// //           className="w-full inline-flex items-center justify-center text-white bg-[#0058A3] font-semibold px-6 py-4 rounded-lg text-base transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg hover:shadow-xl"
// //         >
// //           Download Brochure
// //           <Download className="w-5 h-5 ml-2" />
// //         </a>

// //         <a
// //           href="https://digitalhub.aiat.co.in/signup"
// //           className="w-full inline-flex items-center justify-center bg-white text-[#0058A3] font-medium px-6 py-4 rounded-lg text-base transition-transform duration-300 ease-in-out hover:scale-105 shadow-md hover:shadow-lg border-2 border-blue-600"
// //         >
// //           <ArrowRight className="w-5 h-5 mr-2" />
// //           Register Now
// //         </a>
// //       </div> */}
// //     </section>
// //   );
// // };

// // export default MobileHeroSection;
// import { useEffect, useState } from "react";
// import { ArrowRight, Download, Users, Clock, MapPin } from "lucide-react";
// import mobileheroImage from "/hero_bg_mobile.png?url";

// const MobileHeroSection = () => {
//   const [students, setStudents] = useState(0);
//   const [completionRate, setCompletionRate] = useState(0);
//   const [mentors, setMentors] = useState(0);

//   useEffect(() => {
//     const animateValue = (
//       setter: (val: number) => void,
//       target: number,
//       duration: number
//     ) => {
//       let start = 0;
//       const increment = target / (duration / 30);
//       const interval = setInterval(() => {
//         start += increment;
//         if (start >= target) {
//           start = target;
//           clearInterval(interval);
//         }
//         setter(Math.floor(start));
//       }, 30);
//     };

//     animateValue(setStudents, 2000, 1400);
//     animateValue(setCompletionRate, 90, 1000);
//     animateValue(setMentors, 35, 1000);
//   }, []);

//   return (
//     <section className="relative bg-white overflow-hidden m-2 mt-5 rounded-xl mb-6">
//       <div className="relative w-full overflow-hidden rounded-xl">
//         <img
//           src={mobileheroImage}
//           alt="AIAT mobile hero"
//           className="w-full h-[68vh] object-cover"
//         />

//         {/* Text overlay centered to match design */}
//         <div className="absolute inset-0 flex flex-col justify-start items-center text-center p-4 pt-6 gap-3">
//           <div className="max-w-xs">
//             <h1 className="text-black text-2xl font-bold leading-tight tracking-tight">
//               Launch Your AI & Tech
//               <br />
//               Career with <span className="text-[#F9AD4B]">Mentorship</span>,
//               <br />
//               Project & Real Results
//             </h1>
            

//             <p className="text-slate-600 text-sm leading-relaxed mt-3">
//               Join over 2,000 students who transformed their careers through
//               expert mentorship and hands-on experience.
//             </p>
//             <div className="mt-4 flex flex-row items-center justify-center gap-6">
//               <div className="flex items-center gap-2">
//                 <Clock className="w-4 h-4 text-blue-500" />
//                 <span className="text-black text-sm">8–12 Weeks</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <MapPin className="w-4 h-4 text-blue-500" />
//                 <span className="text-black text-sm">Online/Hybrid</span>
//               </div>
//               <div className="flex items-center gap-2">
//                 <Users className="w-4 h-4 text-blue-500" />
//                 <span className="text-black text-sm">Mentorship</span>
//               </div>
//             </div>
//             <div className="px-4 py-3 bg-white flex items-center justify-center gap-3">
//         <a
//           href="AIAT-Brochure-2025.pdf"
//           download="AIAT-Brochure-2025.pdf"
//           className="inline-flex items-center justify-center bg-white text-[#0058A3] border border-[#0058A3] font-semibold px-3 py-3 rounded-lg text-sm transition-transform duration-300 ease-in-out hover:scale-105 shadow-sm"
//         >
//           <Download className="w-5 h-5 mr-2" />
//           Download Brochure
//         </a>

//         <a
//           href="https://digitalhub.aiat.co.in/signup"
//           className="inline-flex items-center justify-center text-white bg-[#0058A3] font-medium px-4 py-3 rounded-lg text-sm transition-transform duration-300 ease-in-out hover:scale-105 shadow-md border-2 border-[#0058A3]"
//         >
//           <ArrowRight className="w-5 h-5 mr-2" />
//           Register Now
//         </a>
//       </div>

            
//           </div>
//         </div>

//         {/* Student cohort indicator positioned on the right */}
        
//       </div>

//       {/* Buttons positioned at the bottom */}
      
//     </section>
//   );
// };

// export default MobileHeroSection;

import { useEffect, useState } from "react";
import { ArrowRight, Download, Users, Clock, MapPin } from "lucide-react";
import mobileheroImage from "/hero_bg_mobile.png?url";

const MobileHeroSection = () => {
  const [students, setStudents] = useState(0);
  const [completionRate, setCompletionRate] = useState(0);
  const [mentors, setMentors] = useState(0);

  useEffect(() => {
    const animateValue = (
      setter: (val: number) => void,
      target: number,
      duration: number
    ) => {
      let start = 0;
      const increment = target / (duration / 30);
      const interval = setInterval(() => {
        start += increment;
        if (start >= target) {
          start = target;
          clearInterval(interval);
        }
        setter(Math.floor(start));
      }, 30);
    };

    animateValue(setStudents, 2000, 1400);
    animateValue(setCompletionRate, 90, 1000);
    animateValue(setMentors, 35, 1000);
  }, []);

  return (
    <section className="relative bg-white overflow-hidden m-2 mt-5 rounded-lg mb-6">
      <div className="relative w-full overflow-hidden rounded-lg">
        <img
          src={mobileheroImage}
          alt="AIAT mobile hero"
          className="w-full h-[68vh] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-start p-4 pt-6 gap-4">
          <h1 className="text-white text-2xl font-bold leading-tight tracking-tight">
            Launch Your AI & Tech
            <br />
            Career with
            <span className="ml-1 bg-[#F9AD4B] bg-clip-text text-transparent inline-block">
              Mentorship
            </span>
            , Projects & Real Results
          </h1>

          <p className="text-white text-md leading-relaxed">
            Join over 2,000 students who transformed their careers through expert
            mentorship and hands-on experience.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-white/90">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 fill-[#1E70C0]" />
              <span className="text-sm">8–12 Weeks</span>
            </div>
            <div className="flex items-center gap-2 ">
              <MapPin className="w-5 h-5 fill-[#1E70C0]" />
              <span className="text-sm">Online / Hybrid</span>
            </div>
            <div className="flex items-center gap-2 ">
              <Users className="w-5 h-5 fill-[#1E70C0]" />
              <span className="text-sm">1:1 Mentorship</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-3 pt-4 pb-2 space-y-3">
        <a
          href="AIAT-Brochure-2025.pdf"
          download="AIAT-Brochure-2025.pdf"
          className="w-full inline-flex items-center justify-center text-white bg-[#0058A3] font-semibold px-6 py-4 rounded-lg text-base transition-transform duration-300 ease-in-out hover:scale-105 shadow-lg hover:shadow-xl"
        >
          Download Brochure
          <Download className="w-5 h-5 ml-2" />
        </a>

        <a
          href="https://digitalhub.aiat.co.in/signup"
          className="w-full inline-flex items-center justify-center bg-white text-[#0058A3] font-medium px-6 py-4 rounded-lg text-base transition-transform duration-300 ease-in-out hover:scale-105 shadow-md hover:shadow-lg border-2 border-blue-600"
        >
          <ArrowRight className="w-5 h-5 mr-2" />
          Register Now
        </a>
      </div>
    </section>
  );
};

export default MobileHeroSection; 