import "./digital-presence.css";

const presenceArguments = [
  {
    title: "Seja encontrado.",
    description:
      "Quando alguém procura pelo que você oferece, seu negócio precisa estar entre as possibilidades que essa pessoa encontra.",
  },
  {
    title: "Transmita confiança.",
    description:
      "Uma presença digital profissional ajuda seus clientes a conhecerem seu trabalho e perceberem sua qualidade antes mesmo do primeiro contato.",
  },
  {
    title: "Mostre seu valor.",
    description:
      "Seus diferenciais, sua história e a qualidade dos seus serviços merecem uma apresentação que reflita a identidade da sua empresa.",
  },
  {
    title: "Gere oportunidades.",
    description:
      "Facilite o acesso às informações que seus clientes precisam para tomar uma decisão e dar o próximo passo.",
  },
];

export function DigitalPresence() {
  return (
    <section
      aria-labelledby="presenca-digital-title"
      className="digital-presence bg-canvas"
      id="presenca-digital"
    >
      <div className="site-container">
        <div className="digital-presence-introduction text-center">
          <h2
            className="mx-auto max-w-[22ch] font-display text-heading"
            id="presenca-digital-title"
          >
            A qualidade do seu negócio merece ser{" "}
            <span className="text-accent">percebida.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[46ch] text-lede text-content-muted">
            A internet pode ser mais um caminho para que novos clientes conheçam
            e valorizem seu trabalho.
          </p>
        </div>
        <ul
          aria-label="Argumentos sobre presença digital"
          className="digital-presence-arguments"
          role="list"
          tabIndex={0}
        >
          {presenceArguments.map(({ title, description }, index) => (
            <li
              className="digital-presence-card rounded-card border border-border bg-surface"
              key={title}
            >
              <span
                aria-hidden="true"
                className="font-mono text-label text-accent-text"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-2xl leading-[1.1] font-bold tracking-[-0.02em]">
                {title}
              </h3>
              <p className="mt-3 text-body text-content-muted">{description}</p>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="digital-presence-position">
          <div className="digital-presence-segments">
            {presenceArguments.map(({ title }, index) => (
              <span
                className={index === 0 ? "bg-accent" : "bg-rule"}
                key={title}
              />
            ))}
          </div>
          <span className="shrink-0 font-mono text-label text-content-subtle">
            01 / 04
          </span>
        </div>
      </div>
    </section>
  );
}
