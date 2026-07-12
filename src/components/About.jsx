import { motion } from "framer-motion";
import { GraduationCap, Compass, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile, roles, stats } from "../data";

export default function About() {
  return (
    <section id="about" className="relative bg-deep px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          tag="Profile"
          title="About Vishal"
          subtitle="A chemical engineering undergraduate building toward a core industry role — grounded in thermal systems, mechanical operations, and hands-on plant exposure."
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="space-y-5 text-steellight"
          >
            <p className="leading-relaxed">
              Vishal is currently in his final year of{" "}
              <span className="text-offwhite">B.Tech Chemical Engineering</span> at Nandha Engineering
              College (Autonomous), Erode, carrying a CGPA of{" "}
              <span className="font-mono text-teal">7.74</span> through his seventh semester. His interest
              in the field centers on <span className="text-offwhite">mechanical operations</span> and{" "}
              <span className="text-offwhite">process heat transfer</span> — the equipment-level problems
              that decide whether a plant runs efficiently or not.
            </p>
            <p className="leading-relaxed">
              That interest hasn't stayed theoretical. He has taken it into a national hackathon circuit
              with a working project concept for vehicle emissions control, spent two weeks on the floor
              of a dairy processing plant, and studied hydrogen as an energy carrier through a dedicated
              NPTEL certification. He is an active member of the{" "}
              <span className="text-offwhite">Indian Institute of Chemical Engineers</span>, and serves on
              the executive committee of its student chapter at NEC.
            </p>
            <p className="leading-relaxed">
              His near-term goal is straightforward: a core or allied chemical engineering role where that
              foundation — thermodynamics, heat and mass transfer, process safety, and a genuine curiosity
              about how plants actually run — can be put to work.
            </p>

            <div className="!mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.id}>
                  <div className="font-display text-2xl font-semibold text-teal sm:text-3xl">{s.value}</div>
                  <div className="tag-label mt-1 text-[10px] uppercase text-steel">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <InfoCard icon={GraduationCap} label="Institution" value="Nandha Engineering College" />
            <InfoCard icon={Compass} label="Base Location" value={profile.location} />
            <InfoCard icon={Users} label="Society Roles">
              <ul className="mt-2 space-y-1.5">
                {roles.map((r) => (
                  <li key={r.id} className="text-sm text-steellight">
                    <span className="text-offwhite">{r.role}</span> — {r.org}
                  </li>
                ))}
              </ul>
            </InfoCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, label, value, children }) {
  return (
    <div className="tag-card border border-line bg-panel/60 p-6">
      <div className="flex items-center gap-2 text-teal">
        <Icon className="h-4 w-4" strokeWidth={1.75} />
        <span className="tag-label text-xs uppercase">{label}</span>
      </div>
      {value && <p className="mt-3 font-display text-lg text-offwhite">{value}</p>}
      {children}
    </div>
  );
}
