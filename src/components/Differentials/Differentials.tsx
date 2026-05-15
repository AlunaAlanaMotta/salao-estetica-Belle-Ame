import "./Differentials.css";

const differentials = [
  {
    title: "Avaliação individual",
    description:
      "Antes de qualquer protocolo, entendemos sua pele, rotina, histórico e objetivo estético.",
  },
  {
    title: "Resultado natural",
    description:
      "A proposta é realçar, não transformar. Cada detalhe busca harmonia, leveza e segurança.",
  },
  {
    title: "Tecnologia com sensibilidade",
    description:
      "Equipamentos e ativos selecionados são combinados com técnica, escuta e acompanhamento próximo.",
  },
  {
    title: "Pós-cuidado orientado",
    description:
      "Você sai com recomendações claras para prolongar resultados e cuidar da pele com tranquilidade.",
  },
];

export function Differentials() {
  return (
    <section className="differentials" aria-labelledby="differentials-title">
      <div className="differentials__content">
        <div className="differentials__heading">
          <p className="differentials__eyebrow">Diferenciais</p>
          <h2 id="differentials-title" className="differentials__title">
            Cuidado estético com presença em cada <em>detalhe</em>.
          </h2>
        </div>

        <div className="differentials__panel">
          <div className="differentials__statement">
            <span>01</span>
            <p>
              Protocolos bem indicados começam com uma conversa honesta. Por isso,
              cada etapa é pensada para entregar beleza, conforto e previsibilidade.
            </p>
          </div>

          <div className="differentials__list">
            {differentials.map((item, index) => (
              <article className="differential-card" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
