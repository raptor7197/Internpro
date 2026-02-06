import { X } from 'lucide-react';
import Navbar from './Navbar';
import Footer from './Footer';



const LoginModal = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log("Form submitted");
  };

  return (
    // Backdrop: A semi-transparent background that covers the screen
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      
      {/* Modal Container: The main white box */}
      <div className="relative w-full max-w-4xl bg-white rounded-lg shadow-xl overflow-hidden">
        
        {/* Close Button */}
        <button 
          className="absolute top-3 right-3 z-20 p-1.5 rounded-full text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800 transition-colors"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Responsive Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2">

          {/* --- Left Column: Image --- */}
          <div className="hidden md:block relative">
            
              <img 
                src="../login.png" 
                alt="Person working on a laptop" 
                className="w-full h-full object-cover"
              />
          
            <div className="w-full h-full bg-zinc-200 flex items-center justify-center">
               <span className="text-zinc-500">Image Placeholder</span>
            </div>
          </div>

          {/* --- Right Column: Form --- */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <h2 className="text-xl font-bold text-zinc-900 mb-6">
              Login or sign up to start learning
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-zinc-800 mb-1">
                  What's your Name?
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-zinc-800 mb-1">
                  What's your E-mail?
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>

              {/* Phone Number Field */}
              <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-zinc-800 mb-1">
                  What's your Phone Number?
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2.5 border border-zinc-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  required
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-[#0052ac] text-white font-bold py-3 rounded-md transition-transform duration-200 hover:bg-[#004a99] active:scale-95"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;