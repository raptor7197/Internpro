import { Facebook, Instagram, Linkedin, Twitter ,MessageCircle } from "lucide-react";


const Footer = () => {
  const locations = [
    {
      title: "Australian Campus (Adelaide)",
      lines: [
        "AIAT",
        "Level 9 East",
        "50 Grenfell street",
        "Adelaide, SA 5000",
        "Australia",
      ],
    },
    {
      title: "International Office (London)",
      lines: [
        "AIAT / Mind Makers",
        "71-75 Shelton St",
        "London WC2H 7JQ",
        "United Kingdom",
      ],
    },
    {
      title: "International Office (Shanghai)",
      lines: [
        "AIAT / Mind Makers",
        "3/F, 819 West Nanjing Rd",
        "Jing'an District",
        "200000 Shanghai",
        "China",
      ],
    },
    {
      title: "International Office (Hyderabad)",
      lines: [
        "SSR Higher Education PVT LTD (AIAT)",
        "7-24/3 ST No.8,SS Nagar.",
        "Habsiguda Hyderabad",
        "500007 Telangana",
        "India",
      ],
    },
    {
      title: "Enquiries",
      lines: ["", "digitalhub@aiat.edu.au", "", "+91 96425 95959"],
    },
  ];

  const socialLinks = [
    { icon: <Facebook strokeWidth={2} absoluteStrokeWidth  />, href: "https://m.facebook.com/aiatindia/", label: "Facebook" },
    { icon: <Instagram strokeWidth={2} absoluteStrokeWidth />, href:"https://www.instagram.com/aiatindia", label: "Instagram" },
    { icon: <Linkedin strokeWidth={2} absoluteStrokeWidth />, href: "https://www.linkedin.com/company/aiat-india/", label: "LinkedIn" },
    { icon: <Twitter />, href: "https://x.com/AiatIndia", label: "X (Twitter)" },
  //  { icon: <WhatsAppIcon />, href: "#", label: "WhatsApp" },
  ];

  return (
    <footer className="bg-[#0076C4] text-white font-sans">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-6 lg:gap-x-8 lg:gap-y-10 text-center md:text-left">
          {locations.map((location, index) => (
            <div key={index}>
              <h3 className="font-bold text-sm md:text-base mb-2 md:mb-4 leading-tight">
                {location.title}
              </h3>
              <div className="space-y-0.5 md:space-y-1 text-white/90 text-xs md:text-sm">
                {location.lines.map((line, lineIndex) => (
                  <p key={lineIndex}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-2 md:gap-3 my-6 md:my-10">
          {socialLinks.map((social, index) => (
            <a
              key={index}
              href={social.href}
              className="w-7 h-7 md:w-9 md:h-9 flex items-center justify-center border border-white rounded-full p-2 transition-colors duration-300 hover:bg-white hover:text-[#0076C4]"
              aria-label={`Follow us on ${social.label}`}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <hr className="border-t border-white/50" />

        <div className="text-center mt-4 md:mt-8">
          <p className="text-xs md:text-sm text-white/90 leading-relaxed">
            © SSR Higher Education PVT LTD T/A Australian Institute of Advanced
            Technologies 2025
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
