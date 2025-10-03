import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Suraj Doddi | Software Engineer & Data Scientist",
  description: "Software Engineer and Data Scientist specializing in machine learning, and data analytics. MS Computer Science student at University of Florida.",
  keywords: ["Software Engineer", "Data Scientist", "Machine Learning", "React", "Python", "TypeScript"],
  authors: [{ name: "Suraj Doddi" }],
  openGraph: {
    title: "Suraj Doddi | Software Engineer & Data Scientist",
    description: "Software Engineer and Data Scientist specializing in  development, machine learning, and data analytics.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suraj Doddi | Software Engineer & Data Scientist",
    description: "Software Engineer and Data Scientist specializing in  development, machine learning, and data analytics.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Suraj Doddi",
              jobTitle: "Software Engineer | Data Scientist",
              url: "https://surajdoddi.com",
              email: "mailto:surajdoddi64@gmail.com",
              telephone: "+1-352-246-7027",
              sameAs: [
                "https://github.com/SurajDoddi",
                "https://linkedin.com/in/DoddiSuraj",
              ],
              alumniOf: [
                {
                  "@type": "EducationalOrganization",
                  name: "Bennett University",
                },
                {
                  "@type": "EducationalOrganization",
                  name: "University of Florida",
                },
              ],
            }),
          }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}

