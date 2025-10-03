import { experience } from "@/lib/data";
import { Briefcase } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center">Experience</h2>
        <div className="w-20 h-1 bg-primary-600 mx-auto mb-12"></div>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200 dark:bg-primary-900"></div>

          <div className="space-y-12">
            {experience.map((job, index) => (
              <div
                key={job.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 dark:bg-primary-400 rounded-full border-4 border-white dark:border-slate-900 z-10"></div>

                {/* Content card */}
                <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all hover:scale-[1.02]">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                        <Briefcase className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold mb-1">{job.role}</h3>
                        <p className="text-lg text-primary-600 dark:text-primary-400 font-medium">
                          {job.organization}
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {job.location} • {job.period}
                        </p>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {job.highlights.map((highlight, idx) => (
                        <li
                          key={idx}
                          className={`flex items-start text-sm text-slate-700 dark:text-slate-300 ${
                            index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                          }`}
                        >
                          <span className={`text-primary-600 dark:text-primary-400 ${index % 2 === 0 ? "ml-2" : "mr-2"}`}>
                            ▸
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Spacer for timeline */}
                <div className="hidden md:block flex-1"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

