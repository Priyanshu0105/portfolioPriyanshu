"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

gsap.registerPlugin(ScrollTrigger);

const links = [
  { label: "X / TWITTER", href: "https://x.com/devvnp", icon: <FaXTwitter /> },
  { label: "GITHUB", href: "https://github.com/Priyanshu0105", icon: <FaGithub /> },
  { label: "LINKEDIN", href: "https://www.linkedin.com/in/priyanshu-90694a293/", icon: <FaLinkedin /> },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-title-line > span", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 62%" },
        yPercent: 110, stagger: 0.12, duration: 1.1, ease: "power4.out",
      });
      gsap.from(".contact-mail, .contact-socials, .contact-footer", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 58%" },
        y: 24, opacity: 0, stagger: 0.12, duration: 0.75, ease: "power3.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="contact-cinema">
      <div aria-hidden="true" className="contact-scene" />
      <div className="contact-cinema-content">
        <div className="cinema-kicker">
          <span><i /> 03 / CONTACT</span>
          <span>GOOD THINGS START WITH A HELLO</span>
        </div>

        <div className="contact-main">
          <div className="contact-heading-wrap">
            <p className="contact-overline"><i /> OPEN TO SELECT PROJECTS</p>
            <h2 className="contact-title">
              <span className="contact-title-line"><span>Have an</span></span>
              <span className="contact-title-line contact-title-line-offset"><span>idea?</span></span>
              <span className="contact-title-line contact-title-third"><span>Let&apos;s make</span></span>
              <span className="contact-title-line contact-title-last"><span>it <em>matter.</em></span></span>
            </h2>
          </div>

          <a className="contact-mail" href="mailto:priyanshu4996@gmail.com">
            <span className="contact-mail-copy">
              <span>SEND A NOTE</span>
              <strong>priyanshu4996@gmail.com</strong>
            </span>
            <span className="contact-mail-arrow" aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="contact-bottom">
          <div className="contact-socials">
            {links.map((link, i) => (
              <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                <span className="contact-social-index">0{i + 1}</span>
                <span className="contact-social-icon" aria-hidden="true">{link.icon}</span>
                <span>{link.label}</span>
                <span className="contact-social-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>

          <footer className="contact-footer">
            <span>© 2026 — PRIYANSHU</span>
            <a href="#hero">BACK TO THE TOP <span aria-hidden="true">↑</span></a>
            <span>DESIGNED & BUILT WITH INTENTION</span>
          </footer>
        </div>
      </div>
    </section>
  );
}
