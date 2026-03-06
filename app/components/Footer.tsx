export default function Footer() {
  return (
    <footer className="bg-[#08080c] border-t border-[rgba(245,166,35,0.1)] px-8 md:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-2 relative z-10">
      <span className="font-mono text-[0.6rem] tracking-[0.1em] text-[#7a7570]">
        © 2025 Mehul Jain · NIT Surat
      </span>
      <span className="font-mono text-[0.6rem] tracking-[0.1em] text-[#7a7570]">
        Built with Next.js · Framer Motion · Tailwind CSS
      </span>
    </footer>
  );
}
