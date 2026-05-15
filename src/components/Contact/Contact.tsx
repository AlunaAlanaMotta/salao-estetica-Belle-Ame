import "./Contact.css";

const contactItems = [
  {
    label: "WhatsApp",
    value: "(11) 99999-0000",
  },
  {
    label: "Endereço",
    value: "Rua das Flores, 128 - Jardim Europa",
  },
  {
    label: "Horário",
    value: "Segunda a sábado, das 9h às 19h",
  },
];

export function Contact() {
  return (
    <section className="contact" id="contato" aria-labelledby="contact-title">
      <div className="contact__content">
        <div className="contact__copy">
          <p className="contact__eyebrow">Agendamento</p>
          <h2 id="contact-title" className="contact__title">
            Comece com uma avaliação feita para a sua <em>pele</em>.
          </h2>
          <p className="contact__text">
            Conte um pouco sobre o que você busca e nossa equipe orienta o melhor
            caminho para iniciar seu cuidado com segurança, naturalidade e calma.
          </p>

          <div className="contact__actions">
            <a
              className="contact__button contact__button--primary"
              href="https://wa.me/5511999990000"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
            </a>
            <a className="contact__button contact__button--secondary" href="tel:+5511999990000">
              Ligar para a clínica
            </a>
          </div>
        </div>

        <aside className="contact__panel" aria-label="Informações de contato">
          <div className="contact__panel-glow" aria-hidden="true" />
          <div className="contact__panel-header">
            <span>Consulta inicial</span>
            <strong>
              Avaliação <em>personalizada</em>
            </strong>
            <p>Um primeiro contato para entender seus objetivos e indicar o caminho mais seguro.</p>
          </div>

          <div className="contact__list">
            {contactItems.map((item) => (
              <div className="contact__item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>

          <div className="contact__panel-footer">
            <span>Resposta em horário comercial</span>
            <a className="contact__map" href="https://maps.google.com" target="_blank" rel="noopener noreferrer">
              Ver localização
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
