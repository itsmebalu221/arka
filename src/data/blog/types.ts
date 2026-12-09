import type { ReactNode } from "react";

export type ArticleContent = {
  intro: ReactNode;
  sections: readonly { id: string; title: string; body: ReactNode }[];
  faq: readonly { question: string; answer: ReactNode }[];
};
