import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, TrendingUp, CreditCard, BarChart } from "lucide-react";

const projects = [
  {
    icon: TrendingUp,
    title: "House Price Prediction",
    description: "A Regression-based ML model with 93% test accuracy, capable of predicting Bengaluru property prices using advanced feature engineering.",
    tags: ["Python", "Machine Learning", "Regression", "Pandas"],
    highlight: "93% Accuracy",
  },
  {
    icon: CreditCard,
    title: "SmartSpend Dashboard",
    description: "Interactive Credit Card Financial Dashboard built with Power BI to visualize spending patterns and extract key financial insights using DAX.",
    tags: ["Power BI", "DAX", "Data Visualization", "Finance"],
    highlight: "Interactive BI",
  },
  {
    icon: BarChart,
    title: "Madhav BI Sales Analysis",
    description: "Business sales analysis dashboard analyzing sales across regions, categories, and customers for data-driven business decisions.",
    tags: ["Power BI", "Sales Analytics", "KPIs", "Reports"],
    highlight: "Sales Insights",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 relative bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-primary font-mono text-sm mb-2">Featured Work</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Projects</h2>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.title}
              className="group bg-card border-border hover:border-primary/50 transition-all duration-300 overflow-hidden hover:shadow-[var(--glow-subtle)]"
            >
              <CardHeader className="p-6 pb-0">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <project.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="border-primary/50 text-primary">
                    {project.highlight}
                  </Badge>
                </div>
                <h3 className="font-display text-xl font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
              </CardHeader>
              <CardContent className="p-6 pt-3">
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-1 text-xs rounded bg-secondary text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View more link */}
        <div className="text-center mt-12">
          <a 
            href="https://github.com/Vansh-01" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:underline font-medium"
          >
            View more on GitHub
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
