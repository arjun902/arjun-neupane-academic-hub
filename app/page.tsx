import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import { site, asset } from "@/content/site";
import { programmes } from "@/content/programmes";
import { mastersThesis, spaceSchoolProject } from "@/content/projects";
import { notices } from "@/content/notices";
import { SectionHeading, StructuredData } from "@/components/academic";
import { LinkedInLink } from "@/components/linkedin";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Lecturer, Engineer & Researcher",
  site.description,
  "/",
);

const highlights = [
  {
    title: "Winter Space School",
    date: spaceSchoolProject.period,
    text: "I led system design for a pico satellite project at the Skolkovo Institute of Science and Technology in Russia.",
    image: "satellite",
    href: "/research#space-school",
  },
  {
    title: "Best Project Award",
    date: profile.achievements[0].year,
    text: "My 16-bit microprocessor won the Best Project Award at the National FPGA Competition organized by Logitronix Nepal.",
    image: "award",
    href: "/research#processor",
  },
  {
    title: "Quantum Information",
    date: mastersThesis.period,
    text: `My MSc thesis at Pulchowk Campus was titled “${mastersThesis.title}”.`,
    image: "quantum",
    href: "/research#thesis",
  },
];

export default function Home() {
  return (
    <main id="main-content">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              name: profile.name,
              url: site.url + "/profile/",
              image: site.url + profile.photo,
              sameAs: profile.links.map((l) => l.url),
              jobTitle: "Lecturer",
              award: profile.achievements.map((a) => a.title),
              alumniOf: profile.education.map((e) => ({
                "@type": "CollegeOrUniversity",
                name: e.institution,
              })),
            },
            {
              "@type": "WebSite",
              name: site.name,
              url: site.url + "/",
              description: site.description,
            },
          ],
        }}
      />
      <section className="hero">
        <svg
          className="signal"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          aria-hidden="true"
          fill="none"
        >
          <defs>
            <linearGradient
              id="signal-colors"
              gradientUnits="userSpaceOnUse"
              x2="1440"
            >
              <stop offset="0.38" stopColor="var(--aqua)" />
              <stop offset="0.72" stopColor="var(--blue)" />
              <stop offset="1" stopColor="#5845eb" />
            </linearGradient>
          </defs>
          {Array.from({ length: 34 }, (_, i) => (
            <path
              key={i}
              d={`M-50 ${428 + i * 5} C300 ${590 - i * 3} 430 ${560 - i * 5} 690 ${407 + i * 3} S960 ${80 + i * 14} 1220 ${250 + i * 5} S1460 ${190 - i * 5} 1550 ${110 - i * 3}`}
            />
          ))}
        </svg>
        <div className="site-container hero-inner">
          <div className="hero-copy">
            <p className="location">
              <MapPin size={17} aria-hidden />
              {profile.location}
            </p>
            <h1>
              {profile.name}
              <span>.</span>
            </h1>
            <p className="role-line">Lecturer &amp; Electronics Engineer</p>
            <p className="lead">
              I teach computer science in the BCA and CSIT programs. My research
              and engineering work spans quantum information, FPGA design, and
              space systems.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" href="/profile">
                View profile <ArrowRight aria-hidden size={18} />
              </Link>
              <LinkedInLink />
            </div>
          </div>
          <div className="portrait-frame">
            <div className="portrait">
              <Image
                src={asset(profile.photo)}
                alt="Arjun Neupane"
                width={1244}
                height={1600}
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      <section className="site-container highlights section">
        <SectionHeading
          title="Academic highlights"
          href="/research"
          linkText="Explore research"
        />
        <div className="grid-three">
          {highlights.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`highlight highlight-${item.image}`}
            >
              <Image
                className="highlight-art"
                src={asset("/assets/" + item.image + ".svg")}
                alt=""
                width={380}
                height={156}
                unoptimized
              />
              <div className="highlight-body">
                <div className="highlight-title">
                  <h3>{item.title}</h3>
                  <ArrowUpRight size={21} aria-hidden />
                </div>
                <p className="highlight-date">{item.date}</p>
                <p>{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section-band">
        <div className="site-container section">
          <SectionHeading
            title="Teaching resources"
            href="/resources"
            linkText="Search resources"
          />
          <div className="program-links">
            {programmes.map((p) => (
              <Link href={`/subjects/${p.slug}`} key={p.slug}>
                <strong>{p.shortName}</strong>
                <span>{p.name}</span>
                <ArrowRight aria-hidden size={20} />
              </Link>
            ))}
          </div>
          <div className="actions">
            <Link className="text-link" href="/students">
              Student guides <ArrowRight size={16} aria-hidden />
            </Link>
            <Link className="text-link" href="/activities">
              Workshops &amp; mentoring <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
      {notices.length > 0 && (
        <section className="site-container section">
          <SectionHeading title="Academic updates" href="/notices" />
          {notices.slice(0, 3).map((n) => (
            <article className="resource-card" key={n.id}>
              <div>
                <time dateTime={n.date}>{n.date}</time>
                <h3>{n.title}</h3>
                <p>{n.body}</p>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
