"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import styles from "./faq-section.module.css";

const questions = [
  {
    question: "Como faço para começar?",
    answer:
      "Chame pelo link da bio desta página e conte o seu objetivo. A partir daí, vocês combinam o acompanhamento online ou o atendimento na Clínica IDÉE, em Manaus.",
  },
  {
    question: "Quais são os focos da Beatriz?",
    answer:
      "Nutrição comportamental e gentil, com foco no comportamento alimentar e na relação com a comida: vida real com uma pitada de ciência, para quem cansou de recomeçar toda segunda.",
  },
  {
    question: "O atendimento é presencial ou online?",
    answer:
      "Os dois: acompanhamento online e atendimento presencial na Clínica IDÉE, em Manaus (AM). É só chamar pelo link da bio e indicar a modalidade que prefere.",
  },
  {
    question: "Onde encontro a Beatriz no Instagram?",
    answer:
      <>O perfil é <a href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>. Ela também participa do podcast Puxa Uma Cadeira, com episódios no link da bio.</>,
  },
];

export function FAQAccordion() {
  const [active, setActive] = useState<number | null>(1);

  return (
    <div className={styles.list} data-reveal>
      {questions.map((item, index) => {
        const expanded = active === index;

        return (
          <div className={styles.item} key={item.question}>
            <h3>
              <button
                className={styles.question}
                type="button"
                id={`faq-button-${index}`}
                aria-expanded={expanded}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setActive(current => current === index ? null : index)}
              >
                <span>{item.question}</span>
                <span className={styles.plus} aria-hidden="true" />
              </button>
            </h3>
            <div
              className={styles.answer}
              id={`faq-answer-${index}`}
              role="region"
              aria-labelledby={`faq-button-${index}`}
              aria-hidden={!expanded}
              inert={!expanded}
              data-open={expanded}
            >
              <div className={styles.answerClip}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
