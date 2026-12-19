"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";

// Preferred order of the filter pills. Add new tags here; a pill only shows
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

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export default function Projects() {
  const [tag, setTag] = useState("All");
  const list = PROJECTS.filter((project) => tag === "All" || project.tags.includes(tag));

  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {TAGS.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter${item === tag ? " on" : ""}`}
            aria-pressed={item === tag}
            onClick={() => setTag(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="proj-grid">
        {list.map((project) => {
          // Keep the selected technology near the front when it is also a tech chip.
          const chips = [...project.tech]
            .sort((a, b) => Number(b === tag) - Number(a === tag))
            .slice(0, 3);

          // Prefer the deployed site; otherwise link to the first available resource.
          // Unfinished projects (soon) never get a link, only the disabled button below.
          const firstLink = project.links[0];
          const action = project.soon
            ? null
            : project.visit
              ? { label: "View", href: project.visit }
              : firstLink
                ? {
                    label: firstLink.label === "GitHub repo" ? "GitHub" : firstLink.label,
                    href: firstLink.href,
                  }
                : null;

          return (
            <article className="card" key={project.id}>
              {project.image ? (
                <div className="card-media">
                  <Image
                    src={project.image}
                    alt={`${project.title} project preview`}
                    fill
                    sizes="(max-width: 520px) calc(100vw - 4rem), (max-width: 860px) 50vw, 33vw"
                    className={project.imageFit === "contain" ? "contain" : undefined}
                  />
                </div>
              ) : project.soon ? (
                <div className="thumb-box soon-box" role="img" aria-label={`${project.title} is still in progress`}>
                  <ClockIcon />
                  <span className="soon-pill">In progress</span>
                </div>
              ) : (
                <div className="thumb-box" aria-label={`${project.title} preview is not available yet`}>
                  {project.title}
                </div>
              )}

              <div className="card-body">
                {project.labels && project.labels.length > 0 && (
                  <div className="labels" aria-label="Project categories">
                    {project.labels.slice(0, 2).map((label) => (
                      <span className="label" key={label}>
                        {label}
                      </span>
                    ))}
                  </div>
                )}

                {/* Plain title: clicking the card does nothing, only the View button navigates */}
                <h3>{project.title}</h3>

                <p>{project.short}</p>

                <div className="chips card-tech" aria-label="Technologies used">
                  {chips.map((technology) => (
                    <span className="chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Shows caveats like "backend offline" so visitors aren't surprised */}
                {project.note && <p className="card-note">{project.note}</p>}

                <div className="card-action">
                  {action ? (
                    <a
                      className="btn solid"
                      href={action.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${action.label}: ${project.title}`}
                    >
                      {action.label}
                      <ArrowIcon />
                    </a>
                  ) : (
                    <span
                      className="btn soon"
                      aria-disabled="true"
                      title={
                        project.soon
                          ? "Still being built. Check back soon."
                          : "This is an internal government system and has no public demo."
                      }
                    >
                      {project.soon ? "Coming soon" : "Internal system"}
                    </span>
                  )}
                  <Link
                    className="btn"
                    href={`/projects/${project.id}`}
                    aria-label={`Details: ${project.title}`}
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}