import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

// --- Helper Components & Icons ---

// Icon for course duration
const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-3-5.197M15 21a9 9 0 00-9-9" />
    </svg>
);

const HeroSection = () => (
   <div className="bg-[#F5F7FA] overflow-hidden m-5 rounded-2xl">
  <div className="max-w-7xl mx-auto py-12">
    {/* Mobile Layout */}
    <div className="md:hidden">
      {/* Text Content */}
      <div className="text-center mb-8">
        <h2 className="text-3xl tracking-tight font-extrabold text-gray-900">
          <span className="block">What do you want to</span>{' '}
          <span className="block text-[#0058A3]">learn?</span>
        </h2>
        <p className="mt-4 text-base text-gray-500">
          Grow your skill with the most reliable online courses and certifications
        </p>
      </div>

      {/* Search Input */}
      <div className="mb-8">
        <div className="flex rounded-md shadow-sm justify-center">
          <input
            type="text"
            name="course_search"
            id="course_search"
            className="focus:ring-blue-500 focus:border-blue-500 block w-full rounded-l-md pl-4 text-sm border border-gray-300"
            placeholder="Search Course"
          />
          <button className="inline-flex items-center px-4 py-3 border border-transparent text-sm font-medium rounded-r-md text-white bg-[#0058A3] hover:bg-blue-600 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-blue-500">
            Search
          </button>
        </div>
      </div>

      {/* Illustrations Side by Side */}
      <div className="flex justify-center items-center space-x-4">
        <img
          className="h-32 w-auto max-w-[120px]"
          src="courses_left.png"
          alt="Student learning illustration"
        />
        <img
          className="h-32 w-auto max-w-[120px]"
          src="courses_right.png"
          alt="Student learning illustration"
        />
      </div>
    </div>

    {/* Desktop Layout */}
    <div className="hidden md:flex flex-row items-center justify-between space-y-0">
      {/* Left Illustration */}
      <div className="flex justify-start w-1/3">
        <img
          className="h-98 w-auto max-w-sm"
          src="courses_left.png"
          alt="Student learning illustration"
        />
      </div>

      {/* Center Text Content */}
      <div className="text-center w-2/3">
        <h2 className="text-4xl tracking-tight font-extrabold text-gray-900">
          <span className="block xl:inline">What do you want to</span>{' '}
          <span className="block text-[#0058A3] xl:inline">learn?</span>
        </h2>
        <p className="mt-4 text-base text-gray-500">
          Grow your skill with the most reliable online courses and certifications
        </p>

        {/* Search Input */}
        <div className="mt-6">
          <div className="flex rounded-md shadow-sm justify-center">
            <input
              type="text"
              name="course_search"
              id="course_search"
              className="focus:ring-blue-500 focus:border-blue-500 block w-64 lg:w-72 rounded-l-md pl-4 text-sm border border-gray-300"
              placeholder="Search Course"
            />
            <button className="inline-flex items-center px-4 py-3 border border-transparent text-lg font-medium rounded-r-md text-white bg-[#0058A3] hover:bg-blue-600 focus:outline-none focus:ring-1 focus:ring-offset-2 focus:ring-blue-500">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="flex justify-end w-1/3">
        <img
          className="h-98 w-auto max-w-sm"
          src="courses_right.png"
          alt="Student learning illustration"
        />
      </div>
    </div>
  </div>
</div>

);


const courseData = [
    {
        category: 'Beginner',
        title: 'Intern Pro (Basic)',
        description: 'InternPro Offers An Immersive Internship Simulation Designed To Help Students Understand The Dynamics Of Today\'s Work Environments. The Program Recreates Real-World Professional Settings.',
        duration: '120 Days',
        level: 'Freshers',
        redirectUrl: '/courses/internpro'
    },
    {
        category: 'Beginner',
        title: 'Intro to Programming',
        description: 'Welcome to this comprehensive course, designed to guide you through the fundamentals of programming and empower you to create real-world applications.',
        duration: '30 Days',
        level: 'Intermediate',
        redirectUrl: 'https://digitalhub.aiat.co.in/course/introduction-to-programming'
    },
    {
        category: 'Beginner',
        title: 'Basics of Networking',
        description: 'This comprehensive program is designed to equip you with fundamental knowledge and practical skills in networking. Begin with Networking Fundamentals, where you will grasp essential concepts such as network types, topologies, and protocols, along with fundamental security measures.',
        duration: '30 Days',
        level: 'Freshers',
        redirectUrl: 'https://digitalhub.aiat.co.in/course/basics-of-networking'
    },
    {
        category: 'Beginner',
        title: 'ChatGPT for Business Leaders',
        description: 'This self-paced online course is designed specifically for busy business leaders who want to leverage ChatGPT to enhance their decision-making, streamline their work processes, and improve communication within their organizations.',
        duration: '30 Days',
        level: 'Freshers',
        redirectUrl: 'https://digitalhub.aiat.co.in/course/chatgpt-for-business-leaders'
    },
    {
        category: 'Beginner',
        title: 'Introduction to Data Analytics',
        description: 'This self-paced, online course is designed for beginners who want to gain a foundational understanding of data analytics. Over the span of four weeks, you will explore key concepts and techniques used in data analysis, from understanding basic data types to using popular tools for analysis. ',
        duration: '30 Days',
        level: 'Freshers',
        redirectUrl: 'https://digitalhub.aiat.co.in/course/introduction-to-data-analytics'
    },
    {
        category: 'Beginner',
        title: 'Introduction to Cloud Computing ',
        description: 'In the self-paced course "Introduction to Cloud Computing you are going to gain foundational knowledge of cloud computing over four weeks. Designed for beginners, it covers essential services, deployment models, and benefits, showing how cloud technology can transform business operations.',
        duration: '30 Days',
        level: 'Freshers',
        redirectUrl: 'https://digitalhub.aiat.co.in/course/introduction-cloud-computing'
    },{
      category: 'Beginner',
      title: 'Introduction to Databases ',
      description: 'This self-paced, online course is designed for beginners who want to gain a foundational understanding of cybersecurity. Over the span of four weeks, you will explore key concepts and techniques used in cybersecurity, from understanding basic cybersecurity concepts to using popular tools for analysis. ',
      duration: '30 Days',
      level: 'Freshers',
      redirectUrl: 'https://digitalhub.aiat.co.in/course/introduction-to-databases' 
    },
    {
      category: 'Beginner',
      title: 'Introduction to IT Support',
      description: 'The "Introduction to IT Support" course provides beginners with a comprehensive understanding of IT support fundamentals, including the role of IT support in organizations, common technical issues, troubleshooting techniques, and the importance of customer service. ',
      duration: '30 Days',
      level: 'Freshers',
      redirectUrl: 'https://digitalhub.aiat.co.in/course/introduction-to-it-support'
    }
];

const CourseCard = ({ course }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-black flex flex-col p-3  ">
        <img className="h-48 w-full object-cover rounded-lg" src="./courses_icon.png" alt="Course" />
        <div className="p-4 flex-grow flex flex-col">
            <p className="text-lg font-normal text-[#0058A3]">{course.category}</p>
            <h3 className="mt-1 text-xl font-bold text-gray-900">{course.title}</h3>
            <p className="mt-2 text-gray-600 text-sm flex-grow">{course.description}</p>
            <div className="mt-6 flex justify-between items-center">
                <div className="flex items-center text-sm text-gray-500">
                    <div className="flex items-center">
                        <ClockIcon  />
                        <span className=''>{course.duration}</span>
                    </div>
                    <div className="flex items-center ml-4">
                        <UsersIcon />
                        <span>{course.level}</span>
                    </div>
                </div>
                <a href={course.redirectUrl} className="inline-block bg-[#0058A3] text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700">View More</a>
            </div>
        </div>
    </div>
);

const Pagination = () => (
    <div className="flex justify-center items-center space-x-1 my-8">
        <a href="#" className="px-3 py-2 text-gray-500 bg-white rounded-md hover:bg-gray-100">
            &lt;
        </a>
        <a href="#" className="px-3 py-2 text-white bg-blue-600 rounded-md">1</a>
        <a href="#" className="px-3 py-2 text-gray-700 bg-white rounded-md hover:bg-gray-100">2</a>
        <a href="#" className="px-3 py-2 text-gray-700 bg-white rounded-md hover:bg-gray-100">3</a>
        <span className="px-3 py-2 text-gray-700">...</span>
        <a href="#" className="px-3 py-2 text-gray-700 bg-white rounded-md hover:bg-gray-100">14</a>
        <a href="#" className="px-3 py-2 text-gray-500 bg-white rounded-md hover:bg-gray-100">
            &gt;
        </a>
    </div>
);


const CoursesSection = () => (
    <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold text-center text-gray-900 mb-12">Courses We Offer</h2>
            <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {courseData.map((course, index) => (
                    <CourseCard key={index} course={course} />
                ))}
            </div>
            {/* <Pagination /> */}
                {/* Pagination is implememnted here  */}
        </div>
    </div>
);


const ConversationSection = () => (
    <div className="bg-gradient-to-b from-[#FF5D2F] to-[#FF870F]
py-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative w-10/12 m-5">
        <div className="absolute top-0 right-0 -mr-20 mt-10 w-64 h-64 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-48 h-48 bg-white opacity-10 rounded-full"></div>
        <div className="max-w-2xl mx-auto text-center relative z-10">
            <h2 className="text-3xl font-extrabold text-white">Are you ready for a more great Conversation?</h2>
            <div className="mt-8 flex justify-center">
                 <form className="w-full max-w-md flex">
                    <input type="email" placeholder="Type Your Email ID" className="w-full px-5 py-3 rounded-l-md border-0 focus:ring-2 focus:ring-orange-300" />
                    <button type="submit" className="px-6 py-3 bg-blue-800 text-white font-semibold rounded-r-md hover:bg-blue-900">Subscribe</button>
                </form>
            </div>
        </div>
    </div>
);


const CoursesPage = () => {
    return (
        <div className="bg-gray-100">
            <HeroSection />
            <CoursesSection />
            {/* <ConversationSection /> */}
        </div>
    );
};


// --- Main App Component ---

export default function App() {
  return (
    <>
      <Navbar />
      <CoursesPage />
      <Footer />
    </>
  );
}
