import { motion } from "framer-motion";
import { ArrowDown, Download, Send } from "lucide-react";
import { profile } from "../data";
import BlueprintBackground from "./BlueprintBackground";
import ProfileBadge from "./ProfileBadge";

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden bg-deep pt-24">
      <BlueprintBackground />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-teal/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 pb-24 pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16">
        {/* Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="tag-label mb-6 inline-flex items-center gap-2 border border-line px-3 py-1 text-xs uppercase text-teal">
            <span className="h-1.5 w-1.5 animate-pulseGlow rounded-full bg-teal" />
            B.Tech Chemical Engineering · Class of 2027
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-offwhite sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>

          <p className="tag-label mt-4 text-sm uppercase text-teal sm:text-base">
            {profile.tagline}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-steellight sm:text-lg">
            {profile.objective}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeFile}
              download
              className="group inline-flex items-center gap-2 bg-teal px-6 py-3 font-medium text-deep transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-line px-6 py-3 font-medium text-offwhite transition-colors hover:border-teal hover:text-teal"
            >
              <Send className="h-4 w-4" strokeWidth={2} />
              Get in Touch
            </a>
          </div>

          <a
            href="#about"
            className="tag-label mt-14 hidden items-center gap-2 text-xs uppercase text-steel hover:text-teal sm:inline-flex"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </motion.div>

        {/* Profile photo (primary) + process schematic (backdrop) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-md py-6"
        >
          {/* schematic sits behind, scaled up and faded, as atmosphere */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="w-[135%] opacity-30 sm:opacity-40">
              <ProcessSchematic />
            </div>
          </div>

          {/* photo badge, front and center */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.35 }}
            className="relative z-10 mx-auto w-56 sm:w-64 lg:w-72"
          >
            <ProfileBadge />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessSchematic() {
  return (
    <svg
      viewBox="0 0 360 440"
      className="w-full drop-shadow-[0_0_40px_rgba(34,211,184,0.15)]"
      fill="none"
    >
      {/* Column shell */}
      <rect x="130" y="40" width="100" height="300" rx="6" stroke="#233043" strokeWidth="2" />
      {/* Trays */}
      {[90, 140, 190, 240, 290].map((y) => (
        <line key={y} x1="130" y1={y} x2="230" y2={y} stroke="#233043" strokeWidth="1.5" />
      ))}
      {/* Column top dome */}
      <path d="M130 40 Q180 10 230 40" stroke="#233043" strokeWidth="2" />

      {/* Feed line */}
      <path
        d="M20 220 H130"
        stroke="#22D3B8"
        strokeWidth="2"
        strokeDasharray="6 6"
        className="animate-dash"
        pathLength="1"
        strokeDashoffset="1"
      />
      <circle cx="20" cy="220" r="5" fill="#22D3B8" />

      {/* Overhead vapor line to condenser */}
      <path d="M230 60 H300 V90" stroke="#F5A524" strokeWidth="2" strokeDasharray="5 5" />
      <rect x="280" y="90" width="60" height="34" rx="3" stroke="#233043" strokeWidth="2" />
      <text x="310" y="112" textAnchor="middle" className="tag-label" fontSize="9" fill="#7C8AA0">
        COND.
      </text>

      {/* Bottoms line to reboiler */}
      <path d="M230 320 H300 V360" stroke="#F5A524" strokeWidth="2" strokeDasharray="5 5" />
      <rect x="270" y="360" width="70" height="34" rx="3" stroke="#233043" strokeWidth="2" />
      <text x="305" y="382" textAnchor="middle" className="tag-label" fontSize="9" fill="#7C8AA0">
        REBOIL.
      </text>

      {/* Instrument tags */}
      <g>
        <circle cx="180" cy="15" r="14" stroke="#22D3B8" strokeWidth="1.5" fill="#0A0E14" />
        <text x="180" y="19" textAnchor="middle" className="tag-label" fontSize="9" fill="#22D3B8">
          TIC
        </text>
      </g>
      <g>
        <circle cx="115" cy="180" r="14" stroke="#F5A524" strokeWidth="1.5" fill="#0A0E14" />
        <text x="115" y="184" textAnchor="middle" className="tag-label" fontSize="9" fill="#F5A524">
          PIC
        </text>
      </g>

      {/* Product outlet */}
      <path d="M230 100 H300" stroke="#233043" strokeWidth="1.5" />
      <path d="M230 260 H60 V400" stroke="#233043" strokeWidth="1.5" />
      <circle cx="60" cy="400" r="5" fill="#7C8AA0" />

      <text x="20" y="205" className="tag-label" fontSize="9" fill="#7C8AA0">
        FEED
      </text>
      <text x="30" y="418" className="tag-label" fontSize="9" fill="#7C8AA0">
        PRODUCT
      </text>
    </svg>
  );
}
