import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="hidden md:inline-flex w-fit items-center rounded-full border border-white/30 bg-white/45 px-8 py-3 shadow-sm backdrop-blur-md transition-colors hover:bg-white/65"
    >
      <span className="flex flex-row-reverse items-center gap-2 md:flex-col md:items-start md:gap-0">
        <span className="block text-xs text-gs-500 uppercase">Voltar</span>
        <span className="flex items-center gap-1 text-sm text-gs-700">
          <ArrowLeft size={14} />
          <span className="hidden md:block text-nowrap capitalize">{label}</span>
        </span>
      </span>
    </Link>
  );
}
