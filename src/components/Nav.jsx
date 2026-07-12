import { useEffect, useState } from "react";
import { Menu, X, FlaskConical } from "lucide-react";
import { profile } from "../data";

const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#focus", label: "Focus" },
  { href: "#project", label: "Project" },
  { href: "#journey", label: "Journey" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "border-b border-line bg-deep/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-offwhite">
          <FlaskConical className="h-5 w-5 text-teal" strokeWidth={1.75} />
          Vishal M
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="tag-label text-xs uppercase text-steel transition-colors hover:text-teal"
            >
              {l.label}
            </a>
          ))}
          <a
            href={profile.resumeFile}
            download
            className="tag-label rounded-none border border-teal/40 px-4 py-2 text-xs uppercase text-teal transition-colors hover:bg-teal hover:text-deep"
          >
            Resume
          </a>
        </div>

        <button
          className="text-offwhite md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line bg-deep/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="tag-label text-xs uppercase text-steel hover:text-teal"
              >
                {l.label}
              </a>
            ))}
            <a
              href={profile.resumeFile}
              download
              className="tag-label w-fit border border-teal/40 px-4 py-2 text-xs uppercase text-teal"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
