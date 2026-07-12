import { motion } from "framer-motion";
import { BadgeCheck, Users2 } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { certifications, roles } from "../data";

export default function CertificationsRoles() {
  return (
    <section className="relative bg-panel/40 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Credentials"
          title="Certifications & Society Roles"
          subtitle="Formal recognition and continued involvement in the chemical engineering community."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="tag-card border border-line bg-panel/60 p-7"
          >
            <div className="tag-label mb-5 flex items-center gap-2 text-xs uppercase text-teal">
              <BadgeCheck className="h-4 w-4" strokeWidth={1.75} />
              Certifications
            </div>
            {certifications.map((c) => (
              <div key={c.id}>
                <h3 className="font-display text-lg font-semibold text-offwhite">{c.name}</h3>
                <p className="mt-2 text-sm text-steellight">{c.org}</p>
                <p className="mt-2 font-mono text-xs text-amber">{c.period}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="tag-card border border-line bg-panel/60 p-7"
          >
            <div className="tag-label mb-5 flex items-center gap-2 text-xs uppercase text-teal">
              <Users2 className="h-4 w-4" strokeWidth={1.75} />
              Roles & Responsibilities
            </div>
            <ul className="space-y-4">
              {roles.map((r) => (
                <li key={r.id} className="border-l-2 border-teal/40 pl-4">
                  <p className="font-display text-base font-semibold text-offwhite">{r.role}</p>
                  <p className="mt-1 text-sm text-steellight">{r.org}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
