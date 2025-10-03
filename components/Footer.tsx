export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 text-slate-400 py-12 px-6 border-t border-slate-700">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-sm mb-2">
          © {new Date().getFullYear()} Suraj Doddi. Built with Next.js, TypeScript, and Tailwind CSS.
        </p>
        <p className="text-xs text-slate-500">
          Designed with passion. Coded with care. 🚀
        </p>
      </div>
    </footer>
  );
}

