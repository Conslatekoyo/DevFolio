import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <p className="text-lg font-semibold mb-2">Conslate A. Koyo</p>
            <p className="text-white/70">Software Engineer & Product Manager</p>
          </div>
          <div className="flex gap-6">
            <a
              href="https://github.com/Conslatekoyo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
              data-testid="link-github-footer"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/conslate-koyo-273a361b1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/70 hover:text-white transition-colors"
              data-testid="link-linkedin-footer"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:conslatekoyo@gmail.com"
              className="text-white/70 hover:text-white transition-colors"
              data-testid="link-email-footer"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-white/60 text-sm">
            © {currentYear} Conslate A. Koyo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
