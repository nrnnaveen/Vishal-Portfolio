import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { journey } from "../data";

export default function CareerJourney() {
  return (
    <section id="journey" className="relative overflow-hidden bg-deep px-6 py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-blueprint bg-grid opacity-40"
        style={{
          maskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 30%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          tag="Process Flow"
          title="Career Journey"
          subtitle="Read left to right like a process flow diagram: each stage is feedstock for the next, ending at the intended core-industry role."
        />

        {/* Desktop: horizontal flow line */}
        <div className="relative hidden pt-6 lg:block">
          <svg viewBox="0 0 1000 40" className="absolute left-0 top-[52px] w-full" preserveAspectRatio="none">
            <line x1="0" y1="20" x2="1000" y2="20" stroke="#233043" strokeWidth="2" />
            <motion.line
              x1="0"
              y1="20"
              x2="1000"
              y2="20"
              stroke="#22D3B8"
              strokeWidth="2"
              strokeDasharray="1000"
              initial={{ strokeDashoffset: 1000 }}
              whileInView={{ strokeDashoffset: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.6, ease: "easeInOut" }}
            />
          </svg>

          <div className="relative grid grid-cols-5 gap-4">
            {journey.map((j, i) => (
              <JourneyNode key={j.id} step={j} index={i} isLast={i === journey.length - 1} />
            ))}
          </div>
        </div>

        {/* Mobile: vertical flow line */}
        <div className="relative space-y-8 pl-8 lg:hidden">
          <div className="absolute left-[7px] top-2 h-[calc(100%-2rem)] w-px bg-line" />
          {journey.map((j, i) => (
            <motion.div
              key={j.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative"
            >
              <span
                className={`absolute -left-8 top-1 h-3.5 w-3.5 rounded-full border-2 ${
                  i === journey.length - 1 ? "border-amber bg-amber/30" : "border-teal bg-teal/30"
                }`}
              />
              <p className="tag-label text-xs uppercase text-teal">{j.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-steellight">{j.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function JourneyNode({ step, index, isLast }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="flex flex-col items-start"
    >
      <span
        className={`z-10 flex h-11 w-11 items-center justify-center border-2 bg-deep font-mono text-xs ${
          isLast ? "border-amber text-amber" : "border-teal text-teal"
        }`}
      >
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="mt-4 tag-card border border-line bg-panel/50 p-4">
        <p className="font-display text-sm font-semibold text-offwhite">{step.label}</p>
        <p className="mt-2 text-xs leading-relaxed text-steellight">{step.detail}</p>
      </div>
    </motion.div>
  );
}
