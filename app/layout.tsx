import { SideNav } from "@/components/layout/SideNav";
import { Footer } from "@/components/home-sections/Footer";
import { TopButton } from "@/components/ui/TopButton";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import type { Metadata } from "next";
import { Geist, Bricolage_Grotesque } from "next/font/google";
import { TocProvider } from "@/lib/toc-context";
import { GrainGradient } from "@paper-design/shaders-react";
import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.arturmedeiros.com.br"),
  title: "Artur Medeiros - UI & Product Designer",
  description:
    "UI & Product Designer de São Paulo. Um arquivo evergreen de projetos, escritos e experimentos.",
  openGraph: {
    title: "Artur Medeiros - UI & Product Designer",
    description:
      "UI & Product Designer baseado em São Paulo. Um arquivo evergreen de projetos, escritos e experimentos.",
    url: "https://www.arturmedeiros.com.br",
    siteName: "Artur Medeiros",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Artur Medeiros - UI & Product Designer",
    description:
      "UI & Product Designer baseado em São Paulo. Um arquivo evergreen de projetos, escritos e experimentos.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${bricolage.variable}`}
    >
      <Analytics />
      <body className="min-h-full flex flex-col text-night-black">
        <GrainGradient
          width="100%"
          height="100%"
          colors={["#DAD7CD", "#A3B18A", "#588157", "#3A5A40", "#344E41"]}
          colorBack="#BBC6BB20"
          softness={2}
          intensity={0.3}
          noise={0.2}
          shape="corners"
          speed={1}
          className="fixed -z-10 inset-0 opacity-60"
        />
        <MotionConfig reducedMotion="user">
          <SmoothScroll />
          <TocProvider>
            <SideNav />
            {children}
          </TocProvider>
          <Footer />
          <TopButton/>
        </MotionConfig>
      </body>
    </html>
  );
}
