import Image from "next/image";
import "./About.css";

const stats = [
  {
    value: "8+",
    label: "anos de experiência",
  },
  {
    value: "3k",
    label: "atendimentos realizados",
  },
  {
    value: "100%",
    label: "protocolos personalizados",
  },
];

export function About() {
  return (
    <section className="about" id="sobre" aria-labelledby="about-title">
      <div className="about__content">
        <div className="about__visual">
          <Image
            src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1200&q=85"
            alt="Ambiente elegante e acolhedor de uma clínica de estética"
            fill
            sizes="(max-width: 980px) 100vw, 46vw"
          />
          <div className="about__seal" aria-label="Atendimento humanizado">
            <span>Cuidado</span>
            <strong>humanizado</strong>
          </div>
        </div>

        <div className="about__copy">
          <p className="about__eyebrow">Sobre a clínica</p>
          <h2 id="about-title" className="about__title">
            Uma experiência estética feita com <em>escuta</em>, precisão e calma.
          </h2>
          <p className="about__text">
            A Belle Âme nasceu para transformar o cuidado estético em um ritual
            leve, seguro e personalizado. Cada protocolo é definido após avaliação
            individual, respeitando sua pele, seus objetivos e a naturalidade dos
            seus traços.
          </p>
          <p className="about__text">
            Aqui, tecnologia e toque humano caminham juntos: do primeiro contato ao
            pós-procedimento, tudo é pensado para que você se sinta orientada,
            confortável e confiante.
          </p>

          <div className="about__stats" aria-label="Indicadores da clínica">
            {stats.map((stat) => (
              <div className="about__stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
