import { ActionLink } from "@/components/action-link";
import { HeroScene } from "./hero-scene";
const supportingCopy =
  "Crio sites que valorizam a identidade do seu negócio e fazem sua marca se destacar.";
export function HomeHero() {
  return (
    <HeroScene>
      <div className="content">
        <h1 className="headline font-display" id="hero-title">
          Seu negócio é <span className="text-accent">único.</span>{" "}
          <span className="headline-secondary block">
            Seu site também deve ser.
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-[38ch] text-lede text-balance text-content-muted">
          {supportingCopy}
        </p>
        <div className="actions mt-7 flex flex-wrap justify-center gap-3">
          <ActionLink
            href="/#servicos"
            label="Ver serviços e preços"
            variant="accent-primary"
          />
          <ActionLink
            href="/#trabalhos"
            label="Ver trabalhos"
            variant="secondary"
          />
        </div>
      </div>
    </HeroScene>
  );
}
