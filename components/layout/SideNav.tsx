"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { motion, type Variants } from "motion/react";
import * as L from "lucide-react";
import { useToc } from "@/lib/toc-context";
import { FullMenu } from "@/components/layout/FullMenu";

const navItems = [
  { href: "/", icon: L.Home, label: "Home" },
  { href: "/projects", icon: L.Globe, label: "Projects" },
  { href: "/writing", icon: L.Feather, label: "Writing" },
  { href: "/visuals", icon: L.Images, label: "Visuals" },
  { href: "/#about", icon: L.Info, label: "About me" },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export default function SideNav() {
  const pathname = usePathname();
  const { items, activeId } = useToc();
  const activeIndex = items.findIndex((i) => i.id === activeId);
  const number =
    activeIndex >= 0 ? String(activeIndex + 1).padStart(2, "0") : null;
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  function handleHomeClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <>
      {/* ── Desktop: pill vertical fixa na lateral ── */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden lg:flex fixed flex-col w-24 mx-4 h-full items-center justify-center left-0 z-10"
      >
        {number && (
          <div className="bg-white/30 fixed top-38 w-fit h-30 rounded-full flex items-center justify-center pb-5 px-4.5 border border-white/20 backdrop-blur-sm">
            <p className="text-xl font-semibold text-green-600">{number}</p>
          </div>
        )}
        <div className="flex flex-col h-auto rounded-full border border-white/30 bg-white/45 shadow-sm backdrop-blur-md px-3 py-12 gap-16 justify-center items-center">
          <Link
            href="/"
            onClick={handleHomeClick}
            className="text-night-black [writing-mode:vertical-rl] text-nowrap font-semibold text-xl cursor-pointer transition-colors hover:text-gs-700"
          >
            artur medeiros
          </Link>
          <motion.nav
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-3 items-center divide-gray-300/70 divide-y"
          >
            {navItems.map(({ href, icon: Icon, label }) => {
              const isActive = pathname === href;
              return (
                <motion.div key={href} variants={item} className="pb-2">
                  <Link
                    href={href}
                    title={label}
                    aria-label={label}
                    onClick={href === "/" ? handleHomeClick : undefined}
                    className={`block transition-colors ${
                      isActive
                        ? "text-green-700"
                        : "text-gray-600 hover:text-green-700"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.5} />
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="flex lg:hidden fixed top-4 rounded-full inset-x-0 md:inset-x-18 z-20 h-14 items-center justify-between mx-4 border border-white/30 bg-white/45 py-4 px-6 shadow-sm backdrop-blur-md"
      >
        <Link
          href="/"
          onClick={handleHomeClick}
          className="text-night-black text-nowrap font-semibold text-xl cursor-pointer tracking-tight transition-colors hover:text-gs-700"
        >
          artur medeiros
        </Link>
        <button
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
          className="cursor-pointer text-gray-600 transition-colors hover:text-green-700"
        >
          <L.Menu size={20} strokeWidth={1.5} />
        </button>
      </motion.div>

      <FullMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
