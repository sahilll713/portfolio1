import { Card, CardContent } from "@/components/ui/card";
import { 
  Cpu, 
  Code, 
  Zap, 
  Wifi, 
  Wrench, 
  Users, 
  MessageCircle, 
  Lightbulb,
  Car,
  Settings
} from "lucide-react";

const Skills = () => {
  const technicalSkills = [
    { name: "Embedded Systems", icon: Cpu, level: 90 },
    { name: "ECU Diagnostics", icon: Car, level: 85 },
    { name: "CAN Protocol", icon: Settings, level: 80 },
    { name: "Python", icon: Code, level: 88 },
    { name: "Arduino", icon: Cpu, level: 92 },
    { name: "CATIA", icon: Wrench, level: 75 },
    { name: "C/C++", icon: Code, level: 82 },
    { name: "IoT", icon: Wifi, level: 85 },
    { name: "Energy Harvesting", icon: Zap, level: 78 },
    { name: "Microcontroller Programming", icon: Cpu, level: 90 }
  ];

  const softSkills = [
    { name: "Innovation", icon: Lightbulb },
    { name: "Teamwork", icon: Users },
    { name: "Communication", icon: MessageCircle },
    { name: "Problem Solving", icon: Settings }
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-foreground mb-4">
            TECHNICAL <span className="text-primary">ARSENAL</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto"></div>
        </div>

        {/* Technical Skills Grid */}
        <div className="mb-16">
          <h3 className="font-orbitron font-bold text-xl text-center mb-8 text-accent">
            Core Technologies
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {technicalSkills.map((skill) => (
              <Card 
                key={skill.name} 
                className="bg-card border-border hover:border-primary/40 transition-all duration-300 hover:animate-glow-pulse group"
              >
                <CardContent className="p-4 text-center">
                  <div className="flex justify-center mb-3">
                    <skill.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h4 className="font-mono text-sm font-semibold text-foreground mb-2">
                    {skill.name}
                  </h4>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-muted-foreground font-mono mt-1 block">
                    {skill.level}%
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="font-orbitron font-bold text-xl text-center mb-8 text-accent">
            Professional Attributes
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {softSkills.map((skill) => (
              <Card 
                key={skill.name}
                className="bg-secondary border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <skill.icon className="w-10 h-10 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <h4 className="font-mono font-semibold text-foreground">
                    {skill.name}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;