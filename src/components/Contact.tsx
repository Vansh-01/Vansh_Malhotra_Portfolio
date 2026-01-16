import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Linkedin, Github, MapPin } from "lucide-react";
import AnimatedSection, { StaggerContainer, StaggerItem } from "./AnimatedSection";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "vanshmalhotra820@gmail.com",
    href: "mailto:vanshmalhotra820@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9310048169",
    href: "tel:+919310048169",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "vansh--malhotra",
    href: "https://www.linkedin.com/in/vansh--malhotra/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Vansh-01",
    href: "https://github.com/Vansh-01",
  },
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">Let's Connect</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            I'm currently looking for entry-level data analyst roles. Feel free to reach out if you have any opportunities or just want to connect!
          </p>
        </AnimatedSection>

        {/* Contact cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          {contactLinks.map((link) => (
            <StaggerItem key={link.label}>
              <motion.a
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Card className="group bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--glow-subtle)] h-full">
                  <CardContent className="p-6 text-center">
                    <motion.div 
                      className="inline-flex p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors mb-4"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <link.icon className="h-5 w-5" />
                    </motion.div>
                    <p className="font-medium text-sm text-muted-foreground mb-1">{link.label}</p>
                    <p className="text-foreground font-mono text-xs truncate">{link.value}</p>
                  </CardContent>
                </Card>
              </motion.a>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* CTA */}
        <AnimatedSection className="text-center" delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button size="lg" asChild>
              <a href="mailto:vanshmalhotra820@gmail.com">
                <Mail className="mr-2 h-4 w-4" />
                Send an Email
              </a>
            </Button>
          </motion.div>
        </AnimatedSection>

        {/* Location */}
        <AnimatedSection className="flex items-center justify-center gap-2 mt-8 text-muted-foreground" delay={0.3}>
          <MapPin className="h-4 w-4" />
          <span className="text-sm">Delhi, India</span>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Contact;
