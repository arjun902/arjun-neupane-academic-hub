import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { researchInterests, researchProjects } from "@/content/research";
import { PageShell, SectionHeading } from "@/components/academic";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Research & projects",
  "Quantum information research, FPGA processor design, space systems and student supervision.",
  "/research",
);
export default function Research() {
  return (
    <PageShell
      eyebrow="Research"
      title="Research & engineering projects"
      description="My research focuses on quantum information. I’ve also designed hardware for a processor and a stratospheric balloon payload."
    >
      <section id="projects" className="mb-12">
        <SectionHeading
          title="Selected work"
          href="/publications"
          linkText="Thesis & publications"
        />
        {researchProjects.map((p) => (
          <article className="project" key={p.id} id={p.id}>
            <div>
              <p className="eyebrow">{p.status}</p>
              <p className="text-sm text-muted">{p.period}</p>
            </div>
            <div>
              <h3>{p.title}</h3>
              <p className="text-sm font-medium text-teal my-3">
                {p.institution}
              </p>
              <p>{p.description}</p>
              {p.id === "thesis" && (
                <Link className="text-link text-sm" href="/publications">
                  Cite this thesis <ArrowRight size={16} aria-hidden />
                </Link>
              )}
            </div>
          </article>
        ))}
      </section>
      <SectionHeading title="Research interests" />
      <div className="research-list">
        {researchInterests.map((r) => (
          <article key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.description}</p>
          </article>
        ))}
      </div>
      <div className="callout mt-8">
        <h2 className="text-2xl">Project mentoring</h2>
        <p>
          Send me your research question, what you’ve tried, and the specific
          decision you need help with.
        </p>
        <div className="actions">
          <Link href="/contact" className="btn btn-secondary">
            Get in touch
          </Link>
          <Link href="/students#research" className="text-link">
            Research checklist →
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
