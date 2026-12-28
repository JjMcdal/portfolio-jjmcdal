import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Chrome from "@/components/Chrome";
import { PROJECTS } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

// Prerender every project page at build time (Cache Components needs at least one param)
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.short,
    alternates: { canonical: `/projects/${project.id}` },
  };
}

function ArrowIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function ProjectPage({ params }: Props) {
  return (
    <>
      <Chrome />
      <main className="proj-page">
        <div className="wrap">
          <Link href="/#projects" className="back">&larr; Back to projects</Link>
          <Suspense fallback={<p role="status">Loading project…</p>}>
            <ProjectDetails params={params} />
          </Suspense>
        </div>
      </main>
    </>
  );
}

async function ProjectDetails({ params }: Props) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  // Same rule as the cards: unfinished projects never get a live link
  const links = project.soon ? [] : project.links;

  return (
    <>
      <header className="proj-head">
        <p className="eyebrow">PROJECT</p>
        <h1>{project.title}</h1>
        <p className="proj-sub">{project.subtitle}</p>
        <dl className="proj-meta">
          <div><dt>Period</dt><dd>{project.period}</dd></div>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
        </dl>
      </header>

      {project.image && (
        <div className="proj-media">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 72rem) 100vw, 72rem"
            className={project.imageFit === "contain" ? "contain" : undefined}
            preload
          />
        </div>
      )}

      <div className="proj-body">
        <section aria-labelledby="proj-highlights">
          <h2 id="proj-highlights" className="col-label">Highlights</h2>
          <ul className="proj-list">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.note && <p className="proj-note">{project.note}</p>}
        </section>

        <aside>
          <h2 className="col-label">Tech</h2>
          <ul className="chips">
            {project.tech.map((t) => (
              <li className="chip" key={t}>{t}</li>
            ))}
          </ul>

          <div className="proj-actions">
            {links.map((link, i) => (
              <a
                key={link.href}
                className={i === 0 ? "btn solid" : "btn"}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
                <ArrowIcon />
              </a>
            ))}
            {project.soon && <span className="btn soon" aria-disabled="true">Coming soon</span>}
            {!project.soon && links.length === 0 && (
              <span className="btn soon" aria-disabled="true">Internal system</span>
            )}
          </div>
        </aside>
      </div>
    </>
  );
}
