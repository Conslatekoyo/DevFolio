import { Code2, Briefcase } from "lucide-react";

export default function Skills() {
  const technicalSkills = [
    "Python",
    "Django",
    "Machine Learning",
    "Scikit-Learn",
    "TensorFlow",
    "PyTorch",
    "Git & GitHub",
    "API Development",
    "UI/UX Design",
    "Figma",
    "AWS Cloud",
    "REST APIs",

  ];

  const softSkills = [
    "Agile & Scrum",
    "Product Roadmapping",
    "Market Research",
    "Cross-functional Collaboration",
    "Problem Solving",
    "Prototyping & Testing",
    "User Research",
    "Stakeholder Management",
  ];

  return (
    <section id="skills" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, impactful products
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                <Code2 className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Technical Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill, index) => (
                <span
                  key={index}
                  className="skill-badge px-4 py-2 rounded-full bg-muted text-foreground font-medium text-sm border border-border cursor-default"
                  data-testid={`badge-technical-${index}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-card rounded-xl p-8 border border-border shadow-sm">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mr-4">
                <Briefcase className="h-7 w-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Product & Leadership</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, index) => (
                <span
                  key={index}
                  className="skill-badge px-4 py-2 rounded-full bg-muted text-foreground font-medium text-sm border border-border cursor-default"
                  data-testid={`badge-soft-${index}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
