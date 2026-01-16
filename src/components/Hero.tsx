import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] opacity-20" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse-glow delay-1000" />
      
      <div className="relative z-10 container mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-sm text-muted-foreground font-mono">Open to opportunities</span>
        </div>

        {/* Main heading */}
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-slide-up">
          <span className="text-foreground">Vansh</span>
          <span className="text-primary"> Malhotra</span>
        </h1>
        
        {/* Role */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-slide-up [animation-delay:100ms]">
          Data Analyst
        </p>
        
        {/* Tagline */}
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground/80 mb-10 animate-slide-up [animation-delay:200ms]">
          Transforming raw data into actionable insights. Specialized in Python, SQL, and Power BI 
          with hands-on experience analyzing 1TB+ logistics datasets.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12 animate-slide-up [animation-delay:300ms]">
          <Button size="lg" className="group" asChild>
            <a href="#projects">
              View Projects
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
            </a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">Get In Touch</a>
          </Button>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-6 animate-slide-up [animation-delay:400ms]">
          <a 
            href="https://www.linkedin.com/in/vansh--malhotra/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin className="h-6 w-6" />
          </a>
          <a 
            href="https://github.com/Vansh-01" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="h-6 w-6" />
          </a>
          <a 
            href="mailto:vanshmalhotra820@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail className="h-6 w-6" />
          </a>
          <a 
            href="tel:+919310048169"
            className="text-muted-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-6 w-6" />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-float">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;
