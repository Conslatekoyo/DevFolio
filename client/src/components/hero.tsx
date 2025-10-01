import { Github, Linkedin, Mail, ArrowRight } from "lucide-react";

export default function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 gradient-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="inline-block mb-4 px-4 py-1 rounded-full bg-white/20 backdrop-blur-sm text-sm font-medium">
              Software Engineer & Product Manager
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Hi, I'm <span className="block">Conslate Koyo</span>
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-white/90 leading-relaxed">
              A Software Engineer passionate about building impactful and technically sound products
            </p>
            <p className="text-lg mb-10 text-white/80 max-w-2xl leading-relaxed">
              I specialize in Python, Machine Learning, and product-oriented software engineering. With experience in software development and product management, I bridge the gap between technical requirements and user needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollToSection("#projects")}
                className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-primary font-semibold hover:shadow-lg transition-shadow"
                data-testid="button-view-work"
              >
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
              <button
                onClick={() => scrollToSection("#contact")}
                className="inline-flex items-center px-6 py-3 rounded-lg border-2 border-white text-white font-semibold hover:bg-white hover:text-primary transition-colors"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </button>
            </div>
            <div className="mt-12 flex gap-6">
              <a
                href="https://github.com/Conslatekoyo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-colors"
                data-testid="link-github-hero"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/conslate-koyo-273a361b1/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-white/80 transition-colors"
                data-testid="link-linkedin-hero"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:conslatekoyo@gmail.com"
                className="text-white hover:text-white/80 transition-colors"
                data-testid="link-email-hero"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 backdrop-blur-sm rounded-2xl transform rotate-3"></div>
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=800"
                alt="Software development workspace with laptop and code"
                className="relative rounded-2xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
