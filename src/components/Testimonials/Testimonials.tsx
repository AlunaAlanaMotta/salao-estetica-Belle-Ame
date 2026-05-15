import "./Testimonials.css";

const testimonials = [
  {
    name: "Marina L.",
    treatment: "Limpeza de pele premium",
    quote:
      "Foi a primeira vez que senti um atendimento realmente personalizado. Minha pele ficou leve, iluminada e sem aquela sensação agressiva.",
  },
  {
    name: "Camila R.",
    treatment: "Protocolo de glow",
    quote:
      "A avaliação foi muito cuidadosa. Entendi o que minha pele precisava e o resultado ficou natural, exatamente como eu queria.",
  },
  {
    name: "Bianca M.",
    treatment: "Drenagem modeladora",
    quote:
      "O ambiente é calmo, bonito e o atendimento transmite muita segurança. Saí me sentindo cuidada do começo ao fim.",
  },
];

export function Testimonials() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="testimonials__content">
        <div className="testimonials__header">
          <p className="testimonials__eyebrow">Depoimentos</p>
          <h2 id="testimonials-title" className="testimonials__title">
            Histórias de quem escolheu se cuidar com <em>leveza</em>.
          </h2>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial) => (
            <article className="testimonial-card" key={testimonial.name}>
              <div className="testimonial-card__stars" aria-label="Avaliação 5 de 5">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <blockquote>{testimonial.quote}</blockquote>
              <footer>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.treatment}</span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
