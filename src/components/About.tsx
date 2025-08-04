import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, User, Target } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-foreground mb-4">
            ABOUT <span className="text-primary">ME</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Bio Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-primary" />
              <h3 className="font-orbitron font-bold text-xl text-foreground">Sahil Gorakshanath Dhobale</h3>
            </div>
            
            <p className="text-muted-foreground font-mono leading-relaxed">
              An innovation-driven engineering student specializing in embedded systems, 
              electric vehicle diagnostics, and real-world automation. Passionate about 
              solving industrial challenges through smart tech and energy-focused design.
            </p>

            <p className="text-muted-foreground font-mono leading-relaxed">
              Focused, curious, technically sound, and bold - I thrive on pushing the 
              boundaries of what's possible in the intersection of hardware and software.
            </p>

            {/* Personality Traits */}
            <div className="flex flex-wrap gap-2 mt-6">
              {["Focused", "Curious", "Technical", "Bold", "Innovative"].map((trait) => (
                <span 
                  key={trait}
                  className="px-3 py-1 bg-secondary border border-primary/20 rounded-full text-sm font-mono text-primary"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Education & Stats */}
          <div className="space-y-6">
            <Card className="bg-secondary border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <h3 className="font-orbitron font-bold text-lg text-foreground">Education</h3>
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-foreground font-semibold">
                    B.E. in Electronics & Telecommunication
                  </p>
                  <p className="text-muted-foreground font-mono text-sm">
                    Nutan Maharashtra Institute of Engineering and Technology, Pune
                  </p>
                  <p className="text-primary font-mono text-sm font-semibold">
                    2022 - 2026 | Class of 2026
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-secondary border-primary/20 hover:border-primary/40 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-primary" />
                  <h3 className="font-orbitron font-bold text-lg text-foreground">Focus Areas</h3>
                </div>
                <ul className="space-y-2 text-muted-foreground font-mono text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Embedded Systems Development
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Electric Vehicle Diagnostics
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Energy Harvesting Innovation
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Real-world Automation
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;