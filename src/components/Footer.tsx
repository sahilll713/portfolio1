import { Heart, Code, Zap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="font-orbitron font-bold text-xl text-primary mb-2">
              SAHIL.DEV
            </div>
            <p className="text-muted-foreground font-mono text-sm">
              Engineering the future, one circuit at a time.
            </p>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground font-mono text-sm">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-primary" />
            <span>and</span>
            <Code className="w-4 h-4 text-primary" />
            <span>by Sahil Dhobale</span>
            <Zap className="w-4 h-4 text-primary animate-pulse" />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-muted-foreground font-mono text-xs">
            © 2024 Sahil Gorakshanath Dhobale. All rights reserved. | 
            Electronics & Telecommunication Engineering Student | Class of 2026
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;