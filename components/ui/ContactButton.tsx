"use client";
import { useState } from "react";
import * as L from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { scrollToSection } from "@/lib/smooth-scroll";



export default function ContactButton() {
  const [hovered, setHovered] = useState(false);

  function handleClick(e: React.MouseEvent) {
    const isHome = window.location.pathname === "/";
    if (isHome) {
      e.preventDefault();
      scrollToSection("about");
    }
  }

  return (
    <Link
      href="/#about"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="isolate cursor-pointer flex items-center justify-center w-fit h-fit rounded-full border border-white/30 bg-white/45 backdrop-blur-md px-4 py-4 font-geist text-sm text-gs-700 shadow-sm overflow-hidden transition-colors hover:bg-white/65 hover:text-night-black"
    >
      <motion.span
        initial={false}
        animate={{
          width: hovered ? "auto" : 0,
          opacity: hovered ? 1 : 0,
          marginRight: hovered ? 8 : 0,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="hidden md:inline-block overflow-hidden text-nowrap"
      >
        entre em contato
      </motion.span>
      <L.ArrowDown size={18} strokeWidth={1.5} className="shrink-0" />
    </Link>
  );
}
