import { Quote } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Conslate was instrumental in transforming our idea into a real, user-friendly solution. Her technical expertise combined with product thinking made all the difference.",
      author: "Peter Sitati",
      role: "CEO, Nars Technical",
      initial: "P",
      gradient: "from-primary to-accent",
    },
    {
      quote: "Great at breaking down complex technical problems into simple, working solutions. Conslate's ability to understand both the tech and business side is remarkable.",
      author: "Caroline Mutua",
      role: "Senior Product Manager, Microsoft",
      initial: "C",
      gradient: "from-accent to-secondary",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">What Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Feedback from those I've had the pleasure of working with
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-8 border border-border shadow-sm"
              data-testid={`card-testimonial-${index}`}
            >
              <div className="flex mb-4">
                <Quote className="h-8 w-8 text-primary" />
              </div>
              <p className="text-lg text-foreground mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg`}>
                  {testimonial.initial}
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
