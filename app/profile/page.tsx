import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { LinkedInLink } from "@/components/linkedin";
import { spaceSchoolProject } from "@/content/projects";
import { asset } from "@/content/site";
import { PageShell } from "@/components/academic";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Academic profile",
  profile.summary,
  "/profile",
);
export default function Profile() {
  return (
    <PageShell
      eyebrow="Academic profile"
      title={profile.name}
      description={profile.headline}
    >
      <div className="profile-layout">
        <div>
          <Image
            src={asset(profile.photo)}
            width={1244}
            height={1600}
            priority
            unoptimized
            alt="Arjun Neupane"
          />
          <div>
            <p className="mt-4 mb-3 text-sm text-muted">{profile.location}</p>
            <LinkedInLink />
          </div>
          <nav
            aria-label="Profile sections"
            className="mt-5 flex flex-col items-start text-sm"
          >
            {[
              ["Awards & training", "recognition"],
              ["Education", "education"],
              ["Teaching experience", "teaching-experience"],
              ["Engineering experience", "engineering-experience"],
              ["Skills", "skills"],
              ["Certifications", "certifications"],
            ].map(([label, id]) => (
              <a className="text-link" key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <div className="prose">
          <h2>About me</h2>
          <p>{profile.summary}</p>
          <section id="recognition">
            <h2>Awards &amp; training</h2>
            <article className="callout">
              <p className="eyebrow">{spaceSchoolProject.period}</p>
              <h3>{spaceSchoolProject.title}</h3>
              <p>{spaceSchoolProject.institution}</p>
              <p>{spaceSchoolProject.description}</p>
            </article>
            {profile.achievements.map((a) => (
              <article className="callout" key={a.title}>
                <p className="eyebrow">{a.year}</p>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </article>
            ))}
          </section>
          <section id="education">
            <h2>Academic background</h2>
            {profile.education.map((e) => (
              <article key={e.degree} className="border-t border-line py-5">
                <p className="text-sm text-muted">{e.period}</p>
                <h3>{e.degree}</h3>
                <p className="font-semibold text-teal">{e.institution}</p>
                {e.distinction && <p>{e.distinction}</p>}
                {e.project && <p>{e.project}</p>}
              </article>
            ))}
          </section>
          {(["Teaching", "Engineering"] as const).map((category) => (
            <section id={category.toLowerCase() + "-experience"} key={category}>
              <h2>{category} experience</h2>
              {profile.experience
                .filter((e) => e.category === category)
                .map((e) => (
                  <article
                    className="border-t border-line py-5"
                    key={e.institution}
                  >
                    <p className="text-sm text-muted">
                      {e.period} · {e.location}
                    </p>
                    <h3>{e.institution}</h3>
                    <p className="font-semibold text-teal">{e.role}</p>
                    {e.subjects && (
                      <p>
                        <strong>Subjects:</strong> {e.subjects.join(", ")}.
                      </p>
                    )}
                    {!e.subjects && <p>{e.focus}</p>}
                  </article>
                ))}
            </section>
          ))}

          <section id="skills">
            <h2>Technical & teaching skills</h2>
            <div className="grid-two">
              {profile.skills.map((s) => (
                <article className="card" key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.items.join(" · ")}</p>
                </article>
              ))}
            </div>
          </section>
          <section id="certifications">
            <h2>Certifications</h2>
            {profile.certifications.map((c) => (
              <article
                className="border-t border-line py-5"
                key={c.credentialId}
              >
                <p className="text-sm text-muted">
                  {c.issued} · {c.issuer}
                </p>
                <h3>{c.title}</h3>
                <p className="text-sm">Credential ID: {c.credentialId}</p>
                {c.url && (
                  <a href={c.url} className="text-link">
                    View credential →
                  </a>
                )}
              </article>
            ))}
          </section>
          <div className="actions">
            <Link className="btn btn-primary" href="/teaching">
              Teaching collections
            </Link>
            <Link className="text-link" href="/research">
              Research interests →
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
