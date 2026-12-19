"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Github,
  Globe,
  Instagram,
  Mail,
  MessageSquare,
  RotateCw,
} from "lucide-react";
import {
  PROFILE,
  PROJECT_SLOTS,
  SOCIAL_LINK_SLOTS,
  type ProjectSlot,
  type SocialLinkSlot,
} from "@/data/profile";
import BlurText from "@/components/reactbits/BlurText";
import DecryptedText from "@/components/reactbits/DecryptedText";
import FlipCard from "@/components/reactbits/FlipCard";
import GlassIcons, {
  type GlassIconsItem,
} from "@/components/reactbits/GlassIcons";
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

const CARD_ORB_STYLES: Record<
  ProjectSlot["accent"],
  {
    orb: string;
    ring: string;
    tag: string;
    backGlow: string;
  }
> = {
  amber: {
    orb: "from-amber-200/80 via-orange-300/45 to-transparent",
    ring: "border-amber-200/30",
    tag: "text-amber-200/90",
    backGlow: "from-amber-200/15 via-transparent to-transparent",
  },
  sky: {
    orb: "from-sky-300/80 via-cyan-300/45 to-transparent",
    ring: "border-sky-300/30",
    tag: "text-sky-200/90",
    backGlow: "from-sky-300/15 via-transparent to-transparent",
  },
  violet: {
    orb: "from-indigo-300/80 via-purple-300/45 to-transparent",
    ring: "border-indigo-300/30",
    tag: "text-indigo-200/90",
    backGlow: "from-indigo-300/15 via-transparent to-transparent",
  },
};

function SocialGlyph({ icon }: { icon: SocialLinkSlot["icon"] }) {
  switch (icon) {
    case "instagram":
      return <Instagram strokeWidth={1.75} />;
    case "twitter":
      return <MessageSquare strokeWidth={1.75} />;
    case "github":
      return <Github strokeWidth={1.75} />;
    case "medium":
      return <BookOpen strokeWidth={1.75} />;
    case "mail":
      return <Mail strokeWidth={1.75} />;
    default:
      return <Globe strokeWidth={1.75} />;
  }
}

function ScrollDivider({ label }: { label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "end 45%"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24 });
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.3, 1, 1]);

  return (
    <div ref={ref} className="mx-auto max-w-5xl px-5 sm:px-8">
      <div className="flex items-center gap-4">
        <motion.span
          style={{ opacity }}
          className="shrink-0 font-heading text-[11px] font-medium tracking-[0.2em] uppercase text-amber-200/85"
        >
          {label}
        </motion.span>
        <div className="relative h-px flex-1 overflow-hidden bg-white/[0.12]">
          <motion.div
            style={{ scaleX }}
            className="h-full origin-left bg-gradient-to-r from-amber-200/85 via-sky-300/75 to-transparent"
          />
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [scrolled, setScrolled] = useState(false);
  const [selectedLink, setSelectedLink] = useState<SocialLinkSlot | null>(null);

  const heroRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const linksRef = useRef<HTMLElement>(null);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, {
    stiffness: 140,
    damping: 26,
  });

  // SCENE A (Twilight Anime Sky) -> crossfades out on scroll
  const skyOpacity = useTransform(pageProgress, [0, 0.16, 0.34], [1, 0.9, 0]);
  const skyScale = useTransform(pageProgress, [0, 0.36], [1.04, 1.15]);
  const skyY = useTransform(pageProgress, [0, 0.36], ["0%", "-6%"]);

  // SCENE B (Japanese Night City Anime) -> crossfades in on scroll
  const cityOpacity = useTransform(pageProgress, [0.14, 0.36, 1], [0, 1, 1]);
  const cityScale = useTransform(
    pageProgress,
    [0.14, 0.45, 1],
    [1.14, 1.04, 1.08]
  );
  const cityY = useTransform(pageProgress, [0.18, 1], ["4%", "-4%"]);

  const wavesOpacity = useTransform(pageProgress, [0.22, 0.42], [0, 0.34]);

  // Hero exit motion
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroContentY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.68], [1, 0]);

  // Subtle pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 65, damping: 20 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 65, damping: 20 });

  // Section scroll reveals
  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start 90%", "start 35%"],
  });
  const aboutY = useTransform(aboutScroll, [0, 1], [54, 0]);
  const aboutOpacity = useTransform(aboutScroll, [0, 0.85], [0, 1]);
  const aboutScale = useTransform(aboutScroll, [0, 1], [0.96, 1]);

  const { scrollYProgress: projectsScroll } = useScroll({
    target: projectsRef,
    offset: ["start 92%", "start 38%"],
  });
  const projectsY = useTransform(projectsScroll, [0, 1], [60, 0]);
  const projectsOpacity = useTransform(projectsScroll, [0, 0.85], [0, 1]);

  const { scrollYProgress: linksScroll } = useScroll({
    target: linksRef,
    offset: ["start 92%", "start 42%"],
  });
  const linksY = useTransform(linksScroll, [0, 1], [48, 0]);
  const linksOpacity = useTransform(linksScroll, [0, 0.85], [0, 1]);

  const isCityTheme = activeSection !== "home";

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

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
    const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
    pointerX.set(nx * -16);
    pointerY.set(ny * -10);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const glassSocialItems = useMemo<GlassIconsItem[]>(
    () =>
      SOCIAL_LINK_SLOTS.map((slot) => ({
        id: slot.id,
        label: slot.label,
        color: slot.color,
        icon: <SocialGlyph icon={slot.icon} />,
        href: slot.url,
        target: slot.url ? "_blank" : undefined,
        onClick: (e) => {
          if (!slot.url) {
            e.preventDefault();
          }
          setSelectedLink(slot);
        },
      })),
    []
  );

  return (
    <ClickSpark
      sparkColor={
        isCityTheme
          ? ["#FDE68A", "#7DD3FC", "#FFFFFF"]
          : ["#93C5FD", "#E0E7FF", "#FFFFFF"]
      }
      sparkSize={10}
      sparkRadius={22}
      sparkCount={8}
      duration={400}
      className="relative min-h-screen bg-[#0B0D14] text-[#FAFAFA]"
    >
      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        className="relative min-h-screen"
      >
        {/* FIXED DUAL-SCENE ANIME STAGE */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090D16]"
        >
          {/* SCENE A: Twilight Anime Sky */}
          <motion.div
            style={{
              opacity: skyOpacity,
              scale: skyScale,
              y: skyY,
              x: smoothPointerX,
            }}
            className="absolute -inset-6 will-change-transform"
          >
            <motion.img
              style={{ y: smoothPointerY }}
              src="/images/hero-anime.jpg"
              alt=""
              className="h-full w-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090D16]/68 via-[#090D16]/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#090D16]/35 via-transparent to-[#090D16]/85" />
          </motion.div>

          {/* SCENE B: Japanese Night City Anime */}
          <motion.div
            style={{
              opacity: cityOpacity,
              scale: cityScale,
              y: cityY,
              x: smoothPointerX,
            }}
            className="absolute -inset-6 will-change-transform"
          >
            <motion.img
              style={{ y: smoothPointerY }}
              src="/images/city-night-anime.jpg"
              alt=""
              className="h-full w-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080C15]/82 via-[#080C15]/58 to-[#080C15]/30" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#080C15]/50 via-transparent to-[#080C15]/85" />
          </motion.div>

          {/* Subtle Interactive WebGL2 Waves Overlay */}
          <motion.div
            style={{ opacity: wavesOpacity }}
            className="absolute inset-0 mix-blend-screen"
          >
            <Waves
              lineColor="#33415C"
              accentColor="#FDE68A"
              backgroundColor="transparent"
              spacing={24}
              lineWidth={0.9}
              amplitude={20}
              speed={0.4}
              mouseInteraction={true}
              mouseRadius={180}
              mouseStrength={0.9}
              clickRipple={true}
              fade={0.4}
              opacity={0.72}
            />
          </motion.div>
        </div>

        {/* STICKY TOP NAVBAR */}
        <header
          className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
            scrolled
              ? "border-b border-white/[0.1] bg-[#080C15]/70 backdrop-blur-md"
              : "border-b border-transparent bg-gradient-to-b from-[#080C15]/60 to-transparent"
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
                        className={`absolute inset-0 rounded-full border ${
                          isCityTheme
                            ? "border-amber-200/30 bg-amber-200/12"
                            : "border-sky-200/30 bg-white/12"
                        }`}
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <motion.div
            style={{ scaleX: smoothProgress }}
            className="h-[2px] origin-left bg-gradient-to-r from-sky-300 via-amber-200 to-cyan-300"
          />
        </header>

        <main className="relative z-10">
          {/* SECTION 1: HOME (TWILIGHT ANIME SKY) */}
          <section
            id="home"
            ref={heroRef}
            className="relative flex min-h-[100svh] items-center"
          >
            <motion.div
              style={{ y: heroContentY, opacity: heroContentOpacity }}
              className="mx-auto w-full max-w-5xl px-5 pt-24 pb-20 sm:px-8"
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
                className="font-heading text-5xl font-bold leading-[1.02] tracking-[-0.03em] text-white drop-shadow-[0_6px_28px_rgba(9,13,22,0.5)] sm:text-7xl lg:text-[5.5rem]"
              />

              <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-200/90 drop-shadow-sm sm:text-lg">
                {PROFILE.subtitle || "Scroll ke bawah untuk menjelajah."}
              </p>

              <div className="mt-9 flex items-center gap-4">
                <Magnet padding={48} magnetStrength={3.5} tilt={6}>
                  <a
                    href="#about"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/25 bg-white/15 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#090D16]"
                  >
                    <span>Mulai scroll</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </a>
                </Magnet>
              </div>
            </motion.div>

            <motion.div
              style={{ opacity: heroContentOpacity }}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-zinc-200/80"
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

          {/* SECTION 2: ABOUT */}
          <div className="pt-14">
            <ScrollDivider label="01 · About" />
          </div>

          <section
            id="about"
            ref={aboutRef}
            className="mx-auto flex min-h-[76svh] max-w-5xl scroll-mt-16 items-center px-5 py-20 sm:px-8"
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
                className="font-heading text-4xl font-bold tracking-[-0.03em] text-white drop-shadow-sm sm:text-6xl"
                encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-amber-200/80 sm:text-6xl"
              />

              <p className="mt-8 text-lg leading-relaxed text-zinc-200/95 drop-shadow-sm sm:text-2xl sm:leading-relaxed">
                {PROFILE.bio ||
                  "Slot perkenalan masih kosong. Nanti kamu bisa mengisi cerita singkat tentang dirimu di src/data/profile.ts."}
              </p>

              <p className="mt-8 text-xs tracking-[0.18em] uppercase text-amber-200/70">
                {PROFILE.name}
              </p>
            </motion.div>
          </section>

          {/* SECTION 3: PROJECTS — INTERACTIVE 3D DRAG & CLICK FLIP CARDS */}
          <ScrollDivider label="02 · Projects" />

          <section
            id="projects"
            ref={projectsRef}
            className="mx-auto flex min-h-[90svh] max-w-5xl scroll-mt-16 items-center px-5 py-24 sm:px-8"
          >
            <motion.div
              style={{ y: projectsY, opacity: projectsOpacity }}
              className="w-full will-change-transform"
            >
              <div className="mb-14 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <DecryptedText
                    text="Projects"
                    animateOn="view"
                    sequential={true}
                    speed={40}
                    className="font-heading text-4xl font-bold tracking-[-0.03em] text-white drop-shadow-sm sm:text-6xl"
                    encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-amber-200/80 sm:text-6xl"
                  />
                  <p className="mt-2 text-sm text-zinc-300/80">
                    Klik atau drag kartu untuk membaliknya.
                  </p>
                </div>
                <span className="text-xs text-zinc-400">
                  Interactive 3D Flip · Slot kosong
                </span>
              </div>

              {/* Staggered Floating 3D FlipCards */}
              <div className="flex flex-wrap items-center justify-center gap-8 lg:flex-nowrap lg:justify-between">
                {PROJECT_SLOTS.map((slot, idx) => {
                  const style = CARD_ORB_STYLES[slot.accent];
                  const offsetClass =
                    idx === 1
                      ? "lg:-translate-y-7"
                      : idx === 2
                        ? "lg:translate-y-4"
                        : "";

                  return (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.55,
                        delay: idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={offsetClass}
                    >
                      <FlipCard
                        width={292}
                        height={360}
                        radius={28}
                        tilt={true}
                        tiltMax={13}
                        glare={true}
                        glareOpacity={0.24}
                        draggable={true}
                        flipOnClick={true}
                        background="rgba(13, 18, 30, 0.72)"
                        shadowColor="#04070D"
                        shadowOpacity={0.55}
                        ariaLabel={`Flip ${slot.title}`}
                        front={
                          <div
                            className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border ${style.ring} bg-[#0D121E]/75 p-6 backdrop-blur-md`}
                          >
                            {/* Floating Glowing Bubble Orb */}
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-gradient-to-br ${style.orb} blur-2xl`}
                            />
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute top-14 right-8 h-20 w-20 rounded-full border ${style.ring} bg-white/[0.04] shadow-[inset_0_1px_12px_rgba(255,255,255,0.2)] backdrop-blur-sm`}
                            />

                            <div className="relative flex items-center justify-between">
                              <span
                                className={`font-heading text-xs font-semibold tracking-[0.2em] ${style.tag}`}
                              >
                                {slot.number}
                              </span>
                              <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[11px] text-zinc-300">
                                {slot.tagline}
                              </span>
                            </div>

                            <div className="relative mt-auto">
                              <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                                {slot.title}
                              </h3>
                              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-zinc-400">
                                <span>Klik / geser kartu</span>
                                <RotateCw
                                  className="h-3.5 w-3.5 text-zinc-300"
                                  aria-hidden="true"
                                />
                              </div>
                            </div>
                          </div>
                        }
                        back={
                          <div
                            className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[28px] border ${style.ring} bg-[#090D16]/90 p-6 backdrop-blur-lg`}
                          >
                            <div
                              aria-hidden="true"
                              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.backGlow}`}
                            />

                            <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
                              <span
                                className={`font-heading text-xs font-semibold tracking-[0.18em] ${style.tag}`}
                              >
                                DETAIL · {slot.number}
                              </span>
                              <RotateCw
                                className="h-3.5 w-3.5 text-zinc-400"
                                aria-hidden="true"
                              />
                            </div>

                            <div className="relative my-auto">
                              <h3 className="font-heading text-xl font-semibold text-white">
                                {slot.title}
                              </h3>
                              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                                {slot.backDetails}
                              </p>
                            </div>

                            <div className="relative border-t border-white/10 pt-3.5">
                              {slot.url ? (
                                <a
                                  href={slot.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200 hover:text-white"
                                >
                                  <span>Buka proyek</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                              ) : (
                                <span className="text-xs text-zinc-500">
                                  Belum ada link · edit di profile.ts
                                </span>
                              )}
                            </div>
                          </div>
                        }
                      />
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          {/* SECTION 4: LINKS — 3D OPTICAL REFRACTIVE GLASS ICONS FOR SOSMED */}
          <ScrollDivider label="03 · Links" />

          <section
            id="links"
            ref={linksRef}
            className="mx-auto flex min-h-[80svh] max-w-5xl scroll-mt-16 items-center px-5 py-24 sm:px-8"
          >
            <motion.div
              style={{ y: linksY, opacity: linksOpacity }}
              className="w-full will-change-transform"
            >
              <div className="mx-auto max-w-2xl text-center">
                <div className="flex justify-center">
                  <DecryptedText
                    text="Links"
                    animateOn="view"
                    sequential={true}
                    speed={40}
                    className="font-heading text-4xl font-bold tracking-[-0.03em] text-white drop-shadow-sm sm:text-6xl"
                    encryptedClassName="font-heading text-4xl font-bold tracking-[-0.03em] text-amber-200/80 sm:text-6xl"
                  />
                </div>
                <p className="mt-3 text-sm text-zinc-300/80 sm:text-base">
                  Arahkan kursor atau klik ikon kaca untuk terhubung ke sosmed.
                </p>
              </div>

              {/* 3D Layered Frosted Optical Glass Icons */}
              <div className="mt-14 rounded-[2rem] border border-white/10 bg-[#080C15]/45 px-6 pt-12 pb-16 backdrop-blur-md sm:px-10 sm:pt-14 sm:pb-20">
                <GlassIcons
                  items={glassSocialItems}
                  size={84}
                  gap={48}
                  columns={6}
                  roundness={26}
                  refraction={1.15}
                  bevel={0.95}
                  dispersion={0.9}
                  frost={0.5}
                  shine={0.9}
                  plate="tilt"
                  tilt={14}
                  hover="lift"
                  parallax={0.85}
                  labels="always"
                  theme="dark"
                />

                {/* Live Selected Platform Readout Pill */}
                <div className="mt-12 flex justify-center">
                  <div className="inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.05] px-5 py-2.5 text-xs text-zinc-300 backdrop-blur-sm">
                    {selectedLink ? (
                      <>
                        <span className="font-heading font-semibold text-white">
                          {selectedLink.label}
                        </span>
                        <span className="text-zinc-500">·</span>
                        <span className="text-amber-200/90">
                          {selectedLink.url
                            ? selectedLink.handle
                            : `${selectedLink.handle} (isi URL di src/data/profile.ts)`}
                        </span>
                      </>
                    ) : (
                      <span>
                        Slot sosmed siap diisi URL-nya di{" "}
                        <code className="text-amber-200/90">
                          src/data/profile.ts
                        </code>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Clean Footer */}
          <footer className="border-t border-white/[0.1] bg-[#080C15]/55 backdrop-blur-sm">
            <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-8">
              <p>
                © {new Date().getFullYear()} {PROFILE.name}
              </p>
              <a
                href="#home"
                className="text-zinc-300 transition-colors hover:text-amber-200"
              >
                Kembali ke atas
              </a>
            </div>
          </footer>
        </main>
      </div>
    </ClickSpark>
  );
}
