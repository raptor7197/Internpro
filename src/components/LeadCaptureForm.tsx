import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const LeadCaptureForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.interest) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Success! 🎉",
      description: "Your information has been submitted. We'll contact you soon!"
    });
    
    // Reset form
    setFormData({ name: "", email: "", phone: "", interest: "" });
  };

  return (
    <div className="bg-gradient-primary py-4">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm shadow-glow">
          <CardContent className="p-6">
            <div className="text-center mb-4">
              <h3 className="text-xl font-bold text-foreground mb-2">
                🚀 Get Started Today - Limited Seats Available!
              </h3>
              <p className="text-muted-foreground">
                Join 2,100+ learners transforming their careers with AI
              </p>
            </div>
            
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div>
                <Input
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  className="h-12"
                />
              </div>
              
              <div>
                <Input
                  type="email"
                  placeholder="Email Address *"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  className="h-12"
                />
              </div>
              
              <div>
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  className="h-12"
                />
              </div>
              
              <div>
                <Select 
                  value={formData.interest} 
                  onValueChange={(value) => setFormData(prev => ({ ...prev, interest: value }))}
                >
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="I'm interested in..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="register">Register Now</SelectItem>
                    <SelectItem value="brochure">Download Brochure</SelectItem>
                    <SelectItem value="payment">Pay Now</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Button 
                  type="submit" 
                  variant="cta" 
                  size="lg" 
                  className="w-full h-12"
                >
                  Submit
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LeadCaptureForm;