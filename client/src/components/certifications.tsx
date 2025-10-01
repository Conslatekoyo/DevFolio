import { Award } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Human Factors in AI",
      institution: "Duke University",
      color: "primary",
    },
    {
      title: "Machine Learning Foundations for Product Managers",
      institution: "Duke University",
      color: "primary",
    },
    {
      title: "Managing Machine Learning Projects",
      institution: "Duke University",
      color: "primary",
    },
    {
      title: "Generative AI for Product Managers",
      institution: "LinkedIn Learning",
      color: "accent",
    },
    {
      title: "Exercising Leadership",
      institution: "Aspire Institute",
      color: "secondary",
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Certifications & Learning</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Continuous learning and professional development in AI and product management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-card rounded-lg p-6 border border-border shadow-sm hover:shadow-md transition-shadow"
              data-testid={`card-certification-${index}`}
            >
              <div className="flex items-start">
                <div className={`flex-shrink-0 w-10 h-10 rounded-lg bg-${cert.color}/10 flex items-center justify-center mr-4`}>
                  <Award className={`h-6 w-6 text-${cert.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.institution}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
