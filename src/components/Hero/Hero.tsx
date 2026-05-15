"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "./Hero.css";

const highlights = ["Harmonização natural", "Protocolos personalizados", "Ambiente acolhedor"];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;

    const updateParallax = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.min(Math.max(-rect.top / rect.height, 0), 1);

      hero.style.setProperty("--hero-parallax", progress.toFixed(3));
      frame = 0;
    };

    const requestUpdate = () => {
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);

      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero__content">
        <header className="hero__nav" aria-label="Navegação principal">
          <Link className="hero__brand" href="/">
            Belle Âme
          </Link>

          <button
            className="hero__menu-button"
            type="button"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="hero-menu"
            onClick={() => setIsMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav
            className={`hero__links${isMenuOpen ? " hero__links--open" : ""}`}
            id="hero-menu"
            aria-label="Seções da página"
          >
            <a href="#tratamentos" onClick={() => setIsMenuOpen(false)}>
              Tratamentos
            </a>
            <a href="#sobre" onClick={() => setIsMenuOpen(false)}>
              Sobre
            </a>
            <a href="#contato" onClick={() => setIsMenuOpen(false)}>
              Contato
            </a>
          </nav>
        </header>

        <div className="hero__grid">
          <div className="hero__copy">
            <p className="hero__eyebrow">Clínica de estética avançada</p>
            <h1 id="hero-title" className="hero__title">
              Realce sua beleza com <em>delicadeza</em>, técnica e naturalidade.
            </h1>
            <p className="hero__text">
              Tratamentos faciais e corporais pensados para valorizar sua pele,
              sua autoestima e o seu ritmo, com protocolos personalizados e
              atendimento próximo.
            </p>

            <div className="hero__actions">
              <a className="hero__button hero__button--primary" href="#contato">
                Agendar avaliação
              </a>
              <a className="hero__button hero__button--secondary" href="#tratamentos">
                Ver tratamentos
              </a>
            </div>

            <ul className="hero__highlights" aria-label="Diferenciais">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="hero__visual" aria-label="Tratamento estético facial em ambiente suave">
            <Image
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85"
              alt="Profissional realizando tratamento facial em uma clínica de estética"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 42vw"
            />
            <div className="hero__appointment" aria-label="Tratamento em destaque">
              <span>Tratamento em destaque</span>
              <strong>Glow facial personalizado</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
