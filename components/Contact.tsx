import { personalInfo } from "@/lib/data";
import { Mail, Phone, MapPin, Github, Linkedin, FileDown } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">Get In Touch</h2>
        <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mb-12"></div>

        <div className="text-center mb-12">
          <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
            I'm always open to new opportunities, collaborations, or just a friendly chat about technology.
            Feel free to reach out!
          </p>
          
          {/* Resume Download Button */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => {
                // Try to download resume, if fails, show email instruction
                const link = document.createElement('a');
                link.href = '/resume.pdf';
                link.download = 'Suraj_Doddi_Resume.pdf';
                link.click();
                
                // Show alert if download fails
                setTimeout(() => {
                  alert('Resume download not available. Please email me at ' + personalInfo.email + ' to request my resume.');
                }, 1000);
              }}
              className="px-8 py-4 bg-gradient-to-r from-teal-500 via-cyan-500 to-orange-500 hover:from-teal-600 hover:via-cyan-600 hover:to-orange-600 text-white rounded-xl font-bold transition-all duration-300 flex items-center gap-3 hover:scale-105 shadow-lg"
            >
              <FileDown className="w-5 h-5" />
              📄 Download Resume
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a
            href={`mailto:${personalInfo.email}`}
            className="glass rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-105 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Email</h3>
                <p className="text-sm text-slate-300">
                  {personalInfo.email}
                </p>
              </div>
            </div>
          </a>

          <a
            href={`tel:${personalInfo.phone.replace(/[^\d+]/g, "")}`}
            className="glass rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-105 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Phone</h3>
                <p className="text-sm text-slate-300">
                  {personalInfo.phone}
                </p>
              </div>
            </div>
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-105 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
                <Linkedin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">LinkedIn</h3>
                <p className="text-sm text-slate-300">
                  Connect with me
                </p>
              </div>
            </div>
          </a>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-2xl p-6 hover:bg-white/15 transition-all hover:scale-105 group"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl group-hover:scale-110 transition-transform">
                <Github className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">GitHub</h3>
                <p className="text-sm text-slate-300">
                  Check out my code
                </p>
              </div>
            </div>
          </a>
        </div>

        <div className="glass rounded-2xl p-6 text-center">
          <div className="flex items-center justify-center gap-2 text-slate-300 mb-2">
            <MapPin className="w-5 h-5" />
            <span>{personalInfo.location}</span>
          </div>
          <p className="text-sm text-slate-400">
            Available for remote opportunities worldwide
          </p>
        </div>
      </div>
    </section>
  );
}
