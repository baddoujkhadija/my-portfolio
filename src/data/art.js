export const art = {
  fr: {
    section: "Centre d'intérêt",
    title: "D'où vient mon intérêt pour la data ? De la peinture.",
    text: "Devant une toile comme devant un jeu de données, je commence par observer, puis je choisis ce qui mérite d'être vu. J'apporte ce regard artistique à vos données.",
    chartTitle: "Alors j'ai aussi analysé mon tableau",
    hint: "Choisissez une couleur pour la retrouver sur la toile.",
    alt: "Peinture de Khadija Baddouj : portrait d'une femme aux yeux fermés, le visage composé de touches de couleurs",
  
  },
  en: {
    section: "Personal interest",
    title: "Where does my interest in data come from? Painting.",
    text: "With a canvas or a dataset, I start by observing, then choose what deserves to be seen. I bring that artistic eye to your data.",
    chartTitle: "So I analysed my painting too",
    hint: "Pick a color to find it on the canvas.",
    alt: "Painting by Khadija Baddouj: portrait of a woman with closed eyes, her face made of patches of color",
    caption: "Painting by Khadija Baddouj",
  },
}

// Couleurs dominantes du tableau, mesurées sur la photo (k-means, 6 groupes)
export const colors = [
  { hex: "#6D8F89", share: 30, fr: "Turquoise", en: "Turquoise" },
  { hex: "#5D5F59", share: 18, fr: "Gris pierre", en: "Stone grey" },
  { hex: "#3B241F", share: 16, fr: "Brun profond", en: "Deep brown" },
  { hex: "#D5B282", share: 14, fr: "Sable", en: "Sand" },
  { hex: "#B0C4AF", share: 11, fr: "Vert d'eau", en: "Sea green" },
  { hex: "#954734", share: 10, fr: "Rouge brique", en: "Brick red" },
]