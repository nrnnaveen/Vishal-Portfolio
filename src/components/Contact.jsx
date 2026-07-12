import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download, Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { profile, web3formsAccessKey } from "../data";

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative bg-offwhite px-6 py-24 text-ink">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          light
          tag="Get In Touch"
          title="Let's Talk Chemical Engineering"
          subtitle="Open to core / allied chemical engineering opportunities, internships, and collaboration on process-focused projects."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ContactCard icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
          <ContactCard
            icon={Phone}
            label="Phone"
            value={profile.phone}
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
          />
          <ContactCard
            icon={LinkedinIcon}
            label="LinkedIn"
            value="View Profile"
            href={profile.linkedin}
            external
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <ContactForm />

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex flex-col justify-between gap-8 border border-ink/10 bg-white/60 p-6"
          >
            <div>
              <p className="tag-label text-xs uppercase text-ink/50">Reach directly</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-ink/70">
                <MapPin className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
                {profile.location}
              </div>
              <p className="mt-2 text-sm text-ink/70">{profile.languages.join(" · ")}</p>
            </div>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex w-fit items-center gap-2 bg-ink px-6 py-3 font-medium text-offwhite transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              Download Full Resume
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCard({ icon: Icon, label, value, href, external }) {
  return (
    <motion.a
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4 }}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="tag-card group block border border-ink/10 bg-white/60 p-6 transition-colors hover:border-ink/30"
    >
      <div className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors group-hover:border-ink/40">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <p className="tag-label mt-4 text-xs uppercase text-ink/50">{label}</p>
      <p className="mt-1 break-words font-display text-lg font-semibold text-ink">{value}</p>
    </motion.a>
  );
}

const STATUS = { IDLE: "idle", SENDING: "sending", SUCCESS: "success", ERROR: "error" };

function ContactForm() {
  const [status, setStatus] = useState(STATUS.IDLE);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus(STATUS.SENDING);
    setErrorMsg("");

    const form = event.target;
    const formData = new FormData(form);
    formData.append("access_key", web3formsAccessKey);
    formData.append("subject", `New portfolio message from ${formData.get("name")}`);
    formData.append("from_name", "Vishal M — Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus(STATUS.SUCCESS);
        form.reset();
      } else {
        setStatus(STATUS.ERROR);
        setErrorMsg(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setStatus(STATUS.ERROR);
      setErrorMsg("Network error — please try again in a moment.");
    }
  }

  const keyMissing = !web3formsAccessKey || web3formsAccessKey === "YOUR_WEB3FORMS_ACCESS_KEY_HERE";

  return (
    <motion.form
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      onSubmit={handleSubmit}
      className="tag-card border border-ink/10 bg-white/70 p-6 sm:p-8"
    >
      <p className="tag-label mb-6 text-xs uppercase text-ink/50">Send a message</p>

      {keyMissing && (
        <div className="mb-6 flex items-start gap-2 border border-amber/40 bg-amber/10 p-3 text-xs text-amber-dim">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
          Form isn't live yet — add a Web3Forms access key in{" "}
          <code className="font-mono">src/data.js</code> (see README) to start receiving messages.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" type="text" required autoComplete="name" />
        <Field label="Email" name="email" type="email" required autoComplete="email" />
      </div>
      <Field
        className="mt-5"
        label="Subject"
        name="user_subject"
        type="text"
        placeholder="e.g. Internship opportunity"
      />
      <div className="mt-5">
        <label className="tag-label mb-2 block text-xs uppercase text-ink/60" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink/40"
        />
      </div>

      {/* honeypot field to deter simple bots, hidden from real visitors */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} />

      <button
        type="submit"
        disabled={status === STATUS.SENDING}
        className="mt-6 inline-flex items-center gap-2 bg-ink px-6 py-3 font-medium text-offwhite transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === STATUS.SENDING ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" strokeWidth={2} />
            Send Message
          </>
        )}
      </button>

      {status === STATUS.SUCCESS && (
        <p className="mt-4 flex items-center gap-2 text-sm text-teal-dim">
          <CheckCircle2 className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
          Message sent — Vishal will get back to you soon.
        </p>
      )}
      {status === STATUS.ERROR && (
        <p className="mt-4 flex items-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4 flex-shrink-0" strokeWidth={1.75} />
          {errorMsg}
        </p>
      )}
    </motion.form>
  );
}

function Field({ label, name, type, required, autoComplete, placeholder, className = "" }) {
  return (
    <div className={className}>
      <label className="tag-label mb-2 block text-xs uppercase text-ink/60" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full border border-ink/15 bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink/40"
      />
    </div>
  );
}
