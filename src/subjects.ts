export type SubjectKind = "trainer" | "reference";

export interface SubjectConfig {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  kind: SubjectKind;
}

export const SUBJECTS: SubjectConfig[] = [
  {
    slug: "gmdss",
    title: "ГМССБ",
    shortTitle: "ГМССБ",
    description: "Тренажёр: 179 вопросов, 6 режимов, статистика.",
    kind: "trainer",
  },
  {
    slug: "tks",
    title: "Телекоммуникационные системы",
    shortTitle: "ТКС",
    description: "64 вопроса к зачёту — справочник с поиском.",
    kind: "reference",
  },
];

export function getSubject(slug: string): SubjectConfig | undefined {
  return SUBJECTS.find((s) => s.slug === slug);
}
