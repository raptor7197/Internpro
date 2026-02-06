import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  ProjectorIcon, 
  Rocket, 
  Infinity, 
  MessageCircle, 
  Briefcase, 
  TrendingUp,
  CheckCircle 
} from "lucide-react";

const WhyAIATSection = () => {
  const features = [
    {
      icon: Users,
      title: "1:1 Mentorship",
      description: "Personal guidance from industry experts who've been in your shoes",
      color: "text-primary"
    },
    {
      icon: ProjectorIcon,
      title: "Real-World Projects",
      description: "Build portfolio projects that employers actually want to see",
      color: "text-accent"
    },
    {
      icon: Rocket,
      title: "Career Launchpad",
      description: "Structured pathway from learning to landing your first role",
      color: "text-success"
    },
    {
      icon: Infinity,
      title: "Lifetime Access & Community",
      description: "Keep learning and networking long after graduation",
      color: "text-primary"
    },
    {
      icon: MessageCircle,
      title: "Feedback from Industry Experts",
      description: "Get real-time feedback on your code, projects, and career moves",
      color: "text-accent"
    },
    {
      icon: Briefcase,
      title: "Internship Support",
      description: "Direct connections to internship opportunities with our partners",
      color: "text-success"
    }
  ];

  return (
    <section id="why-aiat" className=" bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Why Choose{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              AIAT?
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're not just another online course. We're your complete career transformation partner.
          </p>
        </div>

        <div className="grid md:grid-cols-2 text-sm  lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-tech hover:scale-105 transition-all duration-300 cursor-pointer border-l-4 border-l-transparent hover:border-l-primary"
            >
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-card rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className={`w-6 h-6 ${feature.color}`} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center mb-3">
                      <CheckCircle className="w-5 h-5 text-success mr-2" />
                      <h3 className="font-bold text-lg">{feature.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="bg-gradient-primary shadow-glow">
            <CardContent className="p-12 text-center">
              <TrendingUp className="w-16 h-16 text-white mx-auto mb-6 animate-float" />
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                💡 Here's Our Promise
              </h3>
              <p className="text-xl text-white/90 leading-relaxed mb-8">
                "87% of our learners landed a role or internship within 3 months of completing the program. 
                We're so confident in our approach that we provide ongoing support until you succeed."
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">87%</div>
                  <div className="text-white/90">Job Placement Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">3</div>
                  <div className="text-white/90">Months Average</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-400 mb-2">100%</div>
                  <div className="text-white/90">Support Guarantee</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-8">What Makes AIAT Different?</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge className="px-4 py-2 bg-primary/10 text-primary border-primary/20">
              Real Industry Projects
            </Badge>
            <Badge className="px-4 py-2 text-sm bg-accent/10 text-accent border-accent/20">
              1:1 Expert Mentorship
            </Badge>
            <Badge className="px-4 py-2 text-sm bg-success/10 text-success border-success/20">
              Job Guarantee Program
            </Badge>
            <Badge className="px-4 py-2 text-sm bg-primary/10 text-primary border-primary/20">
              Lifetime Community Access
            </Badge>
            <Badge className="px-4 py-2 text-sm bg-accent/10 text-accent border-accent/20">
              Live Code Reviews
            </Badge>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyAIATSection;