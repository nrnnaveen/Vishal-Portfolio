import { motion } from "framer-motion";
import { Award, Droplets } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { featuredProject } from "../data";

export default function FeaturedProject() {
  const p = featuredProject;
  return (
    <section id="project" className="relative bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Flagship Project"
          title="Featured Engineering Project"
          subtitle="A single project, developed across three technical forums and recognized twice — presented here as a full case study rather than a bullet point."
        />

        <div className="tag-card border border-line bg-panel/70 p-8 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center border border-teal/40 bg-deep text-teal">
                <Droplets className="h-6 w-6" strokeWidth={1.6} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-offwhite sm:text-3xl">
                  {p.title}
                </h3>
                <p className="tag-label mt-1 text-xs uppercase text-teal">{p.subtitle}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <ProjectBlock index="01" label="Problem" text={p.problem} />
            <ProjectBlock index="02" label="Engineering Approach" text={p.approach} />
            <ProjectBlock index="03" label="Vishal's Contribution" text={p.contribution} />
          </div>

          <div className="mt-10 border-t border-line pt-8">
            <div className="tag-label mb-5 flex items-center gap-2 text-xs uppercase text-steel">
              <Award className="h-4 w-4 text-amber" strokeWidth={1.75} />
              Recognition Record
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {p.recognitions.map((r, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="border border-line bg-deep/60 p-5"
                >
                  <p className="font-medium text-offwhite">{r.label}</p>
                  <p className="mt-1.5 text-sm text-steellight">{r.venue}</p>
                  <p className="mt-3 font-mono text-xs text-teal">{r.date}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectBlock({ index, label, text }) {
  return (
    <div>
      <div className="tag-label mb-2 flex items-baseline gap-2 text-xs uppercase text-steel">
        <span className="font-mono text-teal">{index}</span>
        {label}
      </div>
      <p className="text-sm leading-relaxed text-steellight">{text}</p>
    </div>
  );
}
