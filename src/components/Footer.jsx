import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-offwhite px-6 py-8 text-ink">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="tag-label text-xs uppercase text-ink/50">
          © {new Date().getFullYear()} {profile.name} · Chemical Engineering Portfolio
        </p>
        <p className="tag-label text-xs uppercase text-ink/40">Built for core industry roles</p>
      </div>
    </footer>
  );
}
