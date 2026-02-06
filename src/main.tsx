import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './App.tsx'
import Index from './pages/Index'
import NotFound from './pages/NotFound'
import './index.css'
import LoginModal from './components/Login.tsx'
import ContactUsPage from './components/ContactUs.tsx'
import BlogPage from './components/Blogs.tsx'
import AboutUs from './components/AboutUs.tsx'
import Blog1 from './components/blogs/Top-skills.tsx'
import Blog2 from './components/blogs/Digital-courses.tsx'
import Blog3 from './components/blogs/Apple-September.tsx'
import Blog4 from './components/blogs/Virtual-Internships.tsx'
import Blog5 from './components/blogs/Data-Analytics.tsx'
import Blog6 from './components/blogs/Infosys-hiring.tsx'
import Blog7 from './components/blogs/Soft-skills-vs-Hard-Skills.tsx'
import Blog8 from './components/blogs/US-visa-effect.tsx'
import Blog9 from './components/blogs/best-year-to-upskill.tsx'
import Blog10 from './components/blogs/Data-Science-Roadmap.tsx'
import Blog11 from './components/blogs/startup-surge.tsx'
import Blog12 from './components/blogs/campus-placements-trends.tsx'
import Blog14 from './components/blogs/cloud-computing.tsx'
import Blog15 from './components/blogs/hiring-news-google.tsx'
import Courses from './components/Courses.tsx'
import Internpro from './components/courses/Internpro.tsx'
import Blog16 from './components/blogs/ai-vs-automation.tsx'
import Blog17 from './components/blogs/digital-marketing-explodes.tsx'
import Blog18 from './components/blogs/career-mistakes-freshers.tsx'
import Blog19 from './components/blogs/hottest-job-in-2025.tsx'
import Blog20 from './components/blogs/new-in-ai.tsx'
import Blog21 from './components/blogs/cybersecurity-2025-roadmap.tsx'
import Blog22 from './components/blogs/internpro-mimics-real-world.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Index /> },
      { path: 'login', element: <LoginModal /> },
      { path: '*', element: <NotFound /> },
      { path: 'contact-us', element: <ContactUsPage /> },
      { path: 'blogs', element: <BlogPage /> },
      { path: 'about-us', element: <AboutUs /> },
      { path: 'courses', element: <Courses /> },
      { path: 'blog/top-skills', element: <Blog1 /> },
      { path: 'blog/short-term-digital-courses', element: <Blog2 /> },
      { path: 'blog/future-of-tech-jobs', element: <Blog3 /> },
      { path: 'blog/virtual-internships', element: <Blog4 /> },
      { path: 'blog/data-analytics', element: <Blog5 /> },
      { path: 'blog/infosys-hiring', element: <Blog6 /> },
      { path: 'blog/soft-skills-vs-hard-skills', element: <Blog7 /> },
      { path: 'blog/visa-fee-hike', element: <Blog8 /> },
      { path: 'blog/best-year-to-upskill', element: <Blog9 /> },
      { path: 'blog/data-science-roadmap', element: <Blog10 /> },
      { path: 'blog/startup-surge', element: <Blog11 /> },
      { path: 'blog/campus-placements-2025', element: <Blog12 /> },
      { path: 'blog/cloud-computing', element: <Blog14 /> },
      { path: 'blog/hiring-news-google', element: <Blog15 /> },
      { path: 'courses/internpro', element: <Internpro /> },
      { path: 'blog/ai-vs-automation', element: <Blog16 /> },
      { path: 'blog/digital-marketing-explodes', element: <Blog17 /> },
      { path: 'blog/career-mistakes-freshers', element: <Blog18 /> },
      { path: 'blog/hottest-job-in-2025', element: <Blog19 /> },
      { path: 'blog/openai-and-claude-new-release', element: <Blog20 /> },
      { path: 'blog/cybersecurity-2025-roadmap', element: <Blog21 /> },
      { path: 'blog/internpro-mimics-real-world', element: <Blog22 /> }

    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
