import React, { useState } from 'react';

type NavLink = {
  href: string;
  label: string;
  isCurrent?: boolean; 
  hasDropdown?: boolean;
};

const navLinks: NavLink[] = [
  { href: '/', label: 'Home', isCurrent: true },
    { href: 'https://digitalhub.aiat.co.in', label: 'DigitalHub' },

  // { href: 'https://digitalhub.aiat.co.in/course/internpro', label: 'Courses' },
  // { href: '/features', label: 'Features', hasDropdown: true },
  {href: '/courses', label: 'Courses'},
  { href: '/blogs', label: 'Blogs' },
  { href: '/about-us', label: 'About Us' },
  { href: '/contact-us', label: 'Contact Us' },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <header className="bg-white w-full border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex justify-between items-center">
          
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="text-center">
              <a href="/">

              <img src="../../logo.png" alt="AIAT Logo" className='w-64 h-auto mx-auto' />
              </a>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                className={`text-base transition-colors duration-300 flex items-center
                  ${link.isCurrent ? 'text-[#0058A3] font-medium' : 'text-gray-500 hover:text-[#0058A3]'}`
                }
              >
                {link.label}
                {link.hasDropdown && (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </a>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-4">
            <a href="https://digitalhub.aiat.co.in/?msg=not-logged-in">
              <button className="text-[#0058A3] border border-blue-600 rounded-md py-2 px-8  hover:bg-blue-100 transition-colors duration-300 text-sm font-medium">
              Sign In
            </button>
            </a>
            <a href="https://digitalhub.aiat.co.in/signup">
              <button className="bg-[#0058A3] border-blue-[#0058A3] text-white rounded-md py-2 px-8 hover:bg-[#0058A3] transition-colors duration-300 text-sm font-medium">
              Sign Up
            </button>
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              aria-label="Open main menu"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-2 pb-3">
            {navLinks.map((link) => (
              <a 
          key={link.label} 
          href={link.href}
          className={`block px-3 py-2 rounded-md text-base font-medium focus:text-[#0058A3] active:text-[#0058A3]
            ${link.isCurrent ? 'bg-blue-50 text-[#0058A3]' : 'text-gray-600 hover:bg-gray-50 hover:text-[#0058A3]'}`
          }
              >
          {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <button className="w-full text-[#0058A3] border border-[#0058A3] rounded-md py-2 px-6 hover:bg-blue-50 focus:text-[#0058A3] active:text-[#0058A3] transition-colors duration-300 mb-2">
          Sign In
              </button>
              <button className="w-full bg-[#0058A3] text-white rounded-md py-2 px-6 hover:bg-[#0058A3]/90 focus:bg-[#0058A3]/90 active:bg-[#0058A3]/90 transition-colors duration-300">
          Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
