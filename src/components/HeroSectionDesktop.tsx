import React, { useEffect, useState } from "react";
import { ArrowRight, Download, Users, Clock, MapPin } from "lucide-react";
import LeadCaptureDialog from "@/components/LeadCaptureDialog";
import { TextGenerateEffect } from "./ui/text-generate-effect";

const FloatingBackground = () => {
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
    <div className="min-h-screen p-3 relative overflow-hidden m-9 bg-white rounded-2xl shadow-lg ">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[8%] left-[20%] sm:left-[25%] md:left-[28%] lg:left-[32%] bg-blue-100 rounded-full p-5 animate-bounce">
          <img src="gpt.svg" alt="GPT" className="w-6 h-6 sm:w-7 md:w-8 lg:w-8" />
        </div>

        <div className="relative">
          <div className="absolute top-[-4%] right-[-1%]">
            <div className="w-16 h-16 sm:w-20 md:w-24 lg:w-28 p-3 -rotate-[148deg] rounded-full aspect-square flex items-center justify-center">
              <img src="dots.svg" alt="dots" className="w-full h-full object-contain rounded-full" />
            </div>
          </div>
        </div>

        <div className="absolute top-[5%] right-[4%] sm:right-[6%] md:right-[8%] lg:right-[8%] animate-bounce">
          <div className="bg-blue-100 rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center aspect-square">
            <img src="linkedin.svg" alt="LinkedIn" className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 lg:w-10 lg:h-10" />
          </div>
        </div>

        <div className="absolute top-[25%] right-[12%] sm:right-[15%] md:right-[20%] lg:right-[30%]  scale-75 md:scale-90 lg:scale-100 z-30">
          <div className="rounded-full  flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 aspect-square">
            <img src="bulb.svg" alt="Idea" className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-10 lg:h-10 scale-[1.9]" />
          </div>
        </div>

        <div className="absolute bg-white rounded-full top-[35%] left-[28%] sm:left-[32%] md:left-[35%] lg:left-[38%] animate-bounce w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center aspect-square" style={{ animationDelay: "1s" }}>
          <img src="brain.svg" alt="Brain" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10" />
        </div>

        <div className="absolute top-[60%] left-[38%] sm:left-[42%] md:left-[45%] lg:left-[48%] animate-bounce w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center rounded-full aspect-square" style={{ animationDelay: "1s" }}>
          <img src="star.svg" alt="Star" className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10" />
        </div>

        <div className="absolute top-[76%] left-[18%] sm:left-[22%] md:left-[25%] lg:left-[28%] animate-bounce bg-blue-100 rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center aspect-square" style={{ animationDelay: "0.7s" }}>
          <img src="canva.svg" alt="canva" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
        </div>

        <div className="absolute bottom-[15%] right-[2%] sm:right-[4%] md:right-[6%] lg:right-[8%] animate-bounce bg-blue-100 rounded-full w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 flex items-center justify-center aspect-square" style={{ animationDelay: "0.5s" }}>
          <img src="figma.png" alt="Figma" className="w-6 h-6 sm:w-7 sm:h-7 md:w-7 md:h-7 lg:w-8 lg:h-8" />
        </div>

        <div className="absolute top-[-1%] left-[8%] sm:left-[12%] md:left-[15%] lg:left-[18%] w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 lg:w-10 lg:h-10 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full opacity-80 animate-pulse aspect-square"></div>
        
        <div className="absolute bottom-[40%] right-[2%] w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-15 lg:h-15 bg-gradient-to-br from-purple-200 to-purple-400 rounded-full opacity-90 animate-bounce aspect-square" style={{ animationDelay: "1.5s" }}></div>
        
        <div className="absolute bottom-[50%] left-[2%] w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-9 lg:h-9 bg-gradient-to-br from-purple-100 to-purple-300 rounded-full opacity-90 animate-pulse aspect-square" style={{ animationDelay: "0.8s" }}></div>

        <div className="absolute left-2/3 top-6/6 -translate-y-1/2  md:left-4 lg:left-8 ">
          <div className="relative">
            <img 
              src="person.png" 
              alt="Person" 
              className="w-auto h-auto transform scale-[0.20] sm:scale-[0.22] md:scale-[0.24] lg:scale-[0.28] origin-bottom-right opacity-90" 
            />
            
            
          </div>
        </div>
      </div>

      <div className="relative z-10 container mx-auto py-16 sm:py-20 md:py-24 lg:py-32 xl:py-40 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="flex justify-start min-h-[45vh] sm:min-h-[50vh] md:min-h-[55vh] lg:min-h-[65vh] xl:min-h-[75vh]">
          <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl text-left space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8 xl:space-y-10">
            
            <div className="flex flex-wrap">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight tracking-tight text-gray-900 text-left">
                Launch Your Tech Career in AI with <br />Worldclass Training,   with{" "}
                <span className="bg-[#F9AD4B] bg-clip-text text-transparent">
                  Mentorship
                </span><br />
and Projects to get Real Results
              </h1>
            </div>

             <TextGenerateEffect
              words={`Join 2000+ students who have already transformed their careers through expert mentors and hands-on experience in the various AIAT Internpro Courses`}
              className="max-w-sm xs:max-w-md sm:max-w-lg md:max-w-sm md-lg:max-w-md lg:max-w-xl laptop-13:max-w-2xl xl:max-w-3xl desktop:max-w-4xl mx-1 text-xs xs:text-sm sm:text-base md:text-xs md-lg:text-sm lg:text-base laptop-13:text-lg xl:text-xl desktop:text-2xl"
            />

            <div className="flex flex-wrap justify-start gap-2 sm:gap-3 md:gap-4 text-gray-800/90 pt-2 sm:pt-3 md:pt-4">
                <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
                <Clock className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white fill-blue-600" />
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm md:text-base">8–12 Weeks</span>
                  <span className="text-xs sm:text-sm md:text-base">3 Hours / week</span>
                </div>
                </div>

              <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
                <MapPin className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-white fill-blue-600" />
                <span className="text-xs sm:text-sm md:text-base">Online / Hybrid</span>
              </div>
              <div className="flex items-center gap-1 sm:gap-1.5 md:gap-2">
                <Users className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 text-blue-600" />
                <span className="text-xs sm:text-sm md:text-base">1:1 Mentorship</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-start gap-2 sm:gap-3 md:gap-4 pt-4 sm:pt-5 md:pt-6 lg:pt-8">
               <a href="AIAT-Brochure-2025.pdf">
                 <button
                  className="inline-flex items-center justify-center bg-white text-[#0058A3] font-medium px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 lg:px-6 lg:py-3 xl:px-8 xl:py-4 rounded-md text-xs sm:text-sm md:text-base lg:text-lg transition-transform duration-500 ease-in-out hover:scale-105 shadow-md hover:shadow-lg w-full sm:w-auto border border-blue-600"
                >
                  <Download className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 mr-1 sm:mr-1.5 md:ml-2" />
                  Download Brochure
                </button>
               </a>

                <a href="https://digitalhub.aiat.co.in/signup">
                  <button
                  className="inline-flex items-center justify-center text-white bg-[#0058A3] font-medium px-3 py-2 sm:px-4 sm:py-2.5 md:px-5 md:py-3 lg:px-6 lg:py-3 xl:px-8 xl:py-4 rounded-md text-xs sm:text-sm md:text-base lg:text-lg transition-transform duration-500 ease-in-out hover:scale-105 shadow-md hover:shadow-lg w-full sm:w-auto border border-blue-600"
                >
                  Register Now
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 ml-1 sm:ml-1.5 md:ml-2" />
                </button>
                </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FloatingBackground;