import Link from "next/link";
import * as L from "lucide-react";

type ProjectLink = { label: string; url: string };

export function ProjectLinksBar({ links }: { links: ProjectLink[] }) {
  if (!links.length) return null;

  return (
    <div className="sticky bottom-6 z-20 flex justify-center pointer-events-none mt-10 px-4">
      <div className="pointer-events-auto flex w-fit max-w-full flex-wrap items-center justify-center gap-3 rounded-2xl md:rounded-full border border-white/30 bg-white/45 shadow-sm backdrop-blur-md px-4 py-2">
        <span className="text-xs uppercase text-gs-600 pl-2">Links:</span>
        {links.map((link) => (
          <Link
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full border border-white/30 bg-white/50 px-4 py-1 text-sm text-gs-700 shadow-sm transition-colors hover:bg-white/70 hover:text-night-black font-geist w-fit"
          >
            <span className="truncate">{link.label}</span>
            <L.ArrowUpRight size={14} strokeWidth={1.5} />
          </Link>
        ))}
      </div>
    </div>
  );
}
