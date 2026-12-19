"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { LINK_SLOTS, PROFILE, PROJECT_SLOTS } from "@/data/profile";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import FlowingMenu, {
  type FlowingMenuItem,
} from "@/components/reactbits/FlowingMenu";
import Magnet from "@/components/reactbits/Magnet";
import Waves from "@/components/reactbits/Waves";
import ClickSpark from "@/components/reactbits/ClickSpark";

type SectionId = "home" | "about" | "projects" | "links";

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "links", label: "Links" },
];

/**
 * Scroll-scrubbed horizon divider that draws across the screen as you scroll between sections
 */
function ScrollDivider({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 45%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.25, 1, 1]);

  return (
    <div ref={ref} className="mx-auto max-w-5xl px-5 sm:px-8">
      <div className="flex items-center gap-4">
        <motion.span
          style={{ opacity }}
          className="shrink-0 font-heading text-[11px] font-medium tracking-[0.2em] uppercase text-sky-300/75"
        >
          {label}
        </motion.span>
        <div className="relative h-px flex-1 overflow-hidden bg-white/[0.08]">
          <motion.div
            style={{ scaleX }}
            className="h-full origin-left bg-gradient-to-r from-sky-300/80 via-indigo-300/70 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);

  // Global scroll progress bar on top navbar
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothPageProgress = useSpring(pageProgress, {
    stiffness: 180,
    damping: 30,
  });

  // Hero scroll parallax (cinematic crane pull on the anime background)
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(heroScroll, [0, 1], ["0%", "24%"]);
  const heroBgScale = useTransform(heroScroll, [0, 1], [1.03, 1.16]);
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "34%"]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.72], [1, 0]);

  // Subtle desktop pointer parallax on the anime sky
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 70, damping: 20 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 70, damping: 20 });

  // About section scroll-driven depth entrance
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start 90%", "start 35%"],
  });
  const aboutY = useTransform(aboutScroll, [0, 1], [56, 0]);
  const aboutOpacity = useTransform(aboutScroll, [0, 0.85], [0, 1]);
  const aboutScale = useTransform(aboutScroll, [0, 1], [0.96, 1]);

  // Projects section scroll-driven scale & slide entrance
  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ["start 92%", "start 38%"],
  });
  const projectsY = useTransform(projectsScroll, [0, 1], [64, 0]);
  const projectsOpacity = useTransform(projectsScroll, [0, 0.85], [0, 1]);
  const projectsScale = useTransform(projectsScroll, [0, 1], [0.95, 1]);

  // Links section scroll-driven lift entrance
  const { scrollYProgress: linksScroll } = useScroll({
    target: linksRef,
    offset: ["start 92%", "start 42%"],
  });
  const linksY = useTransform(linksScroll, [0, 1], [48, 0]);
  const linksOpacity = useTransform(linksScroll, [0, 0.85], [0, 1]);

  // Track scrolled navbar appearance + active section via IntersectionObserver
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds: SectionId[] = ["home", "about", "projects", "links"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * -18);
    pointerY.set(ny * -12);
  };

  const handleHeroMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const projectItems = useMemo<FlowingMenuItem[]>(
    () =>
      PROJECT_SLOTS.map((slot) => ({
        text: slot.label,
        marquee: `${slot.title} · ${slot.description}`,
        meta: slot.url ? "Open" : "Empty",
        link: slot.url,
      })),
    []
  );

  return (
    <ClickSpark
      sparkColor={["#93C5FD", "#E0E7FF", "#FFFFFF"]}
      sparkSize={10}
      sparkRadius={22}
      sparkCount={8}
      duration={400}
      className="relative min-h-screen bg-[#0B0D14] text-[#FAFAFA]"
    >
      {/* STICKY TOP NAVBAR WITH LIVE SCROLL-TRACKED ACTIVE PILL */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/[0.09] bg-[#0B0D14]/75 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#0B0D14]/65 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            className="font-heading text-sm font-semibold tracking-tight text-white transition-opacity hover:opacity-80 sm:text-base"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Navigasi utama"
            className="flex items-center gap-0.5 sm:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative inline-flex min-h-[38px] items-center rounded-full px-3 text-xs font-medium transition-colors sm:px-3.5 sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "text-zinc-300/80 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="top-nav-active"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.1]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Hairline scroll progress line */}
        <motion.div
          style={{ scaleX: smoothPageProgress }}
          className="h-[2px] origin-left bg-gradient-to-r from-sky-300 via-indigo-300 to-amber-200/80"
        />
      </header>

      <main>
        {/* SECTION 1: CINEMATIC ANIME HERO WITH SCROLL + POINTER PARALLAX */}
        <section
          id="home"
          ref={heroRef}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          className="relative flex min-h-[100svh] items-center overflow-hidden"
        >
          {/* Anime Scenic Artwork Layer */}
          <motion.div
            style={{
              y: heroBgY,
              scale: heroBgScale,
              x: smoothPointerX,
            }}
            className="pointer-events-none absolute -inset-4 z-0 will-change-transform"
          >
            <motion.img
              style={{ y: smoothPointerY }}
              src="/images/hero-anime.jpg"
              alt="Scenic anime twilight sky"
              className="h-full w-full object-cover object-center select-none"
            />
            {/* Cinematic contrast veil on left + seamless fade into #0B0D14 at bottom */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0D14]/65 via-[#0B0D14]/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0B0D14]/35 via-transparent to-[#0B0D14]" />
          </motion.div>

          {/* Hero Typography & Action */}
          <motion.div
            style={{ y: heroContentY, opacity: heroContentOpacity }}
            className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-24 pb-20 sm:px-8"
          >
            <BlurText
              text={PROFILE.name}
              animateBy="words"
              direction="bottom"
              delay={110}
              stepDuration={0.45}
              blur={12}
              distance={30}
              trigger="load"
              className="font-heading text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(11,13,20,0.45)] sm:text-7xl lg:text-[5.5rem]"
            />

            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-200/90 drop-shadow-sm sm:text-lg">
              {PROFILE.subtitle || "Scroll ke bawah untuk menjelajah."}
            </p>

            <div className="mt-9 flex items-center gap-4">
              <Magnet padding={48} magnetStrength={3.5} tilt={6}>
                <a
                  href="#about"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/15 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#0B0D14]"
                >
                  <span>Mulai scroll</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
              </Magnet>
            </div>
          </motion.div>

          {/* Animated Scroll Indicator at Bottom */}
          <motion.div
            style={{ opacity: heroContentOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-zinc-300/80"
          >
            <span>Scroll</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="h-6 w-px bg-gradient-to-b from-sky-200 to-transparent"
            />
          </motion.div>
        </section>

        {/* LOWER INTERACTIVE ZONE (Backed by Subtle Interactive WebGL2 Waves) */}
        <div className="relative overflow-hidden bg-[#0B0D14]">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-60">
            <Waves
              lineColor="#232C42"
              accentColor="#93C5FD"
              backgroundColor="transparent"
              spacing={20}
              lineWidth={1.05}
              amplitude={24}
              speed={0.45}
              mouseInteraction={true}
              mouseRadius={180}
              mouseStrength={1.05}
              clickRipple={true}
              fade={0.35}
              opacity={0.75}
            />
          </div>

          <div className="relative z-10">
            {/* TRANSITION 01 -> ABOUT */}
            <div className="pt-12">
              <ScrollDivider label="01 · About" />
            </div>

            <section
              id="about"
              ref={aboutRef}
              className="mx-auto flex min-h-[72svh] max-w-5xl scroll-mt-16 items-center px-5 py-20 sm:px-8"
            >
              <motion.div
                style={{ y: aboutY, opacity: aboutOpacity, scale: aboutScale }}
                className="w-full max-w-3xl will-change-transform"
              >
                <DecryptedText
                  text="About"
                  animateOn="view"
                  sequential={true}
                  speed={45}
                  className="font-heading text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl"
                  encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-sky-300/70 sm:text-6xl"
                />

                <p className="mt-8 text-lg leading-relaxed text-zinc-300 sm:text-2xl sm:leading-relaxed">
                  {PROFILE.bio ||
                    "Slot perkenalan masih kosong. Nanti kamu bisa mengisi cerita singkat tentang dirimu di src/data/profile.ts."}
                </p>

                <p className="mt-8 text-xs tracking-[0.18em] uppercase text-zinc-500">
                  {PROFILE.name}
                </p>
              </motion.div>
            </section>

            {/* TRANSITION 02 -> PROJECTS */}
            <ScrollDivider label="02 · Projects" />

            <section
              id="projects"
              ref={projectsRef}
              className="mx-auto flex min-h-[82svh] max-w-5xl scroll-mt-16 items-center px-5 py-20 sm:px-8"
            >
              <motion.div
                style={{
                  y: projectsY,
                  opacity: projectsOpacity,
                  scale: projectsScale,
                }}
                className="w-full will-change-transform"
              >
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
                  <DecryptedText
                    text="Projects"
                    animateOn="view"
                    sequential={true}
                    speed={40}
                    className="font-heading text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl"
                    encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-sky-300/70 sm:text-6xl"
                  />
                  <span className="text-xs text-zinc-500">
                    Hover baris · slot masih kosong
                  </span>
                </div>

                <div className="h-[300px] w-full border-y border-white/12 sm:h-[360px]">
                  <FlowingMenu
                    items={projectItems}
                    bgColor="transparent"
                    textColor="#FAFAFA"
                    marqueeBgColor="#93C5FD"
                    marqueeTextColor="#0B0D14"
                    borderColor="rgba(255, 255, 255, 0.12)"
                    align="left"
                    showIndex={true}
                    showArrow={true}
                    dimInactive={true}
                    speed={14}
                  />
                </div>
              </motion.div>
            </section>

            {/* TRANSITION 03 -> LINKS */}
            <ScrollDivider label="03 · Links" />

            <section
              id="links"
              ref={linksRef}
              className="mx-auto flex min-h-[76svh] max-w-5xl scroll-mt-16 items-center px-5 py-20 sm:px-8"
            >
              <motion.div
                style={{ y: linksY, opacity: linksOpacity }}
                className="w-full will-change-transform"
              >
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
                  <DecryptedText
                    text="Links"
                    animateOn="view"
                    sequential={true}
                    speed={40}
                    className="font-heading text-4xl font-bold tracking-[-0.03em] text-white sm:text-6xl"
                    encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-sky-300/70 sm:text-6xl"
                  />
                  <span className="text-xs text-zinc-500">Slot kosong</span>
                </div>

                <ul className="divide-y divide-white/12 border-y border-white/12">
                  {LINK_SLOTS.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -24 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex items-center justify-between py-6 transition-colors hover:bg-white/[0.025]"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span className="text-xs tabular-nums text-zinc-600">
                          0{idx + 1}
                        </span>
                        <Magnet padding={40} magnetStrength={4}>
                          {item.url ? (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-heading text-2xl font-semibold tracking-tight text-zinc-200 transition-colors group-hover:text-sky-300 sm:text-4xl"
                            >
                              {item.label}
                            </a>
                          ) : (
                            <span className="font-heading text-2xl font-semibold tracking-tight text-zinc-300 transition-colors group-hover:text-white sm:text-4xl">
                              {item.label}
                            </span>
                          )}
                        </Magnet>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-zinc-500">
                        <span>{item.placeholder}</span>
                        <ArrowUpRight
                          className="h-4 w-4 text-zinc-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                          aria-hidden="true"
                        />
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </section>

            {/* Clean Footer */}
            <footer className="border-t border-white/[0.08]">
              <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-8">
                <p>
                  © {new Date().getFullYear()} {PROFILE.name}
                </p>
                <a
                  href="#home"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Kembali ke atas
                </a>
              </div>
            </footer>
          </div>
        </div>
      </main>
    </ClickSpark>
  );
}
