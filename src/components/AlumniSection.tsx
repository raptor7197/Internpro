
import { useState } from "react";
import { Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const alumniImages = {
  amit_large:
    "../hanvith.png",
  sneha_thumb:
    "../sudeepthi.jpg",
  karan_thumb:
    "../vamsi.jpeg",
  rajesh_thumb:
    "../daksh.jpeg",
  priya_thumb:
    "",
};

 const testimonials = [
  {
    id: 1,
    name: "Hanvith Sai Alla",
    role: "Full Stack Developer",
    title: "Hands-On Learning with Real-World Impact",
    quote:
      "The hands-on approach and excellent mentorship helped me grow both technically and professionally. I developed a full-stack web application using the MERN stack, gaining practical experience in building RESTful APIs, managing databases, and creating dynamic front-end interfaces.",
    rating: 5,
    largeImage: alumniImages.amit_large,
    thumbImage: alumniImages.amit_large,
  },
  {
    id: 2,
    name: "Sudeepthi Maadireddy",
    role: "Software Engineer",
    title: "Bridging the Gap Between College and Industry",
    quote:
      "The 12-week InternPro program gave me exposure to how real projects are handled and introduced me to tools and practices used in the industry. Working in a team environment improved my communication and collaboration skills significantly.",
    rating: 5,
    largeImage: alumniImages.sneha_thumb,
    thumbImage: alumniImages.sneha_thumb,
  },
  {
    id: 4,
    name: "Daksh Agarwal",
    role: "Full Stack Developer",
    title: "Industry-Ready Skills and Confidence",
    quote:
      "I built and deployed a full-stack application using the MERN stack, working on APIs, databases, and interactive front-end solutions. The cohort project improved my teamwork, communication, and task management while strengthening my problem-solving skills.",
    rating: 5,
    largeImage: alumniImages.rajesh_thumb,
    thumbImage: alumniImages.rajesh_thumb,
  },
  // {
  //   id: 5,
  //   name: "AIAT Graduate",
  //   role: "Tech Professional",
  //   title: "Comprehensive Learning Experience",
  //   quote:
  //     "AIAT provided comprehensive training that prepared me for real-world challenges. The practical projects and mentorship gave me the confidence to tackle complex problems and succeed in my career.",
  //   rating: 5,
  //   largeImage: alumniImages.priya_thumb,
  //   thumbImage: alumniImages.priya_thumb,
  // },
];

const alumniTabs = [
  { ...testimonials[1], id: 2 }, 
  { ...testimonials[2], id: 3 }, 
  {...testimonials[0], id: 1 }
];

const AlumniSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(testimonials[0]);

  const DotGrid = () => (
    <div className="absolute top-40 left-60   -translate-y-1/2 -translate-x-1/4 grid grid-cols-12 gap-2.5">
      {Array.from({ length: 250 }).map((_, i) => (
        <div key={i} className="w-2.5 h-2.5 bg-slate-600 " />
      ))}
    </div>
  );

  return (
    <section id="alumni" className="py-20 bg-[#07284A] text-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Hear From Our <span className="text-[#F8991D]">Alumni</span>
          </h2>
          <h2 className=" text-white max-w-5xl mx-auto">
            Real stories from real students who transformed their careers with
            AIAT
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="flex flex-col">
            {/* <Quote
              className="w-16 h-16 text-blue-500 mb-4"
              fill="currentColor"
              strokeWidth={0}
            /> */}
            <img src="quote.png" alt="quote" className="w-16 h-16 text-blue-500 mb-4"/>
            <h3 className="text-2xl font-bold mb-3">
              {activeTestimonial.title}
            </h3>
            <div className="flex flex-wrap w-24 items-center gap-1 mb-6">
                    {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                    ))}
                  </div>
            <blockquote className="text-lg text-white/80 leading-relaxed mb-8">
              {activeTestimonial.quote}
            </blockquote>
            <div>
              <p className="font-bold text-xl">{activeTestimonial.name}</p>
              <p className="text-white/70">{activeTestimonial.role}</p>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <DotGrid />
            <div className="relative w-[380px] h-[450px] rounded-2xl overflow-hidden">
              <img
                src={activeTestimonial.largeImage}
                alt={`Portrait of ${activeTestimonial.name}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {alumniTabs.map((alumnus) => (
              <button
                key={alumnus.id}
                onClick={() => setActiveTestimonial(testimonials.find(t => t.id === alumnus.id) || alumnus)}
                className={cn(
              "relative p-1 rounded-xl w-full transition-all duration-300",
              activeTestimonial.id === alumnus.id
              ? "bg-gradient-to-br from-blue-400 to-indigo-500"
              : "bg-gradient-to-br from-blue-800 to-transparent"
                )}
              >
                <div className="bg-[#0D345C] rounded-lg p-3 flex items-center gap-4 h-full">
                        <img
                          src={alumnus.thumbImage}
                          alt={alumnus.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="text-left">
                          <p className="font-bold text-white text-sm">{alumnus.name}</p>
                          <p className="text-white/70 text-xs">{alumnus.role}</p>
                        </div>
                        </div>
              </button>
              ))}
            </div>
      </div>
    </section>
  );
};

export default AlumniSection;
