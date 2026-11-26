
const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-slate-400">
      © {currentYear} Divinestarr Nze. Crafted with React,
      TypeScript, and Tailwind CSS.
    </footer>
  );
}
