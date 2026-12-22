import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Comportamento alimentar", detail: "Olhar para a relação com a comida — não só para o prato — para sair do ciclo de começar e largar.", Icon: MotionIcon },
  { title: "Vida real com ciência", detail: "Uma alimentação que cabe na vida de verdade, com uma pitada de ciência — não um jeito de comer que só cabe na vida perfeita.", Icon: LeafIcon },
  { title: "Constância sem recomeço", detail: "Menos regra e vigilância, mais consciência: constância no lugar de recomeçar toda segunda.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Menos recomeço,<br />mais <em>constância.</em></h2>
          <p className={styles.note} data-reveal>A proposta é uma nutrição gentil e comportamental, que faz sentido para a sua vida real — sem depender de vigilância para comer bem.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
