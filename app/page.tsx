import Stack from "@/components/Stack";
import Projects from "@/components/Projects";
import GithubContributions from "@/components/GithubContributions";
import Link from "next/link";
import Chrome from "@/components/Chrome";
import UccBadge from "@/components/UccBadge";
import SdoBadge from "@/components/SdoBadge";
import PandayoBadge from "@/components/PandayoBadge";
import ServxbitBadge from "@/components/ServxbitBadge";
import { BUILT_FOR, CERTS, CONTACTS, EMAIL, FACEBOOK, GITHUB, JOURNEY, JOURNEY_LABEL, JOURNEY_PATH, LINKEDIN, RESUME_URL, type ContactLink } from "@/lib/data";
const Label = ({ n, children }: { n: string; children: string }) => (
  <p className="eyebrow">{n} - {children.toUpperCase()}</p>
);
const FileIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 13h6M9 17h6" /></svg>
);
const FolderIcon = () => (
  <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
);
const LinkedInIcon = () => (
  <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
);
const GlobeIcon = () => (
  <svg className="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
const Arrow = () => (
  <svg className="arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
);
const ArrowRight = () => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
const Brand = ({ slug }: { slug: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="bi" src={`https://cdn.simpleicons.org/${slug}/0a0a0a`} alt="" width={22} height={22} />
);
const ContactIcon = ({ icon }: { icon: ContactLink["icon"] }) => {
  switch (icon) {
    case "facebook": return <Brand slug="facebook" />;
    case "github": return <Brand slug="github" />;
    case "gmail": return <Brand slug="gmail" />;
    case "linkedin": return <LinkedInIcon />;
    case "site": return <GlobeIcon />;
  }
};

const FOOTER_LINKS = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: "gmail" as const },
  { label: "Facebook", href: FACEBOOK, icon: "facebook" as const },
  { label: "GitHub", href: GITHUB, icon: "github" as const },
  { label: "LinkedIn", href: LINKEDIN, icon: "linkedin" as const },
];

export default function Home() {
  return (
    <>
      <Chrome />
      <main>
        <section className="hero" id="home">
          <div className="wrap">
            {/* Availability badge: gray only, matches the design rules */}
            <p className="hero-badge"><span aria-hidden="true" />Open for Collaboration</p>
            {/* h1 so the page has a main heading for SEO and screen readers */}
            <h1 className="hero-title"><span className="iam">I am</span><span className="name">Mcdal</span></h1>
            <p>Software Developer building scalable web and mobile applications, from database and API to polished UI.</p>
            <div className="hero-actions">
              <Link href="/#projects" className="btn solid"><FolderIcon />View Projects</Link>
              {/* Versioned filename (see RESUME_URL in lib/data.ts) so phones never serve a cached old resume */}
              <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="btn"><FileIcon />Open Resume</a>
            </div>
          </div>
        </section>

        {/* The second visual set keeps the motion continuous; it is hidden from assistive technology. */}
        <section className="marquee-sec" aria-label="Worked with">
          <p className="marquee-label">Worked with</p>
          <div className="marquee">
            <div className="built-row">
              <ul className="built-set">
                {BUILT_FOR.map((item) => (
                  <li className="marquee-item" key={item.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt={item.name} height={56} className={item.plain ? "plain" : undefined} />
                  </li>
                ))}
              </ul>
              <ul className="built-set" aria-hidden="true">
                {BUILT_FOR.map((item) => (
                  <li className="marquee-item" key={`loop-${item.name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.logo} alt="" height={56} className={item.plain ? "plain" : undefined} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <Label n="01">About</Label>
            <div className="about">
              <div className="avatar">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/pogi.jpg" alt="Jj Mcdal Nabong" width={220} height={220} />
              </div>
              <div>
                <h2>Hi, I&apos;m Jj Mcdal Nabong</h2>
                <p>I am a 2026 Computer Science graduate from the University of Caloocan City and currently work as a Software Developer at SERVXBIT. My technical journey is anchored by our award-winning thesis&mdash;the Web3-enabled Regulatory Compliance Verification (RCV) System&mdash;which was successfully developed and handed over to the Bureau of Animal Industry.</p>
                <p>Professionally, I gained hands-on experience during my internship at the Schools Division Office (SDO) of Caloocan City, where I engineered a centralized inventory system tracking over 1,000 digital assets across 80+ public schools while optimizing database performance by 40%.</p>
                <p>Outside of work, I am building an inventory and POS system for Pandayo Coffee featuring admin, POS, and staff modules.</p>
              </div>
            </div>

            <div className="journey-heading">
              <p className="journey-eyebrow"><span aria-hidden="true" />TIMELINE</p>
              <h2>My Developer Journey</h2>
            </div>
            <div className="journey">
              <div className="journey-intro">
                <Link href={JOURNEY_PATH} className="journey-url">{JOURNEY_LABEL}</Link>
                <h3>My path as a developer.</h3>
                <p>From a Computer Science student finding his footing to building systems for real people and organizations.</p>
                <Link href={JOURNEY_PATH} className="journey-btn">Explore my journey <ArrowRight /></Link>
              </div>
              <ol className="journey-list">
                {JOURNEY.map((s) => (
                  <li key={s.year}>
                    <span className="journey-year">{s.year}</span>
                    <span>{s.title}</span>
                  </li>
                ))}
              </ol>
            </div>
            <GithubContributions />
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <div className="sec-head"><Label n="02">Experience</Label><h2 className="sec-title">Where I&apos;ve worked</h2></div>
            <div className="exp-grid">
              <div>
                <p className="col-label">Work</p>
                <article className="entry">
                  <ServxbitBadge />
                  <div>
                    <p className="entry-meta">Dec 14, 2026 – Present · Ortigas Center, Pasig</p>
                    <h3>Software Developer</h3>
                    <p className="org">SERVXBIT</p>
                    <ul>
                      <li>Develop custom business systems for CRM, ERP, HRIS, inventory, and operations, with AI automation for real-world workflows.</li>
                      <li>Build websites and web portals.</li>
                      <li>Analyze client requirements and business workflows.</li>
                      <li>Work on AI and API integrations, cloud setup, and deployment.</li>
                    </ul>
                  </div>
                </article>
                <article className="entry">
                  <UccBadge />
                  <div>
                    <p className="entry-meta">Aug 2025 – Feb 2026 · Caloocan City</p>
                    <h3>Full Stack Developer · Documentation Lead</h3>
                    <p className="org">Thesis: Regulatory Compliance Verification System</p>
                    <ul>
                      <li>Built a Web3-enabled compliance platform that was handed over to the Bureau of Animal Industry.</li>
                      <li>Set up GitHub Actions CI/CD to deploy to Vercel, Railway, Heroku, and Firebase.</li>
                      <li>Won Thesis of the Year, Best Technical Documentation, and Best Research Developer.</li>
                    </ul>
                  </div>
                </article>
                <article className="entry">
                  <SdoBadge />
                  <div>
                    <p className="entry-meta">May – Jul 2025 · Caloocan City</p>
                    <h3>Full Stack Developer (Intern)</h3>
                    <p className="org">Schools Division Office of Caloocan City</p>
                    <ul>
                      <li>Built an inventory management system with React and Node.js for 1,000+ digital assets across 80+ public schools.</li>
                      <li>Optimized PostgreSQL queries, making data retrieval 40% faster.</li>
                      <li>Added automated reporting and audit logs.</li>
                    </ul>
                  </div>
                </article>
                <article className="entry">
                  <PandayoBadge />
                  <div>
                    <p className="entry-meta">Sept 2026 – Present · North Caloocan</p>
                    <h3>Full Stack Developer</h3>
                    <p className="org">Pandayo Coffee (solo project, in progress)</p>
                    <ul>
                      <li>Building a full-stack POS and inventory system with Next.js, Tailwind CSS, TypeScript, and Supabase.</li>
                      <li>Implementing role-based access control for admin, cashiers, and staff using Supabase Auth.</li>
                      <li>Building an admin dashboard for real-time inventory tracking and sales monitoring.</li>
                    </ul>
                  </div>
                </article>
              </div>
              <div>
                <p className="col-label">Education</p>
                <article className="entry">
                  <UccBadge />
                  <div><p className="entry-meta">Class of 2026</p><h3>University of Caloocan City</h3><p className="org">BS Computer Science</p></div>
                </article>
                <p className="col-label" style={{ marginTop: "2.5rem" }}>Certifications</p>
                <ul className="chips">{CERTS.map((c) => <li className="chip" key={c}>{c}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <Stack />

        <section id="projects">
          <div className="wrap">
            <div className="sec-head"><Label n="04">Projects</Label><h2 className="sec-title">My Projects</h2></div>
            <Projects />
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <div className="sec-head"><Label n="05">Contact</Label><h2 className="sec-title">Get in touch</h2><p className="sec-sub">Hiring, or have a project in mind? Reach me here.</p></div>
            <div className="contact-list">
              {CONTACTS.map((c) => (
                <a className="contact-row" key={c.name} href={c.href} target="_blank" rel="noopener noreferrer">
                  <ContactIcon icon={c.icon} />
                  <span className="val">{c.label}</span>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap foot">
          <div className="foot-left"><span>&copy; 2026 Jj Mcdal Nabong</span></div>
          <nav className="footer-links" aria-label="Social and contact links">
            {FOOTER_LINKS.map((link) => (
              <a
                className="footer-link"
                key={link.label}
                href={link.href}
                target={link.icon === "gmail" ? undefined : "_blank"}
                rel={link.icon === "gmail" ? undefined : "noopener noreferrer"}
                aria-label={link.label}
              >
                <ContactIcon icon={link.icon} />
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}