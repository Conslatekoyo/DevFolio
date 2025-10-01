import { CheckCircle2, Zap, Users } from "lucide-react";

export default function WhyHireMe() {
  const reasons = [
    {
      icon: CheckCircle2,
      title: "Technical Excellence",
      description: "Deep expertise in software engineering with a strong foundation in Python, Machine Learning, and modern development practices. I build robust, scalable solutions that stand the test of time.",
      color: "primary",
    },
    {
      icon: Zap,
      title: "Product-Minded Approach",
      description: "Unique ability to combine technical requirements with product management insights. I understand not just the \"how\" but the \"why\" behind every feature and decision.",
      color: "accent",
    },
    {
      icon: Users,
      title: "Collaborative Problem Solver",
      description: "Proven track record of working effectively in cross-functional teams. I excel at breaking down complex problems and creating solutions that improve user experience and efficiency.",
      color: "secondary",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Why Hire Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Combining technical expertise with product vision to deliver exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="card-hover bg-card rounded-xl p-8 border border-border shadow-sm"
                data-testid={`card-reason-${index}`}
              >
                <div className={`w-14 h-14 rounded-lg bg-${reason.color}/10 flex items-center justify-center mb-6`}>
                  <Icon className={`h-8 w-8 text-${reason.color}`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{reason.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
