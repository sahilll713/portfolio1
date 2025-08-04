import { Button } from "@/components/ui/button";
import { ArrowDown, Zap, Code, Cpu } from "lucide-react";
import sahilProfile from "@/assets/sahil-profile.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Circuit */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-circuit-flow"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-circuit-flow delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-1 h-32 bg-gradient-to-b from-transparent via-primary to-transparent animate-circuit-flow delay-500"></div>
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="mb-8">
          {/* Profile Picture with Glitch Effect */}
          <div className="relative inline-block">
            <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 rounded-full overflow-hidden border-2 border-primary animate-glow-pulse">
              <img 
                src={sahilProfile} 
                alt="Sahil Dhobale" 
                className="w-full h-full object-cover hover:animate-glitch"
              />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full animate-pulse">
              <Zap className="w-4 h-4 text-primary-foreground m-1" />
            </div>
          </div>
        </div>

        {/* Main Headline */}
        <h1 className="font-orbitron font-black text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight">
          <span className="text-foreground">INNOVATING</span>
          <br />
          <span className="text-primary">EMBEDDED</span>
          <br />
          <span className="text-foreground">INTELLIGENCE</span>
        </h1>

        <h2 className="font-orbitron font-bold text-xl md:text-2xl text-accent mb-4">
          ELECTRIFYING THE FUTURE
        </h2>

        {/* Subtitle */}
        <div className="flex items-center justify-center gap-4 mb-8 text-muted-foreground font-mono">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-primary" />
            <span>Electronics & Telecommunication Engineer</span>
          </div>
          <div className="hidden md:block w-1 h-1 bg-primary rounded-full"></div>
          <div className="flex items-center gap-2">
            <Code className="w-5 h-5 text-primary" />
            <span>Embedded Innovator</span>
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button 
            size="lg" 
            className="font-mono bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={() => scrollToSection("projects")}
          >
            View Projects
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="font-mono border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            onClick={() => scrollToSection("contact")}
          >
            Let's Connect
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-primary" />
        </div>
      </div>
    </section>
  );
};

export default Hero;