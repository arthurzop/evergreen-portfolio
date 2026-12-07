"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type LinkButtonProps = {
  text: string;
  href: string;
};

export default function LinkButton({ text, href }: LinkButtonProps) {
  return (
    <Link
      href={href}
      className="isolate flex md:w-fit items-center justify-center gap-2 rounded-full border border-white/30 bg-white/45 px-6 py-1.5 font-geist text-sm text-gs-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white/65 hover:text-night-black"
    >
      {text}
      <ArrowUpRight size={16} />
    </Link>
  );
}
