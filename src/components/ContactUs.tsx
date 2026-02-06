import { ArrowRight, ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';

// A small component for the decorative dot grid
const DotGrid = () => (
  <div className="grid grid-cols-6 gap-2 w-fit">
    {Array.from({ length: 24 }).map((_, i) => (
      <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
    ))}
    {Array.from({ length: 24 }).map((_, i) => (
      <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
    ))}
  </div>
);

const ContactUsPage = () => {
  return (
    
    <div className="bg-white text-zinc-800 font-sans">
        <Navbar/>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <nav className="mb-8 text-sm text-zinc-500 flex items-center">
          <span>Home</span>
          <ChevronRight size={16} className="mx-1" />
          <span className="font-semibold text-zinc-700">Contact Us</span>
        </nav>

        {/* <div className="border border-blue-200 rounded-2xl p-6 md:p-10 mb-20">
          <div className="grid md:grid-cols-2 gap-12 items-center"> */}
            
            {/* <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-8 leading-tight">
                Have Any Questions! <br /> Send a Message
              </h1>
              <form action="#" method="POST" className="space-y-6">
                <div>
                  <label htmlFor="full-name" className="block text-sm font-medium text-zinc-700 mb-1">Full Name</label>
                  <input type="text" id="full-name" className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-1">Email</label>
                  <input type="email" id="email" className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-zinc-700 mb-1">Phone Number</label>
                  <input type="tel" id="phone" className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-1">Message</label>
                  <textarea id="message" rows={5} className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
                <button type="submit" className="flex items-center justify-between w-full max-w-[200px] text-left px-6 py-3 border border-zinc-300 rounded-full font-semibold text-zinc-800 hover:bg-zinc-100 transition-colors">
                  <span>Send Message</span>
                  <div className="w-8 h-8 flex items-center justify-center bg-[#0052ac] rounded-full">
                    <ArrowRight size={18} className="text-white" />
                  </div>
                </button>
              </form>
            </div> */}

            {/* <div className="relative flex justify-center items-start h-full">
              <div className="absolute top-0 right-100 z-0">
                  <DotGrid />
              </div>
              <img 
                src="../login_2.png"
                alt="Login" 
                className="relative z-10 w-full max-w-md rounded-lg object-cover top-32"
              />
            </div> */}
          {/* </div>
        </div> */}

        <div className="mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-zinc-900">Get In Touch</h2>
              <p className="text-zinc-600 leading-relaxed">Have a question or need support? Reach out, and our team will be glad to assist you</p>
              <div>
                <p><strong>Email :</strong> digitalhub@aiat.edu.au</p>
                <p><strong>Phone :</strong> +91 96425 95959</p>
              </div>
              <div>
                <h3 className="font-bold mb-1">Social Media</h3>
                <a href="#" className="text-zinc-600 hover:text-blue-600">Facebook</a>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-semibold text-zinc-500 text-sm tracking-wider mb-2">ADELAIDE</p>
                <h3 className="font-bold text-lg mb-2">Australian Campus</h3>
                <p className="text-zinc-600 leading-relaxed">AIAT<br/>Level 9 East<br/>50 Grenfell Street<br/>Adelaide, SA 5000<br/>Australia</p>
              </div>
              <div>
                 <p className="font-semibold text-zinc-500 text-sm tracking-wider mb-2">ADELAIDE</p> {/* As per image */}
                <h3 className="font-bold text-lg mb-2">UK Office</h3>
                <p className="text-zinc-600 leading-relaxed">AIAT/ Mind Markers<br/>71/75 Shelton St<br/>London WC2H 7JQ<br/>United Kingdom</p>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-semibold text-zinc-500 text-sm tracking-wider mb-2">SHANGHAI</p>
                <h3 className="font-bold text-lg mb-2">China Office</h3>
                <p className="text-zinc-600 leading-relaxed">AIAT/ Mind Markers<br/>3/F, 819 West Nanjing Rd<br/>Jing'an District<br/>200000 Shanghai<br/>China</p>
              </div>
              <div>
                <p className="font-semibold text-zinc-500 text-sm tracking-wider mb-2">SHANGHAI</p> {/* As per image */}
                <h3 className="font-bold text-lg mb-2">Indian Office</h3>
                <p className="text-zinc-600 leading-relaxed">SSR Higher education PVT LTD<br/>7-24/3 ST.No:8, SS Nagar<br/>Habsiguda Hyderabad<br/>500007 Telangana<br/>India</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0052ac] text-white rounded-2xl p-10 md:p-14 text-center">
          <h2 className="text-3xl font-bold mb-4">Learn, Grow & Step Into Your Dream Career with <span className="text-amber-400">AIAT!</span></h2>
          <p className="max-w-3xl mx-auto text-white/80 mb-8">From hands-on training to career guidance, we prepare you for every step of the journey.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto">
            {/* <input 
              type="email" 
              placeholder="Enter your Email ID"
              className="w-full bg-white/20 border border-white/40 rounded-full px-6 py-3 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
            /> */}
            <a href="https://digitalhub.aiat.co.in/signup">
              <button className="flex items-center justify-between w-full sm:w-auto text-left px-6 py-3 bg-white text-[#0052ac] rounded-full font-bold hover:bg-zinc-200 transition-colors flex-shrink-0">
              <span>Join With Us</span>
              <div className="w-8 h-8 flex items-center justify-center bg-[#0052ac] rounded-full ml-4">
                <ArrowRight size={18} className="text-white" />
              </div>
            </button>
            </a>
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  );
};

export default ContactUsPage;