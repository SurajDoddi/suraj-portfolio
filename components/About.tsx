import { Code2, Database, Cloud, Brain } from "lucide-react";

const highlights = [
  {
    icon: Database,
    title: "Data Engineering",
    description: "Designing efficient data pipelines and optimizing database performance at scale",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description: "Deploying and managing cloud infrastructure on AWS with Docker and serverless solutions",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Applying ML and NLP techniques to solve real-world problems with measurable impact",
  },
  {
    icon: Code2,
    title: "Software Engineering",
    description: "Building robust, scalable applications with clean code and efficient algorithms",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center gradient-text">About Me</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto mb-12 rounded-full"></div>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="glass rounded-2xl p-8 text-center">
            <div className="space-y-6 text-slate-300">
              <p className="text-xl leading-relaxed font-medium">
                I'm a <span className="gradient-text font-bold">software engineer and data scientist</span> pursuing my Master's in Computer Science at the University of Florida.
              </p>
              <p className="text-lg leading-relaxed">
                I specialize in building robust, scalable applications and optimizing backend systems, 
                with a focus on <span className="text-blue-300 font-semibold">clean, efficient, and impactful solutions</span>.
              </p>
              <p className="text-lg leading-relaxed">
                Passionate about problem-solving, I enjoy exploring new technologies and 
                <span className="text-amber-300 font-semibold"> contributing to open-source projects</span>, 
                constantly expanding my horizons in the ever-evolving world of technology.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="glass p-6 rounded-xl shadow-2xl hover:shadow-blue-500/20 transition-all hover:scale-105 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-amber-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-6 h-6 text-blue-300" />
              </div>
              <h3 className="font-semibold text-lg mb-2 text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

