import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Car, 
  Zap, 
  Activity, 
  Cpu, 
  Code, 
  ExternalLink,
  Calendar
} from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Lab Car Demo Model",
      subtitle: "Tata Motors Collaboration",
      description: "Modular ECU testing for EVs with CATIA design and shop-floor fabrication. Advanced diagnostic system for electric vehicle components.",
      icon: Car,
      tags: ["ECU Testing", "CATIA", "EV Diagnostics", "Fabrication"],
      status: "Completed",
      highlight: true
    },
    {
      title: "Regenerative Suspension Harvester",
      subtitle: "Sustainable Transport Innovation",
      description: "Converting suspension motion into electric energy for sustainable transport solutions. Revolutionary energy recovery system.",
      icon: Zap,
      tags: ["Energy Harvesting", "Automotive", "Sustainability", "Embedded"],
      status: "Completed"
    },
    {
      title: "Assistive Energy-Recycling Smart Staircase",
      subtitle: "Accessibility & Energy Innovation",
      description: "Helping physically challenged individuals with added energy recovery. Smart system that assists movement while generating power.",
      icon: Activity,
      tags: ["Accessibility", "Energy Recovery", "IoT", "Social Impact"],
      status: "Ongoing"
    },
    {
      title: "IoT Phase Selector - PhaseGuard",
      subtitle: "Smart Electrical Management",
      description: "Auto phase switcher using sensors and microcontrollers. Intelligent electrical phase management for optimal power distribution.",
      icon: Cpu,
      tags: ["IoT", "Sensors", "Microcontrollers", "Power Management"],
      status: "Completed"
    },
    {
      title: "Python Development Suite",
      subtitle: "Software Solutions Portfolio",
      description: "CGPA calculator, banking system, login system, Sudoku solver. Comprehensive collection of practical Python applications.",
      icon: Code,
      tags: ["Python", "Software Development", "Algorithms", "UI/UX"],
      status: "Completed"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-foreground mb-4">
            PROJECT <span className="text-primary">SHOWCASE</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Engineering solutions that bridge the gap between innovation and real-world impact
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className={`bg-background border-border hover:border-primary/40 transition-all duration-300 group ${
                project.highlight ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary rounded-lg">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <Badge 
                        variant={project.status === "Ongoing" ? "destructive" : "secondary"}
                        className={project.status === "Ongoing" ? "animate-pulse" : ""}
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <CardTitle className="font-orbitron text-lg text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <p className="text-accent font-mono text-sm">
                  {project.subtitle}
                </p>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground font-mono text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <Badge 
                      key={tag} 
                      variant="outline" 
                      className="text-xs border-primary/30 text-primary hover:bg-primary/10"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground group-hover:animate-glow-pulse"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;