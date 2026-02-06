
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";

const MentorCard = ({ mentor }) => (
  <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 flex flex-col items-center text-center h-full">
    <div className="w-20 h-20 rounded-full mb-4 overflow-hidden bg-gray-200 flex items-center justify-center">
      {mentor.image ? (
        <img src={mentor.image} alt={mentor.name} className="w-full h-full object-cover" />
      ) : (
        <User className="w-10 h-10 text-gray-400" />
      )}
    </div>
    
    <h3 className="text-lg font-bold text-gray-900 mb-1">{mentor.name}</h3>
    <p className="text-gray-600 mb-3 text-sm">{mentor.role}</p>

    <div className="flex items-center text-[#004DA4] font-medium mb-4 text-lg pr-3 m-2">
      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 25 25" fill="none">
        <path d="M23.3959 20.8019L20.2965 14.6025C21.311 13.1062 21.9044 11.3022 21.9044 9.36203C21.9044 4.19979 17.7046 0 12.5424 0C7.38013 0 3.18034 4.19979 3.18034 9.36203C3.18034 11.3022 3.77372 13.1063 4.78843 14.6029L1.6886 20.8019C1.57512 21.0291 1.58732 21.2986 1.72065 21.5145C1.85416 21.7304 2.08991 21.862 2.34378 21.862H5.90003L8.03378 24.707C8.17302 24.8924 8.39045 25 8.61972 25C8.92356 25 9.16293 24.8188 9.27489 24.5951L12.2137 18.7176C12.3228 18.7214 12.4323 18.7241 12.5424 18.7241C12.6524 18.7241 12.7619 18.7214 12.871 18.7176L15.8099 24.5951C15.9214 24.8184 16.161 25 16.465 25C16.6941 25 16.9117 24.8924 17.0508 24.707L19.1847 21.862H22.741C22.9948 21.862 23.2306 21.7304 23.3639 21.5145C23.4974 21.2986 23.5096 21.0291 23.3959 20.8019ZM8.49479 22.88L6.85218 20.6902C6.7139 20.5057 6.49684 20.3972 6.26624 20.3972H3.52881L5.80161 15.852C7.09212 17.1917 8.77669 18.1494 10.6671 18.5352L8.49479 22.88ZM4.64518 9.36203C4.64518 5.00755 8.18789 1.46484 12.5424 1.46484C16.8968 1.46484 20.4396 5.00755 20.4396 9.36203C20.4396 13.7165 16.8968 17.2592 12.5424 17.2592C8.18789 17.2592 4.64518 13.7165 4.64518 9.36203ZM18.8183 20.3972C18.5879 20.3972 18.3708 20.5057 18.2324 20.6902L16.59 22.88L14.4175 18.5352C16.3081 18.1492 17.9928 17.1917 19.2833 15.8516L21.5557 20.397H18.8183V20.3972Z" fill="#004DA4"/>
        <path d="M16.2812 10.577L18.3266 8.13563C18.4887 7.94222 18.5398 7.67901 18.4618 7.43906C18.3838 7.19893 18.1877 7.01601 17.943 6.95479L14.8533 6.18193L13.1632 3.48208C13.0293 3.26807 12.7947 3.13818 12.5424 3.13818C12.29 3.13818 12.0554 3.26807 11.9215 3.48208L10.2318 6.18193L7.14229 6.95479C6.89739 7.01601 6.70131 7.19893 6.6233 7.43887C6.54548 7.67901 6.59641 7.94222 6.75853 8.13563L8.80397 10.577L8.58387 13.7541C8.56651 14.0059 8.67981 14.2489 8.88389 14.3973C9.19384 14.6225 9.50912 14.5159 9.58828 14.484L12.5424 13.2935L15.4965 14.4842C15.7305 14.5785 15.9966 14.5457 16.2007 14.3975C16.4049 14.2491 16.5182 14.0061 16.5009 13.7543L16.2812 10.577ZM14.9687 9.86254C14.847 10.0079 14.7864 10.1944 14.7995 10.3834L14.9588 12.6881L12.8163 11.8244C12.5788 11.7287 12.3705 11.7832 12.2687 11.8244L10.1261 12.6881L10.2858 10.3836C10.2988 10.1946 10.2381 10.0079 10.1164 9.86254L8.63289 8.09195L10.8738 7.53138C11.0577 7.48541 11.2164 7.37002 11.3169 7.20942L12.5426 5.25114L13.7684 7.20942C13.8689 7.37002 14.0276 7.48541 14.2115 7.53138L16.4524 8.09195L14.9687 9.86254Z" fill="#004DA4"/>
      </svg>
      <span>{mentor.experience}</span>
    </div>

    <p className="text-gray-700 text-sm mb-6 flex-grow">"{mentor.impact}"</p>

    <div className="w-full">
      <h4 className="font-semibold text-gray-900 mb-3 text-sm">Specialties:</h4>
      <div className="flex flex-wrap justify-center gap-2">
        {mentor.specialties.map((specialty) => (
          <Badge
            key={specialty}
            className="bg-[#B6D7FC] text-black hover:bg-blue-200 px- py-1 text-sm font-bold rounded-full"
          >
            {specialty}
          </Badge>
        ))}
      </div>
    </div>
  </div>
);

const MentorsSection = () => {
  const mentors = [
    { 
      name: "Dr. Deborah Churchman", 
      role: "Director, Learning & Teaching", 
      experience: "30+ Years", 
      impact: "Specialist in student engagement, graduate attributes, and innovative learning strategies. Focused on building universal workplace skills across disciplines.", 
      specialties: ["Student Engagement", "Learning Innovation", "Workplace Skills"],
      image: "/churchman.png"
    },
    { 
      name: "Dr. Murli Viswanathan", 
      role: "Director, IT Programs", 
      experience: "15+ Years", 
      impact: "Subject Matter Expert (Analytics) at Accenture Academy. Former Associate Professor at Carnegie Mellon University with 15 years of teaching experience.", 
      specialties: ["Analytics", "IT Programs", "Professional Education"],
      image: "/murali.png"
    },
    { 
      name: "Dr. Gjoko Muratovski", 
      role: "Provost & Chief Academic Officer", 
      experience: "15+ Years", 
      impact: "Former Director of Digital Futures, Victoria Higher Education State Investment Fund (Australia). International thought leader invited by Stanford, Yale, Oxford, and Forbes Councils.", 
      specialties: ["Innovation Strategy", "Digital Transformation", "Leadership"],
      image: "/gjoko.png"
    },
    
    {
      name: "Dr. Manish Gupta",
      role: "Director, AI Research",
      experience: "12+ Years",
      impact: "Leading expert in AI and machine learning with numerous publications in top-tier journals.",
      specialties: ["Artificial Intelligence", "Machine Learning", "Data Science"],
      image: "/manish.png"
    },
    {
      name: "Dr. Ziggy Zdziarski",
      role: "AI Intelligence Researcher",
      experience: "10+ Years",
      impact: "Expert in digital transformation and innovation strategies, with a focus on enhancing learning experiences through technology.",
      specialties: ["Digital Innovation", "Learning Experience Design", "Technology Integration"],
      image: "/ziggy.png"
    },
    {
      name: "Dr. Kuntal Goswami",
      role: "Facilitator",
      experience: "12+ Years",
      impact: "Leading expert in AI and machine learning with numerous publications in top-tier journals.",
      specialties: ["Artificial Intelligence", "Machine Learning", "Data Science"],
      image: "/kuntal.png"
    },
    
    { 
      name: "Karun Muppasani", 
      role: "Generalist & Facilitator (InternPro)", 
      experience: "10+ Years", 
      impact: "Multidisciplinary academic with expertise in Civil Engineering, Structural Engineering, and Project Management. Passionate mentor bridging theory and practice.", 
      specialties: ["Engineering", "Project Management", "Critical Thinking"],
      image: "/karun.png"
    }
  ];

  // Pagination state for mobile
  const [page, setPage] = useState(0);
  const mentorsPerPage = 2;
  const totalPages = Math.ceil(mentors.length / mentorsPerPage);

  // Get mentors for current page
  const pagedMentors = mentors.slice(page * mentorsPerPage, page * mentorsPerPage + mentorsPerPage);

  return (
    <section id="mentorship" className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-orange-500">Expert Mentors</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
Learn directly from industry leaders working at top tech companies who have successfully guided thousands of students into IT careers.          </p>
        </div>
        
        {/* Mobile: 2 mentors per page with pagination */}
        <div className="block md:hidden mb-12">
          <div className="grid grid-cols-1 gap-6">
            {pagedMentors.map((mentor, index) => (
              <MentorCard key={mentor.name} mentor={mentor} />
            ))}
          </div>
          <div className="flex justify-center mt-6 space-x-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold border transition ${
                  i === page
                    ? "bg-[#004DA4] text-white border-[#004DA4]"
                    : "bg-white text-[#004DA4] border-gray-300 hover:bg-blue-100"
                }`}
                aria-label={`Go to page ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop: show all mentors in grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mentors.map((mentor, index) => (
            <MentorCard key={mentor.name} mentor={mentor} />
          ))}
        </div>

        {/* <div className="flex justify-center">
          <button className="flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[#0058A3] text-white font-semibold transition duration-200 hover:bg-blue-700 shadow-sm">
            <Download className="w-5 h-5" />
            Download Curriculum
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default MentorsSection;