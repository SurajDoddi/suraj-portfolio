"use client";

import { experience } from "@/lib/data";
import { Briefcase, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export default function Experience() {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <section id="experience" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-3 text-center gradient-text">Experience</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Professional journey and key contributions across various roles
        </p>

        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500/50 to-amber-500/50"></div>

          <div className="space-y-12">
            {experience.map((job, index) => {
              const isExpanded = expandedItems.has(job.id);
              
              return (
                <div
                  key={job.id}
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                  style={{
                    opacity: 0,
                    animation: `fade-in 0.6s ease-out forwards ${index * 100}ms`,
                  }}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-blue-500 to-amber-500 rounded-full border-4 border-black/20 z-10 shadow-lg"></div>

                  {/* Content card */}
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div className="glass rounded-xl overflow-hidden hover:bg-white/15 transition-all border border-white/10">
                      {/* Clickable Header */}
                      <div
                        className="p-6 cursor-pointer"
                        onClick={() => toggleItem(job.id)}
                      >
                        <div className={`flex items-start gap-3 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                          <div className="p-2 bg-gradient-to-br from-blue-500/20 to-amber-500/20 rounded-lg flex-shrink-0">
                            <Briefcase className="w-5 h-5 text-blue-300" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <h3 className="text-xl font-bold mb-1 text-white">{job.role}</h3>
                                <p className="text-lg text-blue-300 font-medium mb-1">
                                  {job.organization}
                                </p>
                                <p className="text-sm text-slate-400">
                                  {job.location} • {job.period}
                                </p>
                              </div>
                              
                              {/* Dropdown Arrow */}
                              <div className="flex-shrink-0 pt-1">
                                {isExpanded ? (
                                  <ChevronUp className="w-5 h-5 text-blue-400 transition-transform" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-slate-400 hover:text-blue-400 transition-all" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Collapsible Content */}
                      {isExpanded && (
                        <div className="transition-all duration-300 ease-in-out">
                          <div className="px-6 pb-6 pt-0 border-t border-white/10">
                            <ul className="space-y-2 mt-4">
                              {job.highlights.map((highlight, idx) => (
                                <li
                                  key={idx}
                                  className={`flex items-start text-sm text-slate-300 ${
                                    index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""
                                  }`}
                                  style={{
                                    opacity: 0,
                                    animation: `fade-in 0.3s ease-out forwards ${idx * 50}ms`,
                                  }}
                                >
                                  <span className={`text-blue-400 ${index % 2 === 0 ? "ml-2" : "mr-2"} font-bold`}>
                                    ▸
                                  </span>
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Spacer for timeline */}
                  <div className="hidden md:block flex-1"></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

