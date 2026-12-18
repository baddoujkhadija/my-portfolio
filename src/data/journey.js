// Les étapes du graphique du Hero, dans l'ordre chronologique
// group : 0 = formation, 1 = expérience, 2 = recherche
export const journey = {
  fr: {
    title: "Un parcours en progression",
    hint: "Parcourez mes étapes",
    previous: "Étape précédente",
    next: "Étape suivante",
    verdict: "Conclusion : je suis la bonne candidate pour vous.",
    verdictNote: "Marge d'erreur : un café pour en discuter.",
    groups: ["Formation", "Expérience", "Recherche"],
    steps: [
      { year: "2018", group: 0, name: "Bac Sciences Mathématiques", detail: "Mention Très Bien" },
      { year: "2020", group: 0, name: "Classes préparatoires MP", detail: "CPGE, Errachidia" },
      { year: "2023", group: 0, name: "Ingénieure en génie logiciel", detail: "ENSIAS, Rabat" },
      { year: "2023", group: 1, name: "Data Scientist", detail: "HenceForth" },
      { year: "2025", group: 1, name: "Data Analyst", detail: "BTechnologie / Bouygues Telecom" },
      { year: "2025", group: 2, name: "Première autrice d'un article", detail: "Agents LLM, NETYS 2025" },
    ],
  },
  en: {
    title: "A journey of growth",
    hint: "Explore my journey",
    previous: "Previous step",
    next: "Next step",
    verdict: "Conclusion: I'm the right candidate for you.",
    verdictNote: "Margin of error: one coffee to talk it over.",
    groups: ["Education", "Experience", "Research"],
    steps: [
      { year: "2018", group: 0, name: "Baccalaureate in Mathematics", detail: "Highest honours" },
      { year: "2020", group: 0, name: "Preparatory classes", detail: "CPGE, Errachidia" },
      { year: "2023", group: 0, name: "Software engineering degree", detail: "ENSIAS, Rabat" },
      { year: "2023", group: 1, name: "Data Scientist", detail: "HenceForth" },
      { year: "2025", group: 1, name: "Data Analyst", detail: "BTechnologie / Bouygues Telecom" },
      { year: "2025", group: 2, name: "First author of a research paper", detail: "LLM agents, NETYS 2025" },
    ],
  },
}