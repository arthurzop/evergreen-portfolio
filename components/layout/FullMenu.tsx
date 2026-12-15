"use client";
import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { scrollToSection, setSmoothScrollLocked } from "@/lib/smooth-scroll";

const menuItems = [
  { href: "/", label: "Home", number: "01" },
  { href: "/projects", label: "Projetos", number: "02" },
  { href: "/writing", label: "Escrita", number: "03" },
  { href: "/visuals", label: "Visuals", number: "04" },
  { href: "/#about", label: "Sobre mim", number: "05" },
];

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
  exit: {},
};

const row: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.6, ease: "easeOut" } },
  exit: { y: "110%", transition: { duration: 0.25, ease: "easeIn" } },
};

export function FullMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    setSmoothScrollLocked(true);
    document.body.style.overflow = "hidden";

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      setSmoothScrollLocked(false);
    };
  }, [open, onClose]);

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    onClose();
    if (href.startsWith("/#") && pathname === "/") {
      e.preventDefault();
      const id = href.slice(2);
      window.setTimeout(() => scrollToSection(id), 500);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="full-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          initial={{ clipPath: "circle(0px at 100% 0%)" }}
          animate={{ clipPath: "circle(150% at 100% 0%)" }}
          exit={{ clipPath: "circle(0px at 100% 0%)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col bg-off-white/90 backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between px-6 py-6 md:px-24">
            <span className="font-bricolage text-sm uppercase tracking-widest text-gs-500">
              artur medeiros
            </span>
            <button
              onClick={onClose}
              aria-label="Fechar menu"
              className="flex items-center justify-center rounded-full border border-white/30 bg-white/45 p-3 text-gs-700 shadow-sm backdrop-blur-md transition-colors hover:bg-white/65 hover:text-night-black cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <motion.nav
            variants={list}
            initial="hidden"
            animate="show"
            exit="exit"
            className="flex flex-1 flex-col justify-center gap-4 px-6 md:px-24"
          >
            {menuItems.map(({ href, label, number }) => {
              const isActive = pathname === href;
              return (
                <div key={href} className="overflow-hidden">
                  <motion.div variants={row}>
                    <Link
                      href={href}
                      onClick={(e) => handleClick(e, href)}
                      className="group flex items-baseline gap-4 md:gap-8 py-1"
                    >
                      <span className="font-geist text-sm text-gs-500 md:text-base">
                        {number}
                      </span>
                      <span
                        className={`font-bricolage text-5xl font-bold leading-tight transition-colors md:text-8xl ${
                          isActive
                            ? "text-green-700"
                            : "text-night-black group-hover:text-green-700"
                        }`}
                      >
                        {label}
                      </span>
                      <ArrowUpRight
                        size={28}
                        className="self-center text-gs-500 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100 group-hover:text-green-700 md:size-10"
                      />
                    </Link>
                  </motion.div>
                </div>
              );
            })}
          </motion.nav>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex flex-col gap-2 px-6 pb-8 font-geist text-sm text-gs-600 md:flex-row md:justify-between md:px-24 items-center"
          >
            <span>arturmedeiros.com.br</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
