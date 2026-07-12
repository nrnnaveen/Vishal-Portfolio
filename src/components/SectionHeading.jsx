import { motion } from "framer-motion";

export default function SectionHeading({ tag, title, subtitle, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 max-w-2xl"
    >
      {tag && (
        <div
          className={`tag-label mb-3 flex items-center gap-2 text-xs uppercase ${
            light ? "text-teal-dim" : "text-teal"
          }`}
        >
          <span className="h-px w-8" style={{ background: "currentColor" }} />
          {tag}
        </div>
      )}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight sm:text-4xl ${
          light ? "text-ink" : "text-offwhite"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base leading-relaxed ${light ? "text-ink/60" : "text-steellight"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
