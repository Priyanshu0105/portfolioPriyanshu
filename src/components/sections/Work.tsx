"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const projects: Project[] = [
  {
    num: "01",
    name: "Monster Energy Gsap Scroll Experience",
    desc: "Interactive scroll-based web experience for Monster Energy's product launch, showcasing dynamic animations and engaging storytelling.",
    tags: ["Next.js", "TypeScript", "GSAP", "Tailwind CSS", "ScrollTrigger"],
    url: "https://monster-gsap.vercel.app/",
    year: "2026",
  },
  {
    num: "02",
    name: "RepoWind — AI Context Engine",
    desc: "AI tool that analyzes GitHub repos to generate context summaries for faster project resumption.",
    tags: ["Next.js", "Tailwind", "Bun", "Hono", "Gemini AI", "GitHub OAuth"],
    url: "https://github.com/Priyanshu0105/repowind",
    year: "2026",
  },
  {
    num: "03",
    name: "Next-Commerce",
    desc: "Full-stack e-commerce backend with JWT authentication and admin-controlled product management.",
    tags: ["Next.js", "Express.js", "MongoDB", "JWT", "Redis"],
    url: "https://github.com/Priyanshu0105/next-commerce",
    year: "2025",
  },
];

function artworkName(num: string) {
  if (num === "01") return "monster";
  if (num === "02") return "repowind";
  return "commerce";
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".work-title", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
        y: 50, opacity: 0, duration: 0.9, ease: "power3.out",
      });
      gsap.from(".project-card", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 68%" },
        y: 70, opacity: 0, scale: 0.98, stagger: 0.16, duration: 0.9, ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="work-section">
      <p className="section-kicker"><span />Selected work</p>
      <div className="work-heading-row">
        <h2 className="work-title">A few things<br /><span>made real.</span></h2>
        <p className="work-intro">A collection of experiments, tools, and products built with curiosity.</p>
      </div>

      <div className="project-gallery">
        {projects.map((project) => (
          <a
            key={project.num}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-card project-card-${artworkName(project.num)}`}
            data-hover
          >
            <div aria-hidden="true" className={`project-artwork project-artwork-${artworkName(project.num)}`}>
              <div className="project-scene-light" />
              <div className={`project-scene-object project-scene-object-${artworkName(project.num)}`}>
                <span />
              </div>
              <div className="project-scene-type">{project.num}</div>
            </div>

            <div className="project-card-top">
              <span>{project.num} <i /> FEATURED PROJECT</span>
              <span>{project.year}</span>
            </div>

            <div className="project-card-content">
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <div className="project-card-bottom">
                <div className="project-tags">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <span className="project-explore">Explore <b>↗</b></span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
