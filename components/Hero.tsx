"use client";

import { Github, Linkedin, Mail, User, Briefcase, Code, Lightbulb, Award, Phone, X, ExternalLink } from "lucide-react";
import { personalInfo } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigationButtons = [
  { href: '/about', label: 'About Me', icon: User, gradient: 'from-blue-500 to-blue-600' },
  { href: '/experience', label: 'Experience', icon: Briefcase, gradient: 'from-blue-600 to-blue-700' },
  { href: '/projects', label: 'Projects', icon: Code, gradient: 'from-blue-500 to-indigo-600' },
  { href: '/skills', label: 'My Skills', icon: Lightbulb, gradient: 'from-indigo-500 to-blue-600' },
  { href: '/achievements', label: 'Achievements', icon: Award, gradient: 'from-blue-600 to-amber-600' },
];

export default function Hero() {
  const [showConnectModal, setShowConnectModal] = useState(false);

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-purple-400 to-violet-400 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full opacity-15 animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-20 right-1/3 w-18 h-18 bg-gradient-to-r from-indigo-400 to-blue-400 rounded-full opacity-25 animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-4xl w-full text-center space-y-8 animate-fade-in relative z-10">
        {/* Profile Image */}
        <div className="relative inline-block mb-8">
          <div className="w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-gradient-to-r from-purple-400 to-violet-400 shadow-2xl mx-auto animate-glow">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-violet-400/20 rounded-full"></div>
            <div 
              className="w-full h-full bg-cover bg-no-repeat relative z-10"
              style={{
                backgroundImage: 'url(/profile.jpg)',
                backgroundPosition: 'center 25%',
                backgroundSize: 'cover'
              }}
            />
          </div>
        </div>

        {/* Introduction */}
        <div className="space-y-5">
          <p className="text-base md:text-lg text-purple-300 font-medium uppercase tracking-wider animate-bounce">
            👋 Hi, I'm
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
            <span className="gradient-text animate-glow">Suraj Doddi</span>
          </h1>
          <p className="text-lg md:text-xl text-violet-200 font-medium max-w-2xl mx-auto leading-relaxed">
            🚀 Software Engineer & Data Scientist
          </p>
          <p className="text-base text-purple-300 max-w-2xl mx-auto">
            Building scalable systems and data-driven solutions
          </p>
        </div>

        {/* Navigation Buttons */}
            <div className="flex flex-wrap gap-4 justify-center pt-10 max-w-4xl mx-auto">
              {navigationButtons.map((button, index) => {
                const Icon = button.icon;
                return (
                  <Link
                    key={button.href}
                    href={button.href}
                    className="group relative flex items-center gap-3 px-8 py-4 glass rounded-2xl hover:scale-110 transition-all duration-300 border-2 border-gradient-to-r hover:shadow-2xl hover:shadow-purple-500/50"
                    style={{
                      opacity: 0,
                      animation: `fade-in 0.8s ease-out forwards ${index * 100}ms`,
                    }}
                  >
                    <div className={`p-2 bg-gradient-to-br ${button.gradient} rounded-xl group-hover:scale-125 transition-transform shadow-lg`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      {button.label}
                    </span>
                  </Link>
                );
              })}
            </div>

        {/* Let's Connect Button */}
        <div className="flex justify-center pt-8">
          <button
            onClick={() => setShowConnectModal(true)} 
            className="group px-10 py-4 bg-gradient-to-r from-purple-500 via-violet-500 to-blue-500 hover:from-purple-600 hover:via-violet-600 hover:to-blue-600 rounded-2xl font-bold text-white text-lg shadow-2xl transition-all duration-300 flex items-center gap-3 hover:scale-105 animate-glow"
          >
            <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            💬 Let's Chat
          </button>
        </div>
      </div>

      {/* Connect Modal */}
      {showConnectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowConnectModal(false)}></div>
          
          <div className="relative glass rounded-3xl p-8 max-w-md w-full shadow-2xl animate-scale-in">
            {/* Close Button */}
            <button
              onClick={() => setShowConnectModal(false)}
              className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition-all"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            {/* Header */}
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">Get In Touch</h3>
              <p className="text-slate-400 text-sm">Choose your preferred way to connect</p>
            </div>

            {/* Contact Options */}
            <div className="space-y-4">
              {/* LinkedIn */}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass p-4 rounded-2xl hover:bg-white/15 transition-all hover:scale-105 group"
              >
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl group-hover:scale-110 transition-transform">
                  <Linkedin className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white">LinkedIn</p>
                  <p className="text-sm text-slate-400">Professional Profile</p>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 glass p-4 rounded-2xl hover:bg-white/15 transition-all hover:scale-105 group"
              >
                <div className="p-3 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl group-hover:scale-110 transition-transform">
                  <Github className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white">GitHub</p>
                  <p className="text-sm text-slate-400">View my code</p>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-4 glass p-4 rounded-2xl hover:bg-white/15 transition-all hover:scale-105 group"
              >
                <div className="p-3 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white">Email</p>
                  <p className="text-sm text-slate-400">{personalInfo.email}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>

              {/* Phone */}
              <a
                href={`tel:${personalInfo.phone.replace(/[^\d+]/g, "")}`}
                className="flex items-center gap-4 glass p-4 rounded-2xl p-4 rounded-2xl hover:bg-white/15 transition-all hover:scale-105 group"
              >
                <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-white">Phone</p>
                  <p className="text-sm text-slate-400">{personalInfo.phone}</p>
                </div>
                <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}