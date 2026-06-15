import Link from "next/link";

const nav = [
  { label: "Products", href: "#products" },
  { label: "AI Voice", href: "#ai-voice" },
  { label: "Why us", href: "#features" },
  { label: "Partners", href: "#partners" },
];

export function SiteHeader() {
  return (
    <div className="pointer-events-none fixed left-1/2 top-6 z-50 w-[95%] max-w-5xl -translate-x-1/2">
      <nav className="pointer-events-auto flex items-center justify-between rounded-full border border-black/10 bg-transparent px-5 py-2 backdrop-blur">
        <Link
          href="#home"
          className="font-instrument text-[28px] tracking-tight text-[#1a1a1a]"
        >
          Voxneur
        </Link>

        <div className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-sans text-[14px] text-[#1a1a1a] transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href="https://app.voxneur.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden rounded-full bg-[#0871E7] px-5 py-2 font-sans text-[14px] text-white shadow-[inset_0_-4px_4px_rgba(255,255,255,0.39)] outline-1 outline-[#0871E7] -outline-offset-1"
        >
          <span
            aria-hidden
            className="absolute left-[10%] top-[1px] h-4 w-[80%] rounded-[12px] bg-gradient-to-b from-[#DEF0FC] to-transparent transition-transform duration-300 group-hover:scale-x-105"
          />
          <span className="relative">Get started</span>
        </a>
      </nav>
    </div>
  );
}
