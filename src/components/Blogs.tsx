

// import { Search, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-react';
// import React, { useState } from 'react';
// import Navbar from './Navbar';
// import Footer from './Footer';
// import { Description } from '@radix-ui/react-toast';

// const BlogPostCard = ({ post }: { post: any }) => (
//     <div>
//   <div className="py-6 border-b border-zinc-200">
//     <div className="grid md:grid-cols-12 gap-6 items-center">
//       <div className="md:col-span-8">
//         <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
//           {post.category}
//         </span>
//         <h3 className="text-xl font-bold text-zinc-900 mb-2 leading-tight">
//           {post.title}
//         </h3>
//         <p className="text-zinc-600 mb-4 text-[15px] leading-relaxed">
//           {post.description}
//         </p>
//         <a 
//           href={post.url} 
//           className="font-semibold text-zinc-800 text-sm underline hover:text-blue-600 transition-colors"
//           onClick={(e) => {
//             e.preventDefault();
//             window.location.href = post.url;
//           }}
//         >
//           Read Full Blog &gt;&gt;
//         </a>
//       </div>
//       <div className="md:col-span-4">
//         <div className="w-full aspect-video rounded-lg flex items-center justify-center">
//         <img src={post.image} alt={post.title} className='w-full h-full object-cover rounded-md' />
//         </div>
//       </div>
//     </div>
//   </div>
// </div>
// );

// const BlogPage = () => {
//     const [activeCategory, setActiveCategory] = useState('All');
//     const [currentPage, setCurrentPage] = useState(1);
    
//     const categories = [
//         'All', 'Career', 'Technology', 'Skills Development', 
//         'Industry Insights', 'Learning Tips', 'Data Science'
//     ];

//     const blogPosts = [
//         {
//             category: 'Career',
//             title: 'Top 7 Skills Every Graduate Needs in 2025',
//             description: 'Discover the essential skills that will set you apart in the job market of 2025. From digital fluency to leadership mindset, learn what employers are really looking for.',
//             image: '../blog_1.jpg',
//             url: '/blog/top-skills'
//         },
//         {
//             category: 'Career',
//             title: 'How Short-Term Digital Courses Boost Employability',
//             description: 'Short-term digital courses are designed to cut through the noise. Instead of years of study, they teach you specific skills that employers want right now whether it\'s digital marketing, full-stack web development, or data analytics.',
//             image: '../blog_2.jpg',
//             url: '/blog/short-term-digital-courses'
//         },{
//             category:"Career    ",
//             title: 'The Future of Tech Jobs and Impact of Apple\'s September Event',
//             description: 'Explore how AI is transforming the tech landscape, with a focus on the latest innovations from Apple and their implications for the job market.',
//             image: '../blog_3.jpg',
//             url: '/blog/future-of-tech-jobs'
//         },{
//             category: 'Industry Insights',
//             title: 'Virtual Internships: The New Norm in Professional Experience',
//             description: 'Virtual internships are revolutionizing how students gain professional experience. Learn about their benefits, challenges, and how they\'re shaping the future of work.',
//             image: '../blog_4.jpg',
//             url: '/blog/virtual-internships'
//         },{
//             category: 'Skills Development',
//             title: 'Data Analytics: The Key to Unlocking Business Insights',
//             description: 'Data analytics is more than just numbers; it\'s about uncovering insights that drive business decisions. Discover how mastering data analytics can open doors to exciting career opportunities.',
//             image: '../blog_5.png',
//             url: '/blog/data-analytics'
//         },{
//             category: 'Hiring',
//             title: 'Infosys Q2 Hiring Buzz: 20,000 Freshers Incoming Here\'s What You Need to Know',
//             description: 'Infosys is set to hire 20,000 fresh graduates in Q2 2025. Here\'s what you need to know about this exciting opportunity.',
//             image: '../blog_6.png',
//             url: '/blog/infosys-hiring'
//         }, {
//             category: 'Skills',
//             title: 'Soft Skills vs Hard Skills: What Matters More',
//             description: 'When it comes to building a successful career, one question keeps popping up: What matters more – soft skills or hard skills?',
//             image: '../blog_7.png',
//             url: '/blog/soft-skills-vs-hard-skills'
//         },{
//             category: 'Hiring',
//             title: 'The $100,000 Surprise: What the H-1B Visa Fee Hike Means for Indian Students and U.S. Tech',
//             description: 'The recent hike in H-1B visa fees has sent ripples through the Indian student community aspiring to work in the U.S. tech sector. Here\'s what you need to know about this significant change and its implications.',
//             image: '../blog_8.png',
//             url: '/blog/visa-fee-hike',
//         },{
//             category: 'Learning Tips',
//             title: 'Why 2025 Is the Best Year to Upskill Position Yourself for the Future',
//             description: '2025 is shaping up to be a pivotal year for professionals looking to upskill and stay ahead in their careers. Here\'s why this year presents unique opportunities for growth and development.',
//             image: '../idk.png',
//             url: '/blog/best-year-to-upskill',
//         },{
//             category: 'Technology',
//             title: 'India\'s AI Startup Surge – Opportunities for Students',
//             description: 'India is witnessing a surge in AI startups, creating exciting opportunities for students and young professionals. Here\'s how you can get involved and benefit from this growing trend.',
//             image: '../blog_9.png',
//             url: '/blog/startup-surge',
//         },
//         {
//             category: 'Data Science',
//             title: 'Data Science Simplified: A Beginner\'s Roadmap',
//             description: 'In today\'s data-driven world, knowing how to ask the right questions, analyze, visualize, and make data-backed decisions is what turns information into opportunity. Here\'s your complete roadmap to becoming a data-aware professional.',
//             image: '../blog_12.png',
//             url: '/blog/data-science-roadmap',
//         },{
//             category: 'Career',
//             title: 'Campus Placements 2025: Trends Emerging Now',
//             description: 'Campus placements are evolving rapidly, with new trends emerging that students need to be aware of. From virtual interviews to skill-based assessments, here\'s what you can expect in 2025.',
//             image: '../blog_13.png',
//             url: '/blog/campus-placements-2025',
//         },{
//             category: 'Career',
//             title: 'Building a Career in Cloud Computing: Focus on AWS & Azure',
//             description: 'Cloud adoption is accelerating across industries, creating soaring demand for cloud engineers, architects, and security specialists.  Here\'s how you can build a successful career in cloud computing with a focus on AWS and Azure.',
//             image: '../blog_14.png',
//             url: '/blog/cloud-computing',
//         },{
//             category: 'Hiring',
//             title: 'Google India Hiring News Analysis for Students',
//             description: 'Stay ahead of the curve with our latest hiring news. Discover which top companies are actively recruiting freshers in 2025 and how you can seize these opportunities.',
//             image: '../blog_15.png',
//             url: '/blog/hiring-news-google',
//         },{
//             category: 'Technology',
//             title: 'The Future of Tech Jobs and Impact of Apple\'s September Event',
//             description: 'Explore how AI is transforming the tech landscape, with a focus on the latest innovations from Apple and their implications for the job market.',
//             image: '../blog_16.png',
//             url: '/blog/ai-vs-automation'
//         }

        
        
//     ];

//     // Filter posts based on active category
//     const filteredPosts = activeCategory === 'All' 
//         ? blogPosts 
//         : blogPosts.filter(post => post.category === activeCategory);

//     return (
//         <div className="bg-white">
//             <Navbar></Navbar>

//             <div className="relative h-96 w-11/12 flex justify-center mx-auto my-8 rounded-lg overflow-hidden shadow-lg">
//                 <div className="absolute inset-0 bg-zinc-700">
//                     <img src="../Blogs.png" className="w-11/12 h-full object-cover" alt="Workspace" />
//                 </div>
//                 <div className="absolute inset-0 bg-black/50 flex items-center justify-left">
//                     <div className="text-left text-white p-4">
//                         <h1 className="text-4xl font-bold ">InternPro</h1>
//                         <p className="text-lg mt-1">Real Projects. Real Portfolio</p>
//                         <a href="#blogs-content" className="mt-2 inline-block font-semibold hover:underline" >Read Blogs &gt;</a>
//                     </div>
//                 </div>
//             </div>

//             <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
//                 <div className="max-w-4xl mx-auto text-center mb-12">
//                     <div className="relative w-full max-w-lg mx-auto mb-8">
//                         <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
//                         <input 
//                             type="search" 
//                             placeholder="Search blog"
//                             className="w-full pl-12 pr-4 py-3 bg-zinc-100 border border-zinc-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                     </div>
//                     <h2 className="text-2xl font-bold text-zinc-800 mb-6">
//                         Level up your skills with our insightful <span className="text-orange-500">blogs</span>
//                     </h2>
//                     <div className="flex flex-wrap justify-center gap-2">
//                         {categories.map(category => (
//                             <button 
//                                 key={category}
//                                 onClick={() => setActiveCategory(category)}
//                                 className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
//                                     activeCategory === category 
//                                         ? 'bg-[#0052ac] text-white' 
//                                         : 'bg-white text-zinc-700 border border-zinc-300 hover:bg-zinc-100'
//                                 }`}
//                             >
//                                 {category}
//                             </button>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="max-w-4xl mx-auto" id="blogs-content">
//                     {filteredPosts.map((post, index) => (
//                         <BlogPostCard key={index} post={post} />
//                     ))}
                    
//                     {filteredPosts.length === 0 && (
//                         <div className="text-center py-12">
//                             <p className="text-zinc-600 text-lg">No blogs found for this category.</p>
//                         </div>
//                     )}
//                 </div>
                
//                 <nav className="flex items-center justify-center space-x-2 mt-12">
//                     <button className="p-2 rounded-md hover:bg-zinc-100 text-zinc-500">
//                         <ChevronLeft size={20} />
//                     </button>
//                     {[1, 2, 3, 4, 5].map(page => (
//                         <button 
//                             key={page}
//                             onClick={() => setCurrentPage(page)}
//                             className={`w-9 h-9 text-sm font-semibold rounded-md transition-colors ${
//                                 currentPage === page 
//                                     ? 'bg-[#0052ac] text-white' 
//                                     : 'text-zinc-700 hover:bg-zinc-100'
//                             }`}
//                         >
//                             {page}
//                         </button>
//                     ))}
//                     <span className="px-2 text-zinc-500">...</span>
//                     <button className="w-9 h-9 text-sm font-semibold rounded-md text-zinc-700 hover:bg-zinc-100">24</button>
//                     <button className="p-2 rounded-md hover:bg-zinc-100 text-zinc-500">
//                         <ChevronRight size={20} />
//                     </button>
//                 </nav>
//             </div>
//             <Footer></Footer>
//         </div>
//     );
// };

// export default BlogPage;

import { Search, ChevronLeft, ChevronRight, ChevronsRight } from 'lucide-react';
import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Description } from '@radix-ui/react-toast';


const BlogPostCard = ({ post }: { post: any }) => (
    <div>
  <div className="py-6 border-b border-zinc-200">
    <div className="grid md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-8">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
          {post.category}
        </span>
        <h3 className="text-xl font-bold text-zinc-900 mb-2 leading-tight">
          {post.title}
        </h3>
        <p className="text-zinc-600 mb-4 text-[15px] leading-relaxed">
          {post.description}
        </p>
        <a 
          href={post.url} 
          className="font-semibold text-zinc-800 text-sm underline hover:text-blue-600 transition-colors"
          onClick={(e) => {
            e.preventDefault();
            window.location.href = post.url;
          }}
        >
          Read Full Blog &gt;&gt;
        </a>
      </div>
      <div className="md:col-span-4">
        <div className="w-full aspect-video rounded-lg flex items-center justify-center">
        <img src={post.image} alt={post.title} className='w-full h-full object-cover rounded-md' />
        </div>
      </div>
    </div>
  </div>
</div>
);


const BlogPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 5; // Number of posts per page
    
    const categories = [
        'All', 'Career', 'Technology', 'Skills Development', 
        'Industry Insights', 'Learning Tips', 'Data Science'
    ];


    const blogPosts = [
        {
            category: 'Career',
            title: 'Top 7 Skills Every Graduate Needs in 2025',
            description: 'Discover the essential skills that will set you apart in the job market of 2025. From digital fluency to leadership mindset, learn what employers are really looking for.',
            image: '../blog_1.jpg',
            url: '/blog/top-skills'
        },
        {
            category: 'Career',
            title: 'How Short-Term Digital Courses Boost Employability',
            description: 'Short-term digital courses are designed to cut through the noise. Instead of years of study, they teach you specific skills that employers want right now whether it\'s digital marketing, full-stack web development, or data analytics.',
            image: '../blog_2.jpg',
            url: '/blog/short-term-digital-courses'
        },{
            category:"Career",
            title: 'The Future of Tech Jobs and Impact of Apple\'s September Event',
            description: 'Explore how AI is transforming the tech landscape, with a focus on the latest innovations from Apple and their implications for the job market.',
            image: '../blog_3.jpg',
            url: '/blog/future-of-tech-jobs'
        },{
            category: 'Industry Insights',
            title: 'Virtual Internships: The New Norm in Professional Experience',
            description: 'Virtual internships are revolutionizing how students gain professional experience. Learn about their benefits, challenges, and how they\'re shaping the future of work.',
            image: '../blog_4.jpg',
            url: '/blog/virtual-internships'
        },{
            category: 'Skills Development',
            title: 'Data Analytics: The Key to Unlocking Business Insights',
            description: 'Data analytics is more than just numbers; it\'s about uncovering insights that drive business decisions. Discover how mastering data analytics can open doors to exciting career opportunities.',
            image: '../blog_5.png',
            url: '/blog/data-analytics'
        },{
            category: 'Hiring',
            title: 'Infosys Q2 Hiring Buzz: 20,000 Freshers Incoming Here\'s What You Need to Know',
            description: 'Infosys is set to hire 20,000 fresh graduates in Q2 2025. Here\'s what you need to know about this exciting opportunity.',
            image: '../blog_6.png',
            url: '/blog/infosys-hiring'
        }, {
            category: 'Skills',
            title: 'Soft Skills vs Hard Skills: What Matters More',
            description: 'When it comes to building a successful career, one question keeps popping up: What matters more – soft skills or hard skills?',
            image: '../blog_7.png',
            url: '/blog/soft-skills-vs-hard-skills'
        },{
            category: 'Hiring',
            title: 'The $100,000 Surprise: What the H-1B Visa Fee Hike Means for Indian Students and U.S. Tech',
            description: 'The recent hike in H-1B visa fees has sent ripples through the Indian student community aspiring to work in the U.S. tech sector. Here\'s what you need to know about this significant change and its implications.',
            image: '../blog_8.png',
            url: '/blog/visa-fee-hike',
        },{
            category: 'Learning Tips',
            title: 'Why 2025 Is the Best Year to Upskill Position Yourself for the Future',
            description: '2025 is shaping up to be a pivotal year for professionals looking to upskill and stay ahead in their careers. Here\'s why this year presents unique opportunities for growth and development.',
            image: '../idk.png',
            url: '/blog/best-year-to-upskill',
        },{
            category: 'Technology',
            title: 'India\'s AI Startup Surge – Opportunities for Students',
            description: 'India is witnessing a surge in AI startups, creating exciting opportunities for students and young professionals. Here\'s how you can get involved and benefit from this growing trend.',
            image: '../blog_9.png',
            url: '/blog/startup-surge',
        },
        {
            category: 'Data Science',
            title: 'Data Science Simplified: A Beginner\'s Roadmap',
            description: 'In today\'s data-driven world, knowing how to ask the right questions, analyze, visualize, and make data-backed decisions is what turns information into opportunity. Here\'s your complete roadmap to becoming a data-aware professional.',
            image: '../blog_12.png',
            url: '/blog/data-science-roadmap',
        },{
            category: 'Career',
            title: 'Campus Placements 2025: Trends Emerging Now',
            description: 'Campus placements are evolving rapidly, with new trends emerging that students need to be aware of. From virtual interviews to skill-based assessments, here\'s what you can expect in 2025.',
            image: '../blog_13.png',
            url: '/blog/campus-placements-2025',
        },{
            category: 'Career',
            title: 'Building a Career in Cloud Computing: Focus on AWS & Azure',
            description: 'Cloud adoption is accelerating across industries, creating soaring demand for cloud engineers, architects, and security specialists.  Here\'s how you can build a successful career in cloud computing with a focus on AWS and Azure.',
            image: '../blog_14.png',
            url: '/blog/cloud-computing',
        },{
            category: 'Hiring',
            title: 'Google India Hiring News Analysis for Students',
            description: 'Stay ahead of the curve with our latest hiring news. Discover which top companies are actively recruiting freshers in 2025 and how you can seize these opportunities.',
            image: '../blog_15.png',
            url: '/blog/hiring-news-google',
        },{
            category: 'Technology',
            title: 'AI vs Automation',
            description: 'AI and automation are often used interchangeably, but they represent different concepts. AI refers to machines that can mimic human intelligence, while automation involves using technology to perform tasks without human intervention. Understanding the distinction is crucial as both play significant roles in shaping the future of work and technology.',
            image: '../blog_16.png',
            url: '/blog/ai-vs-automation'
        },
        {
            category: 'Marketing',
            title: 'How Digital Marketing Explodes in Oct–Dec: Why Q4 is the Big Season for Growth',
            description: 'Every marketer knows: the final quarter (October to December) is make-or-break. It’s when shoppers are in full gift-giving mode, budgets get unlocked, and emotional buying peaks. But in 2025, it’s more than just holiday hype — this period is evolving into a digital marketing explosion.',
            image: '../blog_17.jpeg',
            url: '/blog/digital-marketing-explodes'
        },
        {
            category: 'Career',
            title: 'Top 10 Career Mistakes Freshers Make',
            description: 'Starting your career is exciting — but also confusing. You’re full of enthusiasm, ambition, and ideas, yet recruiters often see the same avoidable mistakes that hold freshers back from landing great opportunities.',
            image: '../blog_18.jpg',
            url: '/blog/career-mistakes-freshers'
        },{
            category: 'Technology',
            title: 'Why Full Stack Development is 2025’s Hottest Job',
            description: 'n the ever-evolving world of tech, one role continues to dominate job boards, startup teams, and recruiter wish lists Full Stack Developer.',
            image: '../blog_19.jpeg',
            url: '/blog/hottest-job-in-2025'
        },{
            category: 'New trends',
            title: 'ChatGPT/OpenAI\'s New Release Student Take-aways',
            description:'Today, the team at OpenAI has rolled out major updates in October 2025 — and as a student, you stand to gain in multiple meaningful ways. ',
            image: '../blog_20.jpeg',
            url: '/blog/openai-and-claude-new-release'

        },{
            category: 'Career',
            title: 'Cybersecurity in 2025: Career Roadmap',
            description: 'In a world driven by AI, automation, and cloud computing, cybersecurity has never been more critical. By 2025, global cybercrime costs are expected to hit $10.5 trillion annually, creating an urgent demand for skilled cybersecurity professionals.',
            image: '../Blog_21.jpeg',
            url: '/blog/cybersecurity-2025-roadmap'
        },{
            category: 'career',
            title : 'How InternPro Mimics Real Workplace Projects',
            description: 'InternPro isn’t a typical online internship or classroom course. It’s a hands-on, project-based experience designed to replicate the real-world environment of today’s tech and business workplaces preparing students to perform from day one.',
            image: '../Blog_22.png',
            url: '/blog/internpro-mimics-real-world'
        }
    ];

    // Filter posts based on active category
    const filteredPosts = activeCategory === 'All' 
        ? blogPosts 
        : blogPosts.filter(post => post.category.trim() === activeCategory);

    // Calculate pagination values
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
    const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

    // Change page handler
    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber);
        // Scroll to top of blogs section
        document.getElementById('blogs-content')?.scrollIntoView({ behavior: 'smooth' });
    };

    // Handle category change - reset to page 1
    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
        setCurrentPage(1);
    };

    // Generate page numbers to display
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 5;
        
        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= maxPagesToShow; i++) {
                    pageNumbers.push(i);
                }
            } else if (currentPage >= totalPages - 2) {
                for (let i = totalPages - maxPagesToShow + 1; i <= totalPages; i++) {
                    pageNumbers.push(i);
                }
            } else {
                for (let i = currentPage - 2; i <= currentPage + 2; i++) {
                    pageNumbers.push(i);
                }
            }
        }
        
        return pageNumbers;
    };


    return (
        <div className="bg-white">
            <Navbar></Navbar>


            <div className="relative h-96 w-11/12 flex justify-center mx-auto my-8 rounded-lg overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-zinc-700">
                    <img src="../Blogs.png" className="w-11/12 h-full object-cover" alt="Workspace" />
                </div>
                <div className="absolute inset-0 bg-black/50 flex items-center justify-left">
                    <div className="text-left text-white p-4">
                        <h1 className="text-4xl font-bold ">InternPro</h1>
                        <p className="text-lg mt-1">Real Projects. Real Portfolio</p>
                        <a href="#blogs-content" className="mt-2 inline-block font-semibold hover:underline" >Read Blogs &gt;</a>
                    </div>
                </div>
            </div>


            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <div className="relative w-full max-w-lg mx-auto mb-8">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
                        <input 
                            type="search" 
                            placeholder="Search blog"
                            className="w-full pl-12 pr-4 py-3 bg-zinc-100 border border-zinc-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <h2 className="text-2xl font-bold text-zinc-800 mb-6">
                        Level up your skills with our insightful <span className="text-orange-500">blogs</span>
                    </h2>
                    <div className="flex flex-wrap justify-center gap-2">
                        {categories.map(category => (
                            <button 
                                key={category}
                                onClick={() => handleCategoryChange(category)}
                                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${
                                    activeCategory === category 
                                        ? 'bg-[#0052ac] text-white' 
                                        : 'bg-white text-zinc-700 border border-zinc-300 hover:bg-zinc-100'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>


                <div className="max-w-4xl mx-auto" id="blogs-content">
                    {currentPosts.map((post, index) => (
                        <BlogPostCard key={index} post={post} />
                    ))}
                    
                    {filteredPosts.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-zinc-600 text-lg">No blogs found for this category.</p>
                        </div>
                    )}
                </div>
                
                {filteredPosts.length > 0 && (
                    <nav className="flex items-center justify-center space-x-2 mt-12">
                        <button 
                            className="p-2 rounded-md hover:bg-zinc-100 text-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handlePageChange(currentPage - 1)}
                            disabled={currentPage === 1}
                        >
                            <ChevronLeft size={20} />
                        </button>
                        {getPageNumbers().map(page => (
                            <button 
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`w-9 h-9 text-sm font-semibold rounded-md transition-colors ${
                                    currentPage === page 
                                        ? 'bg-[#0052ac] text-white' 
                                        : 'text-zinc-700 hover:bg-zinc-100'
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                        {totalPages > 5 && currentPage < totalPages - 2 && (
                            <>
                                <span className="px-2 text-zinc-500">...</span>
                                <button 
                                    onClick={() => handlePageChange(totalPages)}
                                    className="w-9 h-9 text-sm font-semibold rounded-md text-zinc-700 hover:bg-zinc-100"
                                >
                                    {totalPages}
                                </button>
                            </>
                        )}
                        <button 
                            className="p-2 rounded-md hover:bg-zinc-100 text-zinc-500 disabled:opacity-50 disabled:cursor-not-allowed"
                            onClick={() => handlePageChange(currentPage + 1)}
                            disabled={currentPage === totalPages}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </nav>
                )}
            </div>
            <Footer></Footer>
        </div>
    );
};


export default BlogPage;
