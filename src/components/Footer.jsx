import { Github } from "lucide-react";
import { profile } from "../data/portfolio.js";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>Designed and built by Ajit Singh.</p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-zinc-400 transition hover:text-white"
        >
          <Github className="h-4 w-4" />
          github.com/ajit-builds
        </a>
      </div>
    </footer>
  );
}
