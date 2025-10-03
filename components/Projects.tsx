import { projects } from "@/lib/data";
import { ExternalLink, Github, Sparkles } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-3 text-center gradient-text">Featured Projects</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Notable projects showcasing my technical capabilities in Data Science and Software Engineering
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="glass rounded-xl overflow-hidden hover:bg-white/15 transition-all hover:scale-[1.01] group border border-white/10"
              style={{
                opacity: 0,
                animation: `fade-in 0.6s ease-out forwards ${index * 150}ms`,
              }}
            >
              {/* Decorative gradient bar */}
              <div className="h-1.5 bg-gradient-to-r from-blue-500 to-amber-500 group-hover:h-2 transition-all"></div>
              
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-blue-400" />
                      <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {project.name}
                      </h3>
                    </div>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 hover:bg-white/20 rounded-lg transition-all hover:scale-110"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>

                <p className="text-slate-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-400 mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-white/10 text-blue-300 rounded-full border border-white/20 hover:scale-105 transition-transform"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <h4 className="text-sm font-semibold text-slate-400 mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm text-slate-300"
                      >
                        <span className="text-blue-400 mr-2 mt-0.5 font-bold">▸</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-amber-600 hover:from-blue-700 hover:to-amber-700 text-white rounded-full font-medium transition-all hover:scale-105 shadow-md hover:shadow-lg"
                >
                  View on GitHub
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

