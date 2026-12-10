"use client";
import { motion } from "motion/react";
import { Section } from "@/components/layout/Section";
import Link from "next/link";
import ContactButton from "@/components/ui/ContactButton";

export function Hero() {
  const easter_egg = "https://youtu.be/RKybAhTw8iE";
  return (
    <Section
      id="hero"
      className="relative justify-center items-center text-center gap-6 md:gap-12"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
        className="font-medium"
      >
        Hi! I&apos;m Artur Medeiros <br />
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
        className="font-bricolage text-[clamp(3.5rem,min(10.5vw,20vh),12.5rem)] leading-[0.85] font-semibold mix-blend-multiply text-green-900/50"
      >
        UI & Product <br />
        Designer
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
        className="flex flex-col md:text-lg px-4 text-center items-center text-gs-800 lg:max-w-3/5 gap-2"
      >
        <p>
          Pesquiso, estruturo e desenvolvo produtos digitais que alinham
          pensamento de produto, usabilidade e uma execução visual bem refinada.
          Estou sempre desenvolvendo pequenos experimentos, estudando novas
          abordagens e registrando o processo.
        </p>
      </motion.div>
      <div className="mt-4 flex flex-col gap-4 items-center font-bricolage md:absolute md:bottom-2 md:left-1/2 md:mt-0 md:-translate-x-1/2">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-center text-gs-700 md:mt-10"
        >
          @ são paulo, brasil <br />
          <Link
            href={easter_egg}
            target="_blank"
            className="hidden md:block mix-blend-multiply text-green-900/50 hover:text-green-900/90"
          >
            ฅ^•ﻌ•^ฅ
          </Link>
        </motion.p>
      </div>
      <div className="mt-2 md:absolute md:bottom-10 md:right-10 md:mt-0">
        <ContactButton />
      </div>
    </Section>
  );
}
