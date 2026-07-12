import { motion } from "framer-motion";
import { Waves, Thermometer, Atom, Wind } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { focusAreas } from "../data";

const icons = {
  "mech-ops": Waves,
  "heat-transfer": Thermometer,
  "hydrogen-energy": Atom,
  "emissions-control": Wind,
};

export default function FocusAreas() {
  return (
    <section id="focus" className="relative bg-deep px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Areas of Focus"
          title="Where Vishal Points His Curiosity"
          subtitle="Drawn from stated areas of interest, applied coursework, and a completed certification — not a generic skills list."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((f, i) => {
            const Icon = icons[f.id] ?? Waves;
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="tag-card group border border-line bg-panel/50 p-6 transition-colors hover:border-teal/40"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center border border-line bg-deep text-teal transition-colors group-hover:border-teal">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-lg font-semibold text-offwhite">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-steellight">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
