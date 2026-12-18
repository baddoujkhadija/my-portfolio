import { siDatacamp, siIbm, siMicrosoft } from "simple-icons"

export const certificationsText = {
  fr: {
    title: "Certifications",
    skills: "Compétences acquises",
    verify: "Voir le certificat",
  },
  en: {
    title: "Certifications",
    skills: "Skills gained",
    verify: "View certificate",
  },
}

// logo  : logo de l'organisme (sinon, "short" affiche des initiales)
// color : couleur du logo
const microsoft = { name: "Microsoft", logo: siMicrosoft, color: "#0067B8" }
const ibm = { name: "IBM", logo: siIbm, color: "#0530AD" }
const datacamp = { name: "DataCamp", logo: siDatacamp, color: "#038A3B" }
const learnkarts = { name: "LearnKartS", short: "LK", color: "#C2571A" }

// skills : un texte simple, ou { fr, en } s'il faut le traduire
export const certifications = [
  {
    name: "PL-300 : Power BI Data Analyst Associate",
    issuer: microsoft,
    platform: "Microsoft Certified",
    url: "", // TODO : lien Microsoft Learn
    skills: [
      "Power BI",
      "Power Query",
      "DAX",
      { fr: "Modélisation de données", en: "Data modeling" },
      { fr: "Visualisation", en: "Visualization" },
    ],
  },
  {
    name: "DP-600 : Fabric Analytics Engineer Associate",
    issuer: microsoft,
    platform: "Microsoft Certified",
    url: "", // TODO : lien Microsoft Learn
    skills: [
      "Microsoft Fabric",
      "Lakehouse",
      { fr: "Préparation de données", en: "Data preparation" },
      { fr: "Modèles sémantiques", en: "Semantic models" },
    ],
  },
  {
    name: "Generative AI Engineering and Fine-Tuning Transformers",
    issuer: ibm,
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/MTRHTH8323CX",
    skills: ["Transformers", "Fine-tuning", "PEFT", "LoRA / QLoRA", "Hugging Face", "PyTorch"],
  },
  {
    name: "Power BI Data Analyst Professional Certificate",
    issuer: microsoft,
    platform: "Coursera",
    url: "", // TODO : lien du certificat
    skills: [
      "Power BI",
      "Excel",
      "ETL",
      "SQL",
      { fr: "Modélisation de données", en: "Data modeling" },
    ],
  },
  {
    name: "Big Data Engineer – Explorer Award 2021",
    issuer: ibm,
    platform: "Credly",
    url: "https://www.credly.com/badges/069fd745-1c8a-4ae7-a704-8abc48591254/public_url",
    skills: ["Hadoop", "Spark", "HDFS", "MapReduce", "YARN", "HBase"],
  },
  {
    name: "Data Analyst",
    issuer: datacamp,
    platform: "",
    url: "https://www.datacamp.com/completed/statement-of-accomplishment/track/c38e89d36dd3b7034f0bfdfd2fb78144661cc065",
    // TODO : à compléter selon le programme suivi
    skills: [
      { fr: "Analyse de données", en: "Data analysis" },
      { fr: "Visualisation", en: "Visualization" },
    ],
  },
  {
    name: "Data Visualization with Python",
    issuer: ibm,
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/Z7C3OHR758EB",
    skills: ["Matplotlib", "Seaborn", "Plotly", "Dash", "Folium"],
  },
  {
    name: "Harnessing the Power of Data with Power BI",
    issuer: microsoft,
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/JG0TFPIFXYQ2",
    skills: [
      "Power BI",
      "Power Query",
      "Business Intelligence",
      { fr: "Analyse de données", en: "Data analysis" },
    ],
  },
  {
    name: "Git Fundamentals",
    issuer: learnkarts,
    platform: "Coursera",
    url: "https://www.coursera.org/account/accomplishments/verify/XBRNNGL17WUJ",
    skills: [
      "Git",
      "GitHub",
      { fr: "Gestion de versions", en: "Version control" },
      { fr: "Ligne de commande", en: "Command line" },
    ],
  },
]