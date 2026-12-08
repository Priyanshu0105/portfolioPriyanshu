"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stack = ["React", "Next.js", "TypeScript", "Node.js", "GSAP", "PostgreSQL", "Docker", "MongoDB"];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-title-line > span", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 62%" },
        yPercent: 110, stagger: 0.14, duration: 1.15, ease: "power4.out",
      });
      gsap.from(".about-copy, .about-bottom-row", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 57%" },
        y: 22, opacity: 0, stagger: 0.12, duration: 0.75, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-cinema">
      <div aria-hidden="true" className="about-scene" />
      <div className="about-cinema-content">
        <div className="cinema-kicker">
          <span><i /> 01 / ABOUT</span>
          <span>PRIYANSHU — FULL-STACK DEVELOPER</span>
        </div>

        <div className="about-main">
          <p className="about-overline">Curiosity is a good starting point.</p>
          <h2 className="about-title">
            <span className="about-title-line"><span>I make</span></span>
            <span className="about-title-line about-title-line-offset"><span>useful things</span></span>
            <span className="about-title-line about-title-last"><span>feel <em>alive.</em></span></span>
          </h2>
          <div className="about-copy">
            <p>
              I&apos;m Priyanshu, a third-year IT student from India. I build full-stack
              products with a soft spot for the details: clean systems, sharp interfaces,
              and motion that earns its place.
            </p>
            <p>Currently exploring system design and infrastructure.</p>
          </div>
        </div>

        <div className="about-bottom-row">
          <span className="about-bottom-label">A FEW TOOLS IN THE KIT</span>
          <div className="about-stack-line">
            {stack.map((item) => <span key={item}>{item}</span>)}
          </div>
          <span className="about-location">BASED IN INDIA <i /></span>
        </div>
      </div>
    </section>
  );
}
