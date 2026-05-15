import "./Services.css";

const treatments = [
  {
    eyebrow: "Facial",
    title: "Limpeza de pele premium",
    description:
      "Higienização profunda, extração cuidadosa e finalização calmante para uma pele mais leve, uniforme e luminosa.",
  },
  {
    eyebrow: "Rejuvenescimento",
    title: "Protocolos de glow",
    description:
      "Combinações personalizadas para melhorar textura, viço e hidratação, respeitando as necessidades da sua pele.",
  },
  {
    eyebrow: "Corporal",
    title: "Drenagem modeladora",
    description:
      "Técnicas manuais para estimular bem-estar, reduzir sensação de retenção e valorizar os contornos naturais.",
  },
  {
    eyebrow: "Avançado",
    title: "Estética personalizada",
    description:
      "Avaliação individual para indicar tratamentos alinhados ao seu objetivo, rotina e momento da pele.",
  },
];

export function Services() {
  return (
    <section className="services" id="tratamentos" aria-labelledby="services-title">
      <div className="services__content">
        <div className="services__intro">
          <p className="services__eyebrow">Tratamentos</p>
          <h2 id="services-title" className="services__title">
            Protocolos pensados para resultados <em>naturais</em>.
          </h2>
        </div>

        <p className="services__text">
          Cada atendimento começa com uma escuta cuidadosa. A partir dela, a clínica
          combina técnica, produtos selecionados e um plano estético que conversa
          com a sua rotina.
        </p>

        <div className="services__grid">
          {treatments.map((treatment, index) => (
            <article className="service-card" key={treatment.title}>
              <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
              <p className="service-card__eyebrow">{treatment.eyebrow}</p>
              <h3>{treatment.title}</h3>
              <p>{treatment.description}</p>
              <a href="#contato" aria-label={`Agendar avaliação para ${treatment.title}`}>
                Agendar avaliação
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
