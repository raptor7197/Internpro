import { useState } from 'react';
import { Plus, Minus, ArrowDown, ArrowUp } from 'lucide-react';
import { cn } from "@/lib/utils"; 
import Navbar from './Navbar';
import Footer from './Footer';

// --- Custom Accordion Item Component ---
// This is created specifically to match the design in the "Join Us" section.
const CustomAccordionItem = ({ title, content, isOpen, onToggle }: { title: string; content: string; isOpen: boolean; onToggle: () => void; }) => (
  <div className="border-b border-zinc-200 py-4">
    <button onClick={onToggle} className="w-full flex items-center text-left gap-4">
      {isOpen ? <Minus size={20} className="text-blue-600 flex-shrink-0" /> : <Plus size={20} className="text-blue-600 flex-shrink-0" />}
      <h4 className="font-semibold text-zinc-800 text-lg">{title}</h4>
    </button>
    {isOpen && (
      <div className="pl-9 pt-2">
        <p className="text-zinc-600 leading-relaxed">{content}</p>
      </div>
    )}
  </div>
);

const AboutAiatPage = () => {
  const [openAccordion, setOpenAccordion] = useState<string | null>('vision');
  const [showMore, setShowMore] = useState(false);

  const handleAccordionToggle = (id: string) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };
  
  const accordionItems = [
    { id: 'vision', title: 'Our Vision', content: 'To be the leading independent higher education provider in the field of advanced technologies and their applications, producing graduates renowned for their ability to innovate and transform industry through outstanding knowledge and leadership.' },
    { id: 'mission', title: 'Our Mission', content: 'Our mission is to deliver high-quality, accessible education and training in advanced technologies to a diverse student body.' },
    { id: 'goals', title: 'Our Goals', content: 'Our goals include fostering a dynamic learning environment, promoting research and innovation, and building strong industry partnerships.' },
  ];

  const whyStudyText = `
Our Australian campus is located in the heart of Adelaide, a vibrant city consistently ranked among the world’s most liveable by The Economist. This dynamic setting offers students an exceptional quality of life, blending a thriving arts scene, diverse cultural experiences, and a welcoming community.

Our classes are designed to foster meaningful learning experiences, with small group sizes that encourage interaction, collaboration, and active engagement. Each student benefits from highly personalised study support tailored to their academic and professional goals. Additionally, students have access to a dedicated librarian, who provides expert guidance and resources to enhance their learning journey.

At AIAT, we are committed to ensuring a supportive and enriching educational environment for all our students, regardless of their background, nationality, or life experience. We actively embrace diversity, fostering an inclusive community where individuals from all walks of life can thrive. By celebrating cultural differences and promoting mutual respect, we aim to prepare our students for a globally connected world while enriching their educational journey with diverse perspectives and experiences.
`;

  return (
    <div className="bg-white">
      <Navbar />
      <div className="w-11/12 flex container mt-7 h-64 md:h-96 ">
         <img src="../About_us.png" alt="Students collaborating at AIAT" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 space-y-20">
        
        <section className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold text-zinc-900">Why Study at AIAT</h2>
          </div>
          <div className="md:col-span-8">
            <p
              className={`text-zinc-600 leading-relaxed text-lg mb-4 transition-all duration-500 ${
                showMore ? "max-h-full" : "max-h-24 overflow-hidden"
              }`}
            >
              {whyStudyText}
            </p>
            <button 
              onClick={() => setShowMore(!showMore)}
              className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800 transition-colors"
            >
              <span>{showMore ? "Read Less" : "Read More"}</span>
              {showMore ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
            </button>
          </div>
        </section>

        <section>
          <h2 className="text-4xl font-bold text-zinc-900 mb-8">What makes AIAT Unique</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-[#0052ac] text-white p-6 rounded-lg shadow-sm">
              <p className="text-xs font-semibold opacity-80 mb-2">AIAT</p>
              <h3 className="font-bold mb-3">Focus on Technology and Innovation</h3>
              <p className="text-lg opacity-90 leading-relaxed">
                By focusing on technology and innovation, AIAT prepares its students to be leaders in the ever-evolving technological landscape. They are equipped with the knowledge, skills, and mindset to drive innovation and contribute to the advancement of technology.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-slate-50 p-6 rounded-lg shadow-sm">
              <p className="text-xs font-semibold text-zinc-500 mb-2">AIAT</p>
              <h3 className="font-bold text-zinc-900 mb-3">Diverse Learning Options</h3>
              <p className="text-lg text-zinc-600 leading-relaxed">
                AIAT empowers students to choose the path that best suits their individual needs and aspirations. Whether you’re looking for a traditional degree, flexible online learning, or specialised executive education, AIAT has something to offer.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-slate-50 p-6 rounded-lg shadow-sm">
              <p className="text-xs font-semibold text-zinc-500 mb-2">AIAT</p>
              <h3 className="font-bold text-zinc-900 mb-3">Student Support and Well-being</h3>
              <p className="text-lg text-zinc-600 leading-relaxed">
                AIAT ensures that students have the resources and support they need to succeed academically and personally. This includes providing personalized support, fostering a supportive campus environment, and offering additional support for international students.
              </p>
            </div>
          </div>
        </section>

        {/* --- JOIN US SECTION --- */}
        <section className="grid md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4">
            <h2 className="text-3xl font-bold text-zinc-900">Join Us</h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-zinc-600 text-lg leading-relaxed mb-8">
              We think, live and breathe technology, transformation and innovation education. As a student you will be immersed in this culture, rub shoulders with industry innovators and academic experts. You will be treated with respect as an individual not a number and provided with the support you need to flourish. As a student you will work with colleagues from all over the world bringing different perspectives and approaches to your learning journey. You will live in the beautiful city of Adelaide with its myriad of festivals celebrating culture, art, food and music.
            </p>
            <div>
              {accordionItems.map(item => (
                <CustomAccordionItem 
                  key={item.id}
                  title={item.title}
                  content={item.content}
                  isOpen={openAccordion === item.id}
                  onToggle={() => handleAccordionToggle(item.id)}
                />
              ))}
            </div>
          </div>
        </section>

      </div>
      <Footer></Footer>
    </div>
  );
};

export default AboutAiatPage;
