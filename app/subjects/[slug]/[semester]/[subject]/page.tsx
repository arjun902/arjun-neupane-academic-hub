import { notFound } from "next/navigation";
import { offerings, courseResources } from "@/lib/content";
import {
  Breadcrumbs,
  PageIntro,
  ResourceCard,
  EmptyState,
} from "@/components/academic";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
export const dynamicParams = false;
export const generateStaticParams = () =>
  offerings.map((o) => ({
    slug: o.program.slug,
    semester: "semester-" + o.semester,
    subject: o.course.slug,
  }));
type Props = {
  params: Promise<{ slug: string; semester: string; subject: string }>;
};
async function get(params: Props["params"]) {
  const p = await params;
  return offerings.find(
    (o) =>
      o.program.slug === p.slug &&
      "semester-" + o.semester === p.semester &&
      o.course.slug === p.subject,
  );
}
export async function generateMetadata({ params }: Props) {
  const o = await get(params);
  return o
    ? pageMetadata(
        o.course.name + " · " + o.program.shortName,
        o.course.summary,
        o.path,
      )
    : {};
}
export default async function Subject({ params }: Props) {
  const o = await get(params);
  if (!o) notFound();
  const c = o.course;
  const rs = courseResources(c.slug, o.program.slug, o.semester);
  const practice = rs.filter((r) =>
    ["Assignment", "Lab", "Sample code"].includes(r.type),
  );
  const papers = rs.filter((r) => r.type === "Past questions");
  const materials = rs.filter(
    (r) => !practice.includes(r) && !papers.includes(r),
  );
  return (
    <main id="main-content" className="site-container page-shell">
      <Breadcrumbs
        items={[
          { label: "Teaching", href: "/teaching" },
          { label: o.program.shortName, href: "/subjects/" + o.program.slug },
          {
            label: "Semester " + o.semester,
            href: "/subjects/" + o.program.slug + "/semester-" + o.semester,
          },
          { label: c.name },
        ]}
      />
      <PageIntro
        eyebrow={o.program.shortName + " · Semester " + o.semester}
        title={c.name}
        description={c.summary}
      />
      <div className="course-layout">
        <details open className="course-sidebar">
          <summary>On this page</summary>
          <nav aria-label="Subject sections">
            {(materials.length > 0 || !rs.length) && (
              <a href="#materials">Learning resources</a>
            )}
            <a href="#outline">Outline & topics</a>
            {practice.length > 0 && (
              <a href="#practice">Assignments & lab work</a>
            )}
            {papers.length > 0 && <a href="#past-questions">Past questions</a>}
            <Link href="/students#labs">Lab report guide</Link>
            <Link href="/resources">Search all materials</Link>
          </nav>
        </details>
        <div className="course-content">
          {(materials.length > 0 || !rs.length) && (
            <section id="materials">
              <h2>Learning resources</h2>
              {materials.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
              {!rs.length && (
                <EmptyState title="Materials forthcoming">
                  No resources have been published for this subject yet.
                </EmptyState>
              )}
            </section>
          )}
          <section id="outline">
            <h2>Outline & study topics</h2>
            <p className="mb-5 text-muted">
              These are study themes for this collection. Use your institution’s
              current syllabus for official units and assessment requirements.
            </p>
            {c.units.length ? (
              c.units.map((u) => (
                <article key={u.id} id={u.id} className="card mb-4">
                  <h3>{u.title}</h3>
                  <ul className="list-disc pl-5 mt-4">
                    {u.topics.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))
            ) : (
              <EmptyState title="Detailed outline forthcoming">
                A verified unit-by-unit course outline has not been added. Start
                with the references above.
              </EmptyState>
            )}
          </section>
          {practice.length > 0 && (
            <section id="practice">
              <h2>Assignments & lab work</h2>
              {practice.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </section>
          )}
          {papers.length > 0 && (
            <section id="past-questions">
              <h2>Past questions</h2>
              {papers.map((r) => (
                <ResourceCard key={r.id} resource={r} />
              ))}
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
