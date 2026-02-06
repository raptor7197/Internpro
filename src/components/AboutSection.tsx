"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Target,
  Award,
  Heart,
  Lightbulb,
  Rocket,
} from "lucide-react";

const AboutSection = () => {
  const founders = [
    {
      name: "Dr. Arjun Mehta",
      role: "Co-Founder & CEO",
      background: "Ex-Google AI, Stanford PhD",
      image: "/api/placeholder/120/120",
    },
    {
      name: "Kavitha Nair",
      role: "Co-Founder & CTO",
      background: "Ex-Microsoft, MIT Graduate",
      image: "/api/placeholder/120/120",
    },
    {
      name: "Rohit Sharma",
      role: "Head of Education",
      background: "Ex-Amazon, IIT Delhi",
      image: "/api/placeholder/120/120",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "We focus on real-world outcomes that empower learners with future-ready skills.",
    },
    {
      icon: Heart,
      title: "Student-Centric",
      description: "Every initiative is tailored with the learner’s success and growth at its core.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We uphold the highest standards in education, mentorship, and technology.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We evolve constantly to stay ahead in AI, tech, and industry relevance.",
    },
  ];

  const achievements = [
    { number: "2019", label: "Founded" },
    { number: "2,100+", label: "Students Trained" },
    { number: "87%", label: "Placement Success" },
    { number: "35+", label: "Industry Collaborators" },
  ];

  return (
    <section className="py-20 px-4 bg-[#5593f7] text-white">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-4xl lg:text-5xl font-extrabold mb-6">
            About{" "}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              InternPro / AIAT
            </span>
          </h2>
          <p className="text-lg sm:text-xl max-w-6xl mx-auto text-white/90">
            Built from passion, backed by experience, and focused on changing lives through AI education.
            AIAT began with a vision: to provide hands-on, mentorship-driven AI education to anyone with curiosity and commitment. Our founders saw countless learners get stuck in endless theory — and decided to change the game.
            With roots in FAANG companies and top-tier institutions, we built a learning experience that blends expert guidance, real projects, and personal growth. Not just another course — but a career launchpad.
            Over 2,100 learners have already experienced the AIAT difference — and 87% have landed jobs, internships, or freelance projects within just months.

          </p>
        </div>

        {/* Our Story */}
        {/* <div className="max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
            <CardContent className="p-8 sm:p-12">
              <div className="text-center mb-8">
                <Rocket className="w-16 h-16 text-yellow-400 mx-auto mb-6 animate-float" />
                <h3 className="text-3xl font-bold mb-4">Our Story</h3>
              </div>
              <div className="prose prose-invert prose-lg text-white/90 mx-auto">
                <p>
                  AIAT began with a vision: to provide hands-on, mentorship-driven AI education to anyone with curiosity and commitment. Our founders saw countless learners get stuck in endless theory — and decided to change the game.
                </p>
                <p>
                  With roots in FAANG companies and top-tier institutions, we built a learning experience that blends expert guidance, real projects, and personal growth. Not just another course — but a career launchpad.
                </p>
                <p>
                  Over 2,100 learners have already experienced the AIAT difference — and 87% have landed jobs, internships, or freelance projects within just months.
                </p>
              </div>
            </CardContent>
          </Card>
        </div> */}

        {/* Mission */}
        {/* <div className="text-center">
          <Card className="max-w-3xl mx-auto bg-white/10 shadow-md">
            <CardContent className="p-8 sm:p-10">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-xl text-white/90 leading-relaxed">
                To bridge the AI industry gap by equipping learners with mentorship, real-world experience, and opportunities that empower them to lead in the tech future.
              </p>
            </CardContent>
          </Card>
        </div> */}

        {/* Founding Team */}
        {/* <div>
          <h3 className="text-3xl font-bold text-center mb-12">Meet the Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <Card key={index} className="bg-white/10 hover:bg-white/20 transition-all duration-300 shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                  <h4 className="text-xl font-bold">{founder.name}</h4>
                  <p className="text-white/80 font-medium mb-2">{founder.role}</p>
                  <Badge className="bg-white/20 text-white text-xs">
                    {founder.background}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Our Values */}
        {/* <div>
          <h3 className="text-3xl font-bold text-center mb-12">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card
                key={index}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md transition-all duration-300 group shadow-sm"
              >
                <CardContent className="p-6 text-center">
                  <value.icon className="w-10 h-10 text-yellow-400 mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h4 className="font-bold mb-2">{value.title}</h4>
                  <p className="text-white/80 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Achievements */}
        {/* <div>
          <h3 className="text-3xl font-bold text-center mb-12">Our Impact</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className="bg-white/10 text-white text-center py-8 shadow-md"
              >
                <CardContent>
                  <div className="text-4xl font-bold mb-2">{achievement.number}</div>
                  <p className="text-white/90">{achievement.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div> */}

        {/* Vision */}
        {/* <div className="text-center">
          <Card className="max-w-4xl mx-auto bg-white/10 backdrop-blur-md border-white/20 shadow-lg">
            <CardContent className="p-8 sm:p-10">
              <Target className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                To be the world’s most trusted career platform for AI and emerging tech —
                where every learner, regardless of background, can grow into a confident
                and impactful innovator.
              </p>
            </CardContent>
          </Card>
        </div> */}
      </div>
    </section>
  );
};

export default AboutSection;
