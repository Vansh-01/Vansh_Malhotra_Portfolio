import { Briefcase, GraduationCap, Award } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">My Journey</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Experience & Education</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <Briefcase className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Experience</h3>
            </div>
            
            <div className="relative border-l-2 border-border pl-8 ml-3">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
              <div className="mb-8">
                <span className="text-primary font-mono text-sm">Sep 2024 – Dec 2024</span>
                <h4 className="font-display text-xl font-semibold mt-2">Data Analyst Intern</h4>
                <p className="text-muted-foreground mb-3">Cargo Insights</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">▸</span>
                    Processed and analyzed over 1 TB of logistics data using Python, Pandas, and NumPy
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">▸</span>
                    Developed insightful dashboards reducing inventory mismatches by 8%
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">▸</span>
                    Collaborated with cross-functional teams for operational efficiency
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10 text-primary">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl font-semibold">Education</h3>
            </div>
            
            <div className="relative border-l-2 border-border pl-8 ml-3 space-y-8">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
              
              <div>
                <span className="text-primary font-mono text-sm">2025 – 2027</span>
                <h4 className="font-display text-lg font-semibold mt-2">Master of Computer Applications</h4>
                <p className="text-muted-foreground text-sm">Guru Gobind Singh Indraprastha University</p>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[37px] w-4 h-4 rounded-full bg-primary/50" />
                <span className="text-primary font-mono text-sm">2022 – 2025</span>
                <h4 className="font-display text-lg font-semibold mt-2">Bachelor of Computer Application</h4>
                <p className="text-muted-foreground text-sm">CGPA: 8.1/10</p>
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-12">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-semibold">Certifications</h3>
              </div>
              <div className="space-y-3">
                {[
                  "GeeksforGeeks: Python – Beginner to Advanced",
                  "FreeCodeCamp: Data Analysis with Python",
                  "Forage: Deloitte Data Analytics Simulation",
                ].map((cert) => (
                  <div key={cert} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 border border-border">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm text-muted-foreground">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
