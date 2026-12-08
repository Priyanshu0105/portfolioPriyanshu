"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Stat } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const stack = [
  "React", "Next.js", "Node.js", "Express.js", "JavaScript", "PostgreSQL",
  "TypeScript", "GSAP", "Docker", "Go (learning)", "MongoDB", "Tailwind",
];

const stats: Stat[] = [
  { label: "projects built", value: "10+" },
  { label: "years building", value: "2" },
  { label: "cups of coffee", value: "∞" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-title", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 68%" },
        y: 48, opacity: 0, duration: 1, ease: "power3.out",
      });
      gsap.from(".about-copy, .about-stack, .about-visual", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 58%" },
        y: 28, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
      });
      gsap.from(".about-stat", {
        scrollTrigger: { trigger: ".about-stats", start: "top 82%" },
        y: 20, opacity: 0, stagger: 0.1, duration: 0.65, ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <p className="section-kicker about-kicker"><span /> A little about me</p>

      <div className="about-editorial">
        <div className="about-story">
          <h2 className="about-title">
            I build<br />
            <span>with intention.</span>
          </h2>

          <div className="about-copy">
            <p>
              Hey, I&apos;m Priyanshu — a third-year IT student from India and a
              full-stack developer who cares about how every detail feels.
            </p>
            <p>
              From clean systems behind the scenes to thoughtful motion on the
              screen, I like making useful things feel a little more alive.
              Lately, I&apos;ve been exploring system design and infrastructure.
            </p>
          </div>

          <div className="about-stack">
            <span className="about-stack-label">TOOLS I REACH FOR</span>
            <div className="stack-list">
              {stack.map((tech) => <span key={tech} className="stack-tag">{tech}</span>)}
            </div>
          </div>
        </div>

        <figure className="about-visual">
          <div className="about-photo" role="img" aria-label="A quiet, sunlit architectural interior" />
          <span className="about-photo-index">01 <i /> FIELD</span>
          <figcaption>
            <span>Curiosity, in every detail.</span>
            <span>DESIGN NOTES — 01</span>
          </figcaption>
        </figure>
      </div>

      <div className="about-stats">
        {stats.map((stat, i) => (
          <div className="about-stat" key={stat.label}>
            <span className="about-stat-index">0{i + 1}</span>
            <span className="about-stat-value">{stat.value}</span>
            <span className="about-stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
