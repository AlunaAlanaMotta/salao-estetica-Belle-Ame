import Link from "next/link";
import "./Footer.css";

const navLinks = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__brand">
          <Link href="/" className="footer__logo">
            Belle Âme
          </Link>
          <p>Clínica de estética avançada com cuidado personalizado e resultados naturais.</p>
        </div>

        <nav className="footer__nav" aria-label="Navegação do rodapé">
          {navLinks.map((link) => (
            <a href={link.href} key={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__contact">
          <span>Agendamentos</span>
          <a href="https://wa.me/5511999990000" target="_blank" rel="noopener noreferrer">
            (11) 99999-0000
          </a>
          <p>Rua das Flores, 128 - Jardim Europa</p>
        </div>
      </div>

      <div className="footer__bottom">
        <span>© 2026 Belle Âme. Todos os direitos reservados.</span>
        <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
      </div>
    </footer>
  );
}
