import { education } from "@/lib/data";
import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Education</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-12"></div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={edu.id}
              className="glass rounded-2xl p-8 hover:bg-white/15 transition-all hover:scale-[1.02]"
              style={{
                opacity: 0,
                animation: `fade-in 0.6s ease-out forwards ${index * 100}ms`,
              }}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                  <p className="text-lg text-purple-400 font-medium">
                    {edu.institution}
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    {edu.location} • {edu.period}
                  </p>
                  <p className="text-sm font-semibold text-white mt-2 bg-white/10 px-3 py-1 rounded-full inline-block">
                    GPA: {edu.gpa}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 mt-4">
                {edu.highlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start text-sm text-slate-300"
                  >
                    <span className="text-purple-400 mr-2 font-bold">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
