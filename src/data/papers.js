export const papersText = {
  fr: {
    title: "Publications et conférences",
    description:
      "Ma contribution à la recherche sur les agents LLM et ma participation à des conférences internationales.",
    firstAuthor: "Première autrice",
    read: "Lire l'article",
    conferences: "Conférences",
    photos: "Voir la photo",
    close: "Fermer",
    previous: "Photo précédente",
    next: "Photo suivante",
  },
  en: {
    title: "Publications & conferences",
    description:
      "My research contribution on LLM agents and the international conferences I have attended.",
    firstAuthor: "First author",
    read: "Read the paper",
    conferences: "Conferences",
    photos: "View photo",
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
  },
}

export const papers = [
  {
    title:
      "Networked LLM Agents: Toward Autonomous LLMs for Querying Heterogeneous Databases",
    authors: [
      "Khadija Baddouj",
      "Mohammed Erradi",
      "Mohammed Ali Essabri",
      "Hanae Kolone",
      "Nour Oulad Moussa",
      "Rebii Jamal",
    ],
    venue: "NETYS 2025 · Rabat",
    publisher: "Springer · Lecture Notes in Computer Science",
    url: "https://dl.acm.org/doi/10.1007/978-3-032-00347-8_13",
  },
]

// photos : fichiers placés dans public/conferences/
export const conferences = [
  {
    name: "NETYS 2024",
    fr: {
      fullName: "12e conférence internationale sur les systèmes en réseau",
      date: "29-31 mai 2024",
      place: "Rabat",
      brief:
        "Les systèmes distribués et en réseau, du cloud au machine learning distribué.",
      topics: ["Cloud", "Calcul distribué", "Blockchain", "IoT et 5G", "IA distribuée"],
    },
    en: {
      fullName: "12th International Conference on Networked Systems",
      date: "May 29-31, 2024",
      place: "Rabat",
      brief:
        "Distributed and networked systems, from the cloud to distributed machine learning.",
      topics: ["Cloud", "Distributed computing", "Blockchain", "IoT & 5G", "Distributed AI"],
    },
    photos: [],
  },
  {
    name: "SRDS 2023",
    fr: {
      fullName: "42e symposium international sur les systèmes distribués fiables",
      date: "27-29 sept. 2023",
      place: "Marrakech",
      brief:
        "La fiabilité et la sécurité des systèmes distribués, avec une keynote sur la souveraineté numérique.",
      topics: ["Tolérance aux pannes", "Sécurité", "Blockchain", "IA distribuée", "Souveraineté numérique"],
    },
    en: {
      fullName: "42nd International Symposium on Reliable Distributed Systems",
      date: "Sept 27-29, 2023",
      place: "Marrakech",
      brief:
        "Reliability and security of distributed systems, with a keynote on digital sovereignty.",
      topics: ["Fault tolerance", "Security", "Blockchain", "Distributed AI", "Digital sovereignty"],
    },
    photos: [
      {
        src: "/conferences/srds-2023-1.jpg",
        fr: "Khadija Baddouj devant l'affiche du symposium SRDS 2023",
        en: "Khadija Baddouj next to the SRDS 2023 symposium banner",
      },
      {
        src: "/conferences/srds-2023-2.jpg",
        fr: "Keynote sur la souveraineté numérique et le cloud",
        en: "Keynote on digital sovereignty and cloud providers",
      },
      {
        src: "/conferences/srds-2023-3.jpg",
        fr: "Présentation sur la sécurité des grands modèles d'IA",
        en: "Talk on the security of large AI models",
      },
    ],
  },
  {
    name: "NETYS 2023",
    fr: {
      fullName: "11e conférence internationale sur les systèmes en réseau",
      date: "22-24 mai 2023",
      place: "UM6P, Benguerir",
      brief:
        "Les systèmes en réseau, de la vérification formelle à la sécurité et au machine learning.",
      topics: ["Machine learning", "Méthodes formelles", "Sécurité", "Tolérance aux pannes"],
    },
    en: {
      fullName: "11th International Conference on Networked Systems",
      date: "May 22-24, 2023",
      place: "UM6P, Benguerir",
      brief:
        "Networked systems, from formal verification to security and machine learning.",
      topics: ["Machine learning", "Formal methods", "Security", "Fault tolerance"],
    },
    photos: [],
  },
]