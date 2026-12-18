import Link from "next/link";
import { profile } from "@/content/profile";
import { notices } from "@/content/notices";

export function SiteFooter() {
  return (
    <footer className="academic-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <strong className="text-xl text-white">{profile.name}</strong>
            <p className="mt-2">{profile.location}</p>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div>
            <h2>Teaching</h2>
            <Link href="/teaching">Programs &amp; semesters</Link>
            <Link href="/resources">Search resources</Link>
            <Link href="/students">Student guides</Link>
            {notices.length > 0 && <Link href="/notices">Notices</Link>}
          </div>
          <div>
            <h2>Academic work</h2>
            <Link href="/research">Research &amp; projects</Link>
            <Link href="/publications">Thesis &amp; publications</Link>
            <Link href="/activities">Workshops</Link>
          </div>
          <div>
            <h2>Connect</h2>
            <Link href="/contact">Contact</Link>
            {profile.links.map((l) => (
              <a key={l.url} href={l.url}>
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p>
            Independent teaching resources. Confirm official course requirements
            with your institution.
          </p>
        </div>
      </div>
    </footer>
  );
}
