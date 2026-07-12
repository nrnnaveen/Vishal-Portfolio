import { motion } from "framer-motion";
import { Factory, MapPin } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { fieldExposure } from "../data";

export default function FieldExposure() {
  return (
    <section id="field" className="relative bg-deep px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Field Experience"
          title="Training & Industrial Exposure"
          subtitle="Time spent on real plant floors — where process theory meets the constraints of running equipment."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {fieldExposure.map((f, i) => (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="tag-card flex flex-col border border-line bg-panel/50 p-6"
            >
              <div className="tag-label mb-4 inline-flex w-fit items-center gap-2 border border-line px-2.5 py-1 text-[10px] uppercase text-amber">
                <Factory className="h-3.5 w-3.5" strokeWidth={1.75} />
                {f.type}
              </div>
              <h3 className="font-display text-lg font-semibold text-offwhite">{f.org}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-steellight">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={1.75} />
                {f.location}
              </p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-steellight">{f.detail}</p>
              <p className="mt-4 font-mono text-xs text-teal">{f.duration}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
