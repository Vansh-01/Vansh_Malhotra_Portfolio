import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award } from "lucide-react";
import AnimatedSection, { StaggerContainer, StaggerItem } from "./AnimatedSection";

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">My Journey</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Experience & Education</h2>
        </AnimatedSection>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Experience */}
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-8">
              <motion.div 
                className="p-2 rounded-lg bg-primary/10 text-primary"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Briefcase className="h-5 w-5" />
              </motion.div>
              <h3 className="font-display text-2xl font-semibold">Experience</h3>
            </div>
            
            <div className="relative border-l-2 border-border pl-8 ml-3">
              <motion.div 
                className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              />
              <div className="mb-8">
                <span className="text-primary font-mono text-sm">Sep 2024 – Dec 2024</span>
                <h4 className="font-display text-xl font-semibold mt-2">Data Analyst Intern</h4>
                <p className="text-muted-foreground mb-3">Cargo Insights</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {[
                    "Processed and analyzed over 1 TB of logistics data using Python, Pandas, and NumPy",
                    "Developed insightful dashboards reducing inventory mismatches by 8%",
                    "Collaborated with cross-functional teams for operational efficiency",
                  ].map((item, i) => (
                    <motion.li 
                      key={i}
                      className="flex items-start gap-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <span className="text-primary mt-1">▸</span>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>

          {/* Education */}
          <div>
            <AnimatedSection>
              <div className="flex items-center gap-3 mb-8">
                <motion.div 
                  className="p-2 rounded-lg bg-primary/10 text-primary"
                  whileHover={{ scale: 1.1, rotate: -5 }}
                >
                  <GraduationCap className="h-5 w-5" />
                </motion.div>
                <h3 className="font-display text-2xl font-semibold">Education</h3>
              </div>
            </AnimatedSection>
            
            <div className="relative border-l-2 border-border pl-8 ml-3 space-y-8">
              <motion.div 
                className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
              />
              
              <AnimatedSection delay={0.1}>
                <span className="text-primary font-mono text-sm">2025 – 2027</span>
                <h4 className="font-display text-lg font-semibold mt-2">Master of Computer Applications</h4>
                <p className="text-muted-foreground text-sm">Guru Gobind Singh Indraprastha University</p>
              </AnimatedSection>
              
              <div className="relative">
                <motion.div 
                  className="absolute -left-[37px] w-4 h-4 rounded-full bg-primary/50"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                />
                <AnimatedSection delay={0.2}>
                  <span className="text-primary font-mono text-sm">2022 – 2025</span>
                  <h4 className="font-display text-lg font-semibold mt-2">Bachelor of Computer Application</h4>
                  <p className="text-muted-foreground text-sm">CGPA: 8.1/10</p>
                </AnimatedSection>
              </div>
            </div>

            {/* Certifications */}
            <AnimatedSection className="mt-12" delay={0.2}>
              <div className="flex items-center gap-3 mb-6">
                <motion.div 
                  className="p-2 rounded-lg bg-primary/10 text-primary"
                  whileHover={{ scale: 1.1 }}
                >
                  <Award className="h-5 w-5" />
                </motion.div>
                <h3 className="font-display text-xl font-semibold">Certifications</h3>
              </div>
              <StaggerContainer className="space-y-3">
                {[
                  "GeeksforGeeks: Python – Beginner to Advanced",
                  "FreeCodeCamp: Data Analysis with Python",
                  "Forage: Deloitte Data Analytics Simulation",
                ].map((cert) => (
                  <StaggerItem key={cert}>
                    <motion.div 
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border"
                      whileHover={{ x: 5, borderColor: "hsl(var(--primary) / 0.5)" }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm text-muted-foreground">{cert}</span>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
