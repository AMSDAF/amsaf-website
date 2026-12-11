import { ActionLink } from "@/components/action-link";
import { commercialContact } from "@/config/contact";
import { ContactInvitationMotion } from "./contact-invitation-motion";
import "./contact-invitation.css";

/* The homepage's closing statement. The single action reuses the commercial
   WhatsApp destination until the guided contact experience (AMSAF-046)
   replaces it in config/contact.ts. */
export function ContactInvitation() {
  return (
    <section
      aria-labelledby="contato-title"
      className="contact-invitation"
      id="contato"
    >
      <div aria-hidden="true" className="contact-invitation-light" />
      <div aria-hidden="true" className="contact-invitation-horizon" />
      <div className="site-container contact-invitation-content">
        <h2
          className="contact-invitation-heading font-display"
          id="contato-title"
        >
          Vamos transformar suas ideias em{" "}
          <span className="text-accent">algo único.</span>
        </h2>
        <p className="contact-invitation-description text-lede text-content-muted">
          Conte-nos sobre seu negócio, seus objetivos e o que você imagina para
          o seu próximo site.{" "}
          <span className="contact-invitation-closing">
            Tudo começa com uma conversa.
          </span>
        </p>
        <div className="contact-invitation-action">
          <ActionLink
            {...commercialContact}
            aria-label="Vamos conversar pelo WhatsApp"
            label="Vamos conversar"
            variant="contact"
          />
        </div>
        <p className="contact-invitation-note text-body-sm text-content-muted">
          Sem compromisso. O primeiro passo é entender seu negócio.
        </p>
      </div>
      <ContactInvitationMotion />
    </section>
  );
}
