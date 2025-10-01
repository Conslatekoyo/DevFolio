import { Download, Mail, Linkedin, Github } from "lucide-react";
import { useEffect } from "react";

export default function Resume() {
  useEffect(() => {
    document.title = "Conslate A. Koyo - Resume";
  }, []);

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="no-print sticky top-0 z-50 bg-white dark:bg-black border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Resume Preview</h1>
          <button
            onClick={handleDownload}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
            data-testid="button-download-resume"
          >
            <Download className="h-4 w-4 mr-2" />
            Download as PDF
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 resume-content">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Conslate A. Koyo</h1>
          <p className="text-xl text-muted-foreground mb-4">Software Engineer & Product Manager</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <a href="mailto:conslatekoyo@gmail.com" className="flex items-center gap-1 hover:text-primary">
              <Mail className="h-4 w-4" />
              conslatekoyo@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/conslate-koyo-273a361b1/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
            <a href="https://github.com/Conslatekoyo" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Professional Summary</h2>
          <p className="text-foreground leading-relaxed">
            Software Engineer passionate about building impactful and technically sound products. I specialize in Python, Machine Learning, and product-oriented software engineering. With experience in software development and product management, I bridge the gap between technical requirements and user needs.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Education</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">AI Product Management</h3>
              <p className="text-muted-foreground">Duke University | 2023 – 2024</p>
              <p className="text-sm text-muted-foreground mt-1">
                Specialized program focusing on the intersection of artificial intelligence and product management, including ML project management, human factors in AI, and generative AI applications.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Diploma in Information Technology</h3>
              <p className="text-muted-foreground">AkiraChix, Nairobi | 2022</p>
              <p className="text-sm text-muted-foreground mt-1">
                Comprehensive IT program covering software development, programming fundamentals, database management, and practical application development.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Technical Skills</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Programming & Frameworks</h3>
              <p className="text-sm text-muted-foreground">Python, Django, Machine Learning, Scikit-Learn, TensorFlow, PyTorch</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Tools & Technologies</h3>
              <p className="text-sm text-muted-foreground">Git & GitHub, API Development, UI/UX Design, Figma, AWS Cloud, REST APIs</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Product & Leadership Skills</h2>
          <p className="text-sm text-muted-foreground">
            Agile & Scrum, Product Roadmapping, Market Research, Cross-functional Collaboration, Problem Solving, Prototyping & Testing, User Research, Stakeholder Management
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Professional Experience</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Vumbua</h3>
              <p className="text-sm text-muted-foreground mb-2">Three-in-one Self-Care Application</p>
              <p className="text-sm text-foreground">
                Developed a comprehensive self-care application offering personalized recommendations for haircare, skincare, and overall self-care routines. Built with Python and Django, incorporating ML for personalized user experiences.
              </p>
              <p className="text-xs text-muted-foreground mt-1">🔗 www.vumbua.cc</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Ultra Clean Concept</h3>
              <p className="text-sm text-muted-foreground mb-2">Fuel Station Finder Platform</p>
              <p className="text-sm text-foreground">
                Created a platform helping drivers find nearby filling stations, compare fuel prices in real-time, and track locations for convenient refueling experiences. Technologies: React, Next.js, Maps API.
              </p>
              <p className="text-xs text-muted-foreground mt-1">🔗 oil-gas-mvp.vercel.app</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Green Wells Hackathon Platform</h3>
              <p className="text-sm text-muted-foreground mb-2">Event Management System</p>
              <p className="text-sm text-foreground">
                Built a comprehensive hackathon platform for Green Wells Energies enabling student registration, idea submission, team collaboration, and project showcasing. Technologies: Python, Django, PostgreSQL.
              </p>
              <p className="text-xs text-muted-foreground mt-1">🔗 greenwellshackathon.com</p>
            </div>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-3 pb-2 border-b border-border">Certifications</h2>
          <ul className="space-y-2">
            <li className="text-sm">
              <span className="font-semibold text-foreground">Human Factors in AI</span>
              <span className="text-muted-foreground"> - Duke University</span>
            </li>
            <li className="text-sm">
              <span className="font-semibold text-foreground">Machine Learning Foundations for Product Managers</span>
              <span className="text-muted-foreground"> - Duke University</span>
            </li>
            <li className="text-sm">
              <span className="font-semibold text-foreground">Managing Machine Learning Projects</span>
              <span className="text-muted-foreground"> - Duke University</span>
            </li>
            <li className="text-sm">
              <span className="font-semibold text-foreground">Generative AI for Product Managers</span>
              <span className="text-muted-foreground"> - LinkedIn Learning</span>
            </li>
            <li className="text-sm">
              <span className="font-semibold text-foreground">Exercising Leadership</span>
              <span className="text-muted-foreground"> - Aspire Institute</span>
            </li>
          </ul>
        </section>
      </div>

      <style>{`
        @media print {
          .no-print {
            display: none !important;
          }
          
          .resume-content {
            padding: 0 !important;
            max-width: 100% !important;
          }
          
          body {
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }
          
          h1, h2, h3 {
            page-break-after: avoid;
          }
          
          section {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
}
