"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, FileDown, Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    // Intersection Observer for active section
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 to-blue-900/95 backdrop-blur-xl shadow-2xl border-b border-blue-400/30">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-blue-400 to-amber-300 bg-clip-text text-transparent hover:from-blue-200 hover:via-blue-300 hover:to-amber-200 transition-all duration-300 hover:scale-105"
          >
            ✨ Suraj Doddi
          </Link>

          {/* Desktop Navigation */}
          <div className="flex items-center space-x-6">
            {pathname !== "/" && (
              <Link
                href="/"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg"
              >
                🏠 Back to Home
              </Link>
            )}
            <button
              onClick={() => {
                // Try to download resume, if fails, show email instruction
                const link = document.createElement('a');
                link.href = '/resume.pdf';
                link.download = 'Suraj_Doddi_Resume.pdf';
                link.click();
                
                // Show alert if download fails
                setTimeout(() => {
                  alert('Resume download not available. Please email me at surajdoddi64@gmail.com to request my resume.');
                }, 1000);
              }}
              className="px-4 py-2 bg-gradient-to-r from-blue-600 via-blue-700 to-amber-600 hover:from-blue-700 hover:via-blue-800 hover:to-amber-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center gap-2 hover:scale-105 shadow-lg"
            >
              <FileDown className="w-4 h-4" />
              📄 Resume
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}