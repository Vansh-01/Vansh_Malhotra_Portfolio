import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, BarChart3, Users } from "lucide-react";

const skillCategories = [
  {
    icon: Code,
    title: "Programming",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MySQL", "SQL", "DBMS", "Django"],
  },
  {
    icon: BarChart3,
    title: "Visualization",
    skills: ["Power BI", "Excel", "DAX", "Data Dashboards"],
  },
  {
    icon: Users,
    title: "Business",
    skills: ["Data Interpretation", "Market Research", "Stakeholder Management", "Problem Solving"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">What I Work With</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Skills & Tools</h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={category.title}
              className="group bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[var(--glow-subtle)]"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <category.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display font-semibold text-lg">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 text-sm rounded-full bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: "1TB+", label: "Data Processed" },
            { value: "8%", label: "Efficiency Boost" },
            { value: "93%", label: "Model Accuracy" },
            { value: "3+", label: "Certifications" },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-6 rounded-lg bg-secondary/50 border border-border">
              <p className="font-display text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-muted-foreground text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
