import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Cpu, 
  Settings, 
  Code, 
  Wifi, 
  Car,
  ArrowRight
} from "lucide-react";

const Services = () => {
  const services = [
    {
      title: "Embedded Diagnostics Prototyping",
      description: "Custom embedded system development for diagnostic applications with real-time monitoring and analysis capabilities.",
      icon: Cpu,
      features: ["Real-time Monitoring", "Custom PCB Design", "Firmware Development", "Hardware Testing"]
    },
    {
      title: "Automation & Control using Arduino",
      description: "Smart automation solutions using Arduino platforms for industrial and residential applications.",
      icon: Settings,
      features: ["Process Automation", "Sensor Integration", "Control Systems", "Remote Monitoring"]
    },
    {
      title: "Python Scripting & Logic Tools",
      description: "Efficient Python-based tools and scripts for data analysis, automation, and system integration.",
      icon: Code,
      features: ["Data Analysis", "System Integration", "GUI Applications", "Algorithm Development"]
    },
    {
      title: "IoT Integration for Smart Systems",
      description: "Complete IoT solutions connecting devices for smart home, industrial, and environmental monitoring.",
      icon: Wifi,
      features: ["Device Connectivity", "Cloud Integration", "Mobile Apps", "Data Analytics"]
    },
    {
      title: "EV System Component Testing",
      description: "Non-commercial conceptual testing and analysis of electric vehicle system components and diagnostics.",
      icon: Car,
      features: ["Component Analysis", "Diagnostic Tools", "Performance Testing", "System Optimization"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl text-foreground mb-4">
            TECHNICAL <span className="text-primary">SERVICES</span>
          </h2>
          <div className="w-20 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground font-mono max-w-2xl mx-auto">
            Specialized engineering services focused on embedded systems and innovative automation solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title}
              className="bg-card border-border hover:border-primary/40 transition-all duration-300 group hover:animate-glow-pulse"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-secondary rounded-lg group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-orbitron text-lg text-foreground group-hover:text-primary transition-colors">
                      {service.title}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground font-mono text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="space-y-3">
                  <h4 className="font-mono font-semibold text-accent text-sm">Key Features:</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground font-mono">
                        <ArrowRight className="w-3 h-3 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-secondary border border-primary/20 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="font-orbitron font-bold text-xl text-foreground mb-4">
              Ready to Innovate Together?
            </h3>
            <p className="text-muted-foreground font-mono mb-6">
              Let's discuss how these technical services can bring your embedded systems projects to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-mono rounded-md hover:bg-primary/90 transition-colors"
              >
                Start a Project
              </a>
              <a 
                href="mailto:sdhobale555@gmail.com"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary font-mono rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                Send Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;