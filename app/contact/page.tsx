import { ArrowUpRight, Mail, Linkedin, Github } from "lucide-react";
import { profile } from "@/content/profile";
import { PageShell } from "@/components/academic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact",
  "Contact Arjun Neupane in Kathmandu, Nepal for teaching, workshops, mentoring and research.",
  "/contact",
);
export default function Contact() {
  return (
    <PageShell
      eyebrow={profile.location}
      title="Get in touch"
      description="For course questions, project mentoring, workshops, or research collaborations, reach me by email or LinkedIn."
    >
      <div className="grid-two">
        <section>
          <h2 className="text-2xl">Contact details</h2>
          {[
            { label: "Email", url: "mailto:" + profile.email },
            ...profile.links,
          ].map((link) => {
            const Icon =
              link.label === "Email"
                ? Mail
                : link.label === "LinkedIn"
                  ? Linkedin
                  : Github;
            return (
              <a key={link.url} href={link.url} className="contact-row">
                <Icon size={20} aria-hidden />
                <span>
                  {link.label === "Email" ? profile.email : link.label}
                </span>
                <ArrowUpRight size={17} aria-hidden />
              </a>
            );
          })}
        </section>
        <section className="callout">
          <h2 className="text-2xl">What to include</h2>
          <p>
            For course questions, include your program, semester, and subject.
          </p>
          <p>
            For a project, describe the problem and what you’ve tried so far.
          </p>
          <p>
            For a workshop, tell me about the audience, preferred dates, and
            what participants want to learn.
          </p>
        </section>
      </div>
    </PageShell>
  );
}
