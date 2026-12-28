"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";

// Preferred order of the filter options. Add new tags here; a pill only shows
// when at least one project in lib/data.ts has that tag, so no filter is ever empty.
const TAG_ORDER = [
  "Web App",
  "Full-Stack",
  "React",
  "React Native",
  "Next.js 16",
  "TypeScript",
  "JavaScript",
  "PHP",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Firebase",
  "Redis",
  "Tailwind CSS",
  "shadcn/ui",
  "Vite",
  "Flutter",
  "Docker",
  "Web3 / Ethereum",
  "GitHub Actions",
  "Postman",
  "Database Design",
  "ERD",
  "3D Simulation",
  "Inventory System",
  "Dashboard",
];

const usedTags = new Set(PROJECTS.flatMap((project) => project.tags));

// Tags used by projects but missing from TAG_ORDER go at the end, so nothing is hidden by mistake.
const TAGS = [
  "All",
  ...TAG_ORDER.filter((tag) => usedTags.has(tag)),
  ...[...usedTags].filter((tag) => !TAG_ORDER.includes(tag)),
];

function ArrowIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function Projects() {
  const [tag, setTag] = useState("All");
  const list = PROJECTS.filter((project) => tag === "All" || project.tags.includes(tag));

  return (
    <>
      <div className="projects-head">
        <h2 className="sec-title">Selected work</h2>
        <label className="project-filter">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="M3 7h4m4 0h10M3 17h10m4 0h4" /><circle cx="9" cy="7" r="2" /><circle cx="15" cy="17" r="2" />
          </svg>
          <select aria-label="Filter projects by technology or category" value={tag} onChange={event => setTag(event.target.value)}>
            {TAGS.map(item => <option key={item} value={item}>{item === "All" ? "All projects" : item}</option>)}
          </select>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </label>
      </div>
      <div className="proj-grid" aria-live="polite">
        {list.map(project => {
          const href = `/projects/${project.id}`;
          const visit = project.soon ? undefined : project.visit || project.links[0]?.href;
          const chips = [...project.tech]
            .sort((a, b) => Number(b === tag) - Number(a === tag))
            .slice(0, 3);
          return (
            <article className="card" key={project.id}>
              <div className="card-media" data-project={project.id}>
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 680px) 95vw, (max-width: 1152px) 46vw, 530px"
                    className={project.imageFit === "contain" ? "contain" : undefined}
                  />
                ) : (
                  <div className="project-art" aria-hidden="true">
                    {project.brand && <Image src={project.brand.logo} width={82} height={82} alt="" />}
                    <span>{project.brand?.title ?? project.title}</span>
                  </div>
                )}
              </div>
              <div className="card-body">
                {project.labels && <p className="project-type">{project.labels.join("  /  ")}</p>}
                <h3><Link href={href}>{project.title}<ArrowIcon /></Link></h3>
                <p>{project.short}</p>
                {visit && project.note && <p className="card-note">{project.note}</p>}
                <ul className="chips card-tech" aria-label="Technologies used">
                  {chips.map(technology => <li className="chip" key={technology}>{technology}</li>)}
                </ul>
                <div className="card-action">
                  <Link className="project-details" href={href} aria-label={`View details for ${project.title}`}>View details</Link>
                  {visit ? (
                    <a href={visit} target="_blank" rel="noopener noreferrer" aria-label={`${project.links[0]?.label ?? "Live site"} for ${project.title}`}>
                      {project.links[0]?.label ?? "Live site"}<ArrowIcon />
                    </a>
                  ) : (
                    <span>{project.soon ? "In progress" : "Internal system"}</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
