import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { links } from "../data";
import { Container, Icon, MaskHeading, Reveal, ease } from "./ui";

const WEB3FORMS_KEY = "c93c591a-076c-4875-967c-345558b8b92e";

function Field({ label, name, type = "text", textarea, placeholder, autoComplete }) {
  const cls =
    "mt-2 w-full rounded-2xl border-0 bg-surface px-4 py-3 text-base text-ink ring-1 ring-line placeholder:text-faint focus:outline-none focus:ring-2 focus:ring-accent transition-shadow duration-200";
  return (
    <label className="block">
      <span className="text-[15px] font-medium text-ink">{label}</span>
      {textarea ? (
        <textarea name={name} required rows={4} placeholder={placeholder} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required placeholder={placeholder} autoComplete={autoComplete} className={cls} />
      )}
    </label>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    const data = new FormData(form);
    data.append("access_key", WEB3FORMS_KEY);
    data.append("from_name", "Portfolio Contact Form");
    data.set("subject", data.get("subject") || "New enquiry from portfolio");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
    }
  };

  const label = {
    idle: "Send message",
    sending: "Sending…",
    sent: "Message sent",
    error: "Try again",
  }[status];

  return (
    <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
      <Container>
        <div className="grid gap-10 rounded-[32px] bg-tint-blue p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
          <div className="lg:col-span-5">
            <MaskHeading
              id="contact-title"
              text="Let's build something together."
              className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.035em]"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-[40ch] text-lg text-muted">
                Hiring, or have a product in mind? Send a note and I&apos;ll reply within a day or two.
              </p>
              <div className="mt-10 flex flex-col items-start gap-1">
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 py-2 text-lg text-ink"
                >
                  <Icon name="linkedin" />
                  <span className="underline decoration-ink/20 underline-offset-[6px] transition-colors group-hover:decoration-accent">
                    LinkedIn
                  </span>
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 py-2 text-lg text-ink"
                >
                  <Icon name="github" />
                  <span className="underline decoration-ink/20 underline-offset-[6px] transition-colors group-hover:decoration-accent">
                    GitHub
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} className="flex flex-col gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" placeholder="Jane Doe" autoComplete="name" />
                <Field label="Email" name="email" type="email" placeholder="jane@company.com" autoComplete="email" />
              </div>
              <Field label="Subject" name="subject" placeholder="A role, a project, a question" />
              <Field label="Message" name="message" textarea placeholder="Tell me a little about it" />

              <div className="flex flex-wrap items-center gap-5">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-4 font-medium transition-[background-color,filter,opacity] duration-200 disabled:cursor-wait disabled:opacity-70 ${
                    status === "sent" ? "bg-ok text-white" : "bg-accent text-accent-ink hover:brightness-110 active:brightness-95"
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={status}
                      className="inline-flex items-center gap-2"
                      initial={{ y: 14, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -14, opacity: 0 }}
                      transition={{ duration: 0.25, ease }}
                    >
                      {label}
                      <Icon name={status === "sent" ? "check" : "send"} className="h-4 w-4" />
                    </motion.span>
                  </AnimatePresence>
                </button>
                <p role="status" aria-live="polite" className="text-[15px] text-muted">
                  {status === "error" && "That didn't go through. Check your connection and try again, or message me on LinkedIn."}
                  {status === "sent" && "Thanks, I'll be in touch soon."}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
