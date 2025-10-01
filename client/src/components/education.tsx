import { BookOpen, Monitor } from "lucide-react";

export default function Education() {
  const education = [
    {
      degree: "AI Product Management",
      institution: "Duke University",
      period: "2023 – 2024",
      description: "Specialized program focusing on the intersection of artificial intelligence and product management, including ML project management, human factors in AI, and generative AI applications.",
      icon: BookOpen,
      color: "primary",
    },
    {
      degree: "Diploma in Information Technology",
      institution: "AkiraChix, Nairobi",
      period: "2022",
      description: "Comprehensive IT program covering software development, programming fundamentals, database management, and practical application development with focus on real-world projects.",
      icon: Monitor,
      color: "accent",
    },
  ];

  return (
    <section id="education" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Education</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Academic foundation in technology and product management
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-xl p-8 border border-border shadow-sm"
                data-testid={`card-education-${index}`}
              >
                <div className="flex items-start mb-4">
                  <div className={`w-14 h-14 rounded-lg bg-${edu.color}/10 flex items-center justify-center mr-4 flex-shrink-0`}>
                    <Icon className={`h-8 w-8 text-${edu.color}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{edu.degree}</h3>
                    <p className="text-muted-foreground font-medium mb-1">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">{edu.period}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed">{edu.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
