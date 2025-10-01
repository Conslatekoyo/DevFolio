import { ExternalLink, ArrowRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Vumbua",
      description: "A comprehensive three-in-one self-care application offering personalized recommendations for haircare, skincare, and overall self-care routines.",
      image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Python", "Django", "ML"],
      link: "https://www.vumbua.cc/",
      gradient: "from-pink-100 to-purple-100",
    },
    {
      title: "Ultra Clean Concept",
      description: "Platform helping drivers find nearby filling stations, compare fuel prices in real-time, and track locations for convenient refueling experiences.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["React", "Maps API", "Next.js"],
      link: "https://oil-gas-mvp.vercel.app/",
      gradient: "from-blue-100 to-green-100",
    },
    {
      title: "Green Wells Hackathon",
      description: "Comprehensive hackathon platform for Green Wells Energies enabling student registration, idea submission, team collaboration, and project showcasing.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      tags: ["Python", "Django", "PostgreSQL"],
      link: "https://greenwellshackathon.com/",
      gradient: "from-green-100 to-teal-100",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-world applications that solve problems and create value
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="card-hover bg-card rounded-xl overflow-hidden border border-border shadow-sm"
              data-testid={`card-project-${index}`}
            >
              <div className={`h-56 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <img
                  src={project.image}
                  alt={`${project.title} project screenshot`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500"></span>
                    <span className="text-xs text-muted-foreground font-medium">Live</span>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary font-semibold hover:underline"
                  data-testid={`link-project-${index}`}
                >
                  Visit Project
                  <ExternalLink className="ml-1 h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="https://github.com/Conslatekoyo"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 rounded-lg border-2 border-primary text-primary font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            data-testid="link-github-more"
          >
            View More on GitHub
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
