import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { education } from "../data";

export default function EducationTimeline() {
  return (
    <section id="education" className="relative bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Academic Record"
          title="Education Timeline"
          subtitle="Three stages, read like a process train — each stage feeding the next at increasing technical depth."
        />

        <div className="relative">
          {/* connecting flow line */}
          <div className="absolute left-[27px] top-2 hidden h-[calc(100%-2rem)] w-px bg-line sm:block" />

          <div className="space-y-8">
            {education.map((e, i) => (
              <motion.div
                key={e.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col gap-4 sm:flex-row sm:items-start"
              >
                <div className="relative z-10 hidden h-14 w-14 flex-shrink-0 items-center justify-center border border-teal/50 bg-deep font-mono text-sm text-teal sm:flex">
                  {String(education.length - i).padStart(2, "0")}
                </div>

                <div className="tag-card flex-1 border border-line bg-panel/60 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-offwhite">{e.degree}</h3>
                    <span
                      className={`tag-label rounded-none border px-2 py-0.5 text-[10px] uppercase ${
                        e.status === "in-progress"
                          ? "border-amber/40 text-amber"
                          : "border-teal/40 text-teal"
                      }`}
                    >
                      {e.status === "in-progress" ? "In Progress" : "Completed"}
                    </span>
                  </div>
                  <p className="mt-1 text-steellight">{e.institution}</p>
                  <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm text-steel">
                    <span>{e.period}</span>
                    <span className="text-teal">{e.detail}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
