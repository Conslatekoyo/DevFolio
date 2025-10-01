import { Mail, Linkedin, Github, ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Let's Build Something Great Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to start a project or just want to chat? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:conslatekoyo@gmail.com"
            className="card-hover bg-card rounded-xl p-6 border border-border shadow-sm text-center hover:border-primary transition-colors"
            data-testid="card-contact-email"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">Email</h3>
            <p className="text-sm text-muted-foreground break-all">conslatekoyo@gmail.com</p>
          </a>

          <a
            href="https://www.linkedin.com/in/conslate-koyo-273a361b1/"
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover bg-card rounded-xl p-6 border border-border shadow-sm text-center hover:border-primary transition-colors"
            data-testid="card-contact-linkedin"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Linkedin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">LinkedIn</h3>
            <p className="text-sm text-muted-foreground">Connect with me</p>
          </a>

          <a
            href="https://github.com/Conslatekoyo"
            target="_blank"
            rel="noopener noreferrer"
            className="card-hover bg-card rounded-xl p-6 border border-border shadow-sm text-center hover:border-primary transition-colors"
            data-testid="card-contact-github"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Github className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground mb-2">GitHub</h3>
            <p className="text-sm text-muted-foreground">View my code</p>
          </a>
        </div>

        <div className="text-center">
          <a
            href="mailto:conslatekoyo@gmail.com"
            className="inline-flex items-center px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:shadow-lg transition-shadow"
            data-testid="button-hire-me-contact"
          >
            Hire Me
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
