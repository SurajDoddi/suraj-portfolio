"use client";

import { skills } from "@/lib/data";
import { Code, Layout, Server, Database, Cloud, Brain, Wrench, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface SkillCategory {
  title: string;
  items: string[];
  icon: any;
  gradient: string;
  description: string;
}

const skillCategories: SkillCategory[] = [
  { 
    title: "Languages", 
    items: skills.languages, 
    icon: Code,
    gradient: "from-blue-500 to-cyan-500",
    description: "Programming languages and scripting"
  },
  { 
    title: "Frontend", 
    items: skills.frontend, 
    icon: Layout,
    gradient: "from-purple-500 to-violet-500",
    description: "User interface and client-side development"
  },
  { 
    title: "Backend", 
    items: skills.backend, 
    icon: Server,
    gradient: "from-indigo-500 to-blue-500",
    description: "Server-side development and APIs"
  },
  { 
    title: "Databases", 
    items: skills.databases, 
    icon: Database,
    gradient: "from-emerald-500 to-green-500",
    description: "Data storage and management systems"
  },
  { 
    title: "Cloud & DevOps", 
    items: skills.cloud, 
    icon: Cloud,
    gradient: "from-blue-500 to-cyan-500",
    description: "Cloud platforms and deployment tools"
  },
  { 
    title: "Machine Learning", 
    items: skills.ml, 
    icon: Brain,
    gradient: "from-pink-500 to-rose-500",
    description: "AI, ML, and data science technologies"
  },
  { 
    title: "Tools", 
    items: skills.tools, 
    icon: Wrench,
    gradient: "from-amber-500 to-orange-500",
    description: "Development and collaboration tools"
  },
];

export default function Skills() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (categoryTitle: string) => {
    setOpenDropdown(openDropdown === categoryTitle ? null : categoryTitle);
  };

  return (
    <section id="skills" className="py-20 px-6 bg-black/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-3 text-center gradient-text">Skills & Technologies</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-amber-500 mx-auto mb-6 rounded-full"></div>
        <p className="text-center text-slate-400 mb-12 max-w-2xl mx-auto">
          Technical expertise across the full development stack - Click on any category to explore detailed skills
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const isOpen = openDropdown === category.title;
            
            return (
              <div
                key={category.title}
                className={`glass rounded-xl overflow-hidden transition-all group border border-white/10 relative ${
                  isOpen ? 'bg-white/15' : 'hover:bg-white/15 hover:scale-[1.02]'
                }`}
                style={{
                  opacity: 0,
                  animation: `fade-in 0.6s ease-out forwards ${index * 100}ms`,
                  zIndex: isOpen ? 10 : 1,
                }}
              >
                {/* Header - Clickable */}
                <div 
                  className="p-6 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleDropdown(category.title);
                  }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 bg-gradient-to-br ${category.gradient} rounded-lg group-hover:scale-105 transition-transform shadow-lg`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                          {category.title}
                        </h3>
                        <p className="text-xs text-slate-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Dropdown Arrow */}
                    <div className="flex-shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-blue-400 transition-transform" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-all" />
                      )}
                    </div>
                  </div>
                  
                  {/* Skills Count Badge */}
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 text-xs font-medium bg-gradient-to-r from-blue-500/20 to-amber-500/20 text-blue-300 rounded-full border border-blue-400/30">
                      {category.items.length} Skills
                    </span>
                  </div>
                </div>

                {/* Collapsible Content */}
                {isOpen && (
                  <div className="transition-all duration-300 ease-in-out">
                    <div className="px-6 pb-6 pt-0 border-t border-white/10">
                      <div className="flex flex-wrap gap-2">
                        {category.items.map((skill, skillIndex) => (
                          <span
                            key={skill}
                            className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-blue-500/10 to-amber-500/10 hover:from-blue-500/20 hover:to-amber-500/20 text-blue-300 rounded-full border border-blue-400/30 transition-all hover:scale-105 hover:border-blue-400/50 cursor-default shadow-sm"
                            style={{
                              opacity: 0,
                              animation: `fade-in 0.3s ease-out forwards ${skillIndex * 50}ms`,
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

