import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "../data/portfolio";
import { ClayCard } from "../components/ClayCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

type ContactRowProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  action?: ReactNode;
};

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
  action,
}: ContactRowProps) {
  const content = (
    <>
      <span className="clay-sm grid size-12 shrink-0 place-items-center rounded-2xl text-violet-soft transition-colors group-hover:text-cyan">
        <Icon className="size-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-[0.18em] text-subtle">
          {label}
        </span>
        <span className="mt-1 block font-medium text-ink [overflow-wrap:anywhere]">
          {value}
        </span>
      </span>
    </>
  );

  return (
    <li className="flex items-center gap-3">
      {href ? (
        <a
          href={href}
          className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl"
        >
          {content}
        </a>
      ) : (
        <div className="flex min-w-0 flex-1 items-center gap-4">{content}</div>
      )}
      {action}
    </li>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const socialLinks = [
    { href: profile.socials.github, label: "GitHub", icon: FaGithub },
    { href: profile.socials.linkedin, label: "LinkedIn", icon: FaLinkedin },
  ].filter((link) => link.href);

  return (
    <section id="contact" className="relative overflow-hidden py-20 lg:py-24">
      <div className="shell relative">
        <Reveal>
          <ClayCard
            spotlight={false}
            className="grid items-center gap-12 rounded-[2.5rem] p-7 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-14"
          >
            <SectionHeading
              index="06"
              eyebrow="Contact"
              title={
                <>
                  Let&apos;s{" "}
                  <span className="gradient-text">work together.</span>
                </>
              }
              description="I'm currently looking for internship and junior web developer opportunities. If you have a role or project in mind, feel free to get in touch."
            />

            <div>
              <ul className="space-y-5">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={profile.email}
                  href={`mailto:${profile.email}`}
                  action={
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="clay-btn grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-ink"
                    >
                      {copied ? (
                        <Check className="size-4 text-mint" />
                      ) : (
                        <Copy className="size-4" />
                      )}
                    </button>
                  }
                />
                {profile.phone && (
                  <ContactRow
                    icon={Phone}
                    label="Phone"
                    value={profile.phone}
                    href={profile.phoneHref}
                  />
                )}
                <ContactRow
                  icon={MapPin}
                  label="Location"
                  value={profile.location}
                />
              </ul>

              {socialLinks.length > 0 && (
                <div className="mt-8 flex gap-3">
                  {socialLinks.map(({ href, label, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="clay-btn grid size-12 place-items-center rounded-full text-muted transition-colors hover:text-ink"
                    >
                      <Icon className="size-5" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </ClayCard>
        </Reveal>
      </div>

      <div aria-live="polite" className="sr-only">
        {copied ? "Email address copied to clipboard" : ""}
      </div>
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            className="clay-sm fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium text-ink"
          >
            <Check className="size-4 text-mint" />
            Email copied to clipboard
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
