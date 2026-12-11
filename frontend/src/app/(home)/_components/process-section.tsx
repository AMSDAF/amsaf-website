import { ProcessMotion } from "./process-motion";
import "./process-section.css";

const steps = [
  {
    title: "Entendemos seu negócio.",
    description:
      "Conversamos sobre suas necessidades, objetivos e expectativas para o projeto.",
  },
  {
    title: "Definimos a proposta.",
    description:
      "Apresentamos o escopo, o investimento e os prazos de desenvolvimento.",
  },
  {
    title: "Construímos seu site.",
    description:
      "Desenvolvemos uma solução alinhada à sua identidade, compartilhando o andamento do projeto.",
  },
  {
    title: "Revisamos juntos.",
    description:
      "Você acompanha o resultado, solicita ajustes e aprova a versão final.",
  },
  {
    title: "Publicamos seu site.",
    description:
      "Configuramos o domínio e disponibilizamos seu site para receber visitantes.",
  },
];

/* One continuous path: solid from the first conversation to publication, then
   dashed into the optional care that may follow it. */
export function ProcessSection() {
  return (
    <section
      aria-labelledby="como-funciona-title"
      className="border-b border-border bg-canvas py-section"
      id="como-funciona"
    >
      <div className="site-container">
        <div className="text-center">
          <h2
            className="mx-auto max-w-[18ch] font-display text-heading"
            id="como-funciona-title"
          >
            Da primeira conversa{" "}
            <span className="text-accent">à publicação.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[52ch] text-lede text-content-muted">
            Um processo transparente e colaborativo, para que você acompanhe
            cada etapa da construção do seu site.
          </p>
        </div>

        <div className="process">
          <ol className="process-steps" role="list">
            {steps.map(({ title, description }, index) => (
              <li className="process-step" key={title}>
                <span aria-hidden="true" className="process-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="process-title font-display">{title}</h3>
                <p className="process-description text-content-muted">
                  {description}
                </p>
                <span aria-hidden="true" className="process-line" />
                {index < steps.length - 1 && (
                  <span aria-hidden="true" className="process-fill" />
                )}
              </li>
            ))}
          </ol>

          <aside
            aria-labelledby="como-funciona-cuidado"
            className="process-care"
          >
            <h3
              className="process-care-title font-display"
              id="como-funciona-cuidado"
            >
              O cuidado pode continuar após a publicação.
            </h3>
            <p className="text-content-muted">
              Caso necessário, oferecemos planos opcionais de manutenção,
              monitoramento e suporte para o seu site.
            </p>
          </aside>
        </div>
      </div>
      <ProcessMotion />
    </section>
  );
}
