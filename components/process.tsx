import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import { bookingLink } from "@/lib/site";
import styles from "./process.module.css";

const steps = [
  { number: "01", title: "Primeira conversa", description: "Você chama pelo link da bio, conta o seu objetivo e escolhe entre o acompanhamento online ou a Clínica IDÉE, em Manaus." },
  { number: "02", title: "Plano para a sua rotina", description: "A estratégia é montada a partir da sua rotina, da sua relação com a comida e do seu comportamento alimentar." },
  { number: "03", title: "Constância e ajustes", description: "O acompanhamento segue com ajustes ao longo do caminho — constância, sem precisar recomeçar toda segunda." },
];

export function Process() {
  return (
    <section className={styles.section} id="como-funciona" tabIndex={-1} aria-labelledby="process-heading">
      <div className="section-kicker" data-reveal><span>02 / COMO FUNCIONA</span></div>
      <div className={styles.introduction}>
        <h2 id="process-heading" data-reveal>Como funciona<br /><em>o atendimento</em></h2>
        <p data-reveal>Acompanhamento online e atendimento na Clínica IDÉE, em Manaus, com nutrição comportamental e gentil.</p>
      </div>
      <ol className={styles.steps} aria-label="Etapas do atendimento">
        {steps.map((step,index)=>(
          <li key={step.number} className={styles.step} data-reveal="up" data-delay={index*120}>
            <div className={styles.stepTop}><span className={styles.number}>{step.number}</span><span className={styles.line} /><span className={styles.point} /></div>
            <h3>{step.title}</h3><p>{step.description}</p>
            <span className={styles.icon} aria-hidden="true">{index===1?<MotionIcon />:<LeafIcon />}</span>
          </li>
        ))}
      </ol>
      <a className="text-link" href={bookingLink()} target="_blank" rel="noopener noreferrer" data-reveal>Agendar consulta <ArrowUpRight /></a>
    </section>
  );
}
