export const translations = {
  fr: {
  nav: {
  about: "À propos",
  experience: "Expériences",
  education: "Formation",
  skills: "Compétences",
  certifications: "Certifications",
  projects: "Projets",
  papers: "Publications",
},

    hero: {
      greeting: "Bonjour, je suis",
      eyebrow: "DATA ANALYST / DATA SCIENTIST",

      headline: "Des données aux bonnes décisions.",

      role: "Data Analyst & Data Scientist",

      description:
        "Data Analyst spécialisée en BI et IA, avec plus de 3 ans d'expérience en analyse exploratoire, modélisation prédictive et reporting automatisé.",

      projectsButton: "Découvrir mes projets",
      contactButton: "Me contacter",
      cvButton: "Télécharger mon CV",


      visualTitle: "Du signal à l'insight",

      step1: "01 / EXPLORER",
      step2: "02 / MODÉLISER",
      step3: "03 / RESTITUER",
    },

    about: {
      title: "À propos de moi",
      description:
        "Passionnée par la Data et l'intelligence artificielle, je conçois des solutions qui transforment les données en valeur métier.",
    },

    skills: {
      title: "Compétences techniques",
    
    },

    experience: {
      title: "Expériences professionnelles",

      items: [
        {
          role: "Data Analyst",
          company: "BTechnologie / Bouygues Telecom",
          location: "Rabat",
          period: "Mai 2025 – Présent",
          current: true,
          missions: [
            {
              title: "Préparation et qualité des données",
              text: "Conception de pipelines automatisés en Python (Pandas, NumPy) pour le nettoyage, la normalisation, la détection d'anomalies et la mise en conformité des jeux de données selon les règles métiers.",
              tags: ["Python", "Pandas", "NumPy"],
            },
            {
              title: "Cycle de vie de la donnée et industrialisation",
              text: "Gestion des flux de bout en bout (extraction ETL, transformation, mise en production), garantissant la disponibilité de données fiables pour l'analyse exploratoire (EDA) et les besoins analytiques.",
              tags: ["ETL", "EDA"],
            },
            {
              title: "Analyse et monitoring de la performance",
              text: "Développement et suivi de tableaux de bord BI pour auditer l'évolution des métriques clés, identifier les dérives de données (data drift) et orienter les décisions métiers.",
              tags: ["Dashboards BI", "Data drift"],
            },
          ],
        },
        {
          role: "Data Scientist",
          company: "HenceForth",
          location: "Rabat", 
          period: "Février 2023 - août 2023", 
          current: false,
          missions: [
            {
              title: "Préparation des données",
              text: "Collecte, nettoyage, structuration et annotation de jeux de données complexes (textuels et relationnels) nécessaires à l'entraînement, au fine-tuning et à l'évaluation des modèles.",
              tags: ["Data preprocessing"],
            },
            {
              title: "Fine-tuning de LLM et NLP",
              text: "Conception de pipelines complets combinant le fine-tuning de modèles Transformers et leur évaluation automatisée afin d'améliorer leur précision pour répondre aux besoins métiers spécifiques.",
              tags: ["LLM", "Transformers", "NLP"],
            },
            {
              title: "Architectures RAG et agents IA",
              text: "Conception de systèmes Retrieval-Augmented Generation (RAG), intégration de bases de données vectorielles (embeddings) et développement d'agents conversationnels et de chatbots contextuels.",
              tags: ["RAG", "Embeddings", "Agents IA"],
            },
            {
              title: "Reporting BI et communication stratégique",
              text: "Conception de tableaux de bord et de rapports analytiques détaillés pour suivre la performance des modèles.",
              tags: ["Reporting BI"],
            },
          ],
        },
        {
          role: "Stage de fin d'études",
          company: "HenceForth",
          location: "Rabat",
          period: "Février 2023 – Août 2023",
          current: false,
          missions: [
            {
              title: "Moteur de recherche sémantique",
              text: "Développement d'un moteur de recherche basé sur BERT, capable de mieux comprendre et interpréter les requêtes pour améliorer la récupération d'information.",
              tags: ["Python", "Flask", "Docker"],
            },
            {
              title: "Fine-tuning de BERT",
              text: "Ajustement de BERT sur une tâche de classification afin de renforcer la recherche sémantique.",
              tags: ["BERT", "PyTorch", "Transformers"],
            },
            {
              title: "Classement hybride BM25 et BERT",
              text: "Implémentation d'un système de classement combinant la recherche par mots-clés (BM25) et la compréhension sémantique de BERT pour de meilleures performances.",
              tags: ["BM25", "Ranking"],
            },
            {
              title: "Optimisation de la pertinence",
              text: "Optimisation de la recherche sémantique à l'aide de techniques NLP avancées pour fournir des résultats plus pertinents.",
              tags: ["NLP", "Recherche sémantique"],
            },
          ],
        },
      ],
    },

    projects: {
      title: "Projets",
      button: "Voir le projet",
    },

    contact: {
      title: "Travaillons ensemble",
      description:
        "Vous avez un projet Data ou AI ? N'hésitez pas à me contacter.",
      button: "Envoyer un message",
    },

    expertise: {
      title: "Ce que je fais",
      items: [
        {
          number: "01",
          title: "Analyse et visualisation",
          skills: "Power BI · Tableau · Microsoft Fabric",
        },
        {
          number: "02",
          title: "Qualité des données et ETL",
          skills: "Python · SQL · Contrôles automatisés",
        },
        {
          number: "03",
          title: "Modélisation et IA",
          skills: "Analyse prédictive · LLM · RAG",
        },
      ],
    },
  },

  en: {
      nav: {
  about: "About",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  certifications: "Certifications",
  projects: "Projects",
  papers: "Papers",
}   ,

    hero: {
      greeting: "Hello, I'm",
      eyebrow: "DATA ANALYST / DATA SCIENTIST",

      headline: "From data to better decisions.",

      role: "Data Analyst & Data Scientist",

      description:
        "Data Analyst specializing in BI and AI, with over 3 years of experience in exploratory analysis, predictive modeling and automated reporting.",

      projectsButton: "Explore my projects",
      contactButton: "Contact me",
      cvButton: "Download my CV",

   
      visualTitle: "From signal to insight",

      step1: "01 / EXPLORE",
      step2: "02 / MODEL",
      step3: "03 / DELIVER",
    },

    about: {
      title: "About Me",
      description:
        "Passionate about Data and Artificial Intelligence, I build solutions that transform data into business value.",
    },

    skills: {
      title: "Technical Skills",
    },

    experience: {
      title: "Professional Experience",
      items: [
        {
          role: "Data Analyst",
          company: "BTechnologie / Bouygues Telecom",
          location: "Rabat",
          period: "May 2025 – Present",
          current: true,
          missions: [
            {
              title: "Data preparation & quality",
              text: "Design automated Python pipelines (Pandas, NumPy) to clean and normalize datasets, detect anomalies and ensure compliance with business rules.",
              tags: ["Python", "Pandas", "NumPy"],
            },
            {
              title: "Data lifecycle & industrialization",
              text: "Manage end-to-end data flows (ETL extraction, transformation, deployment to production), ensuring reliable data is available for exploratory analysis (EDA) and analytics needs.",
              tags: ["ETL", "EDA"],
            },
            {
              title: "Performance analysis & monitoring",
              text: "Build and maintain BI dashboards to audit key metrics over time, identify data drift and guide business decisions.",
              tags: ["BI dashboards", "Data drift"],
            },
          ],
        },
        {
          role: "Data Scientist",
          company: "HenceForth",
          location: "Rabat", 
          period: "Février 2023 - août 2023",
          current: false,
          missions: [
            {
              title: "Data preparation",
              text: "Collected, cleaned, structured and annotated complex datasets (textual and relational) for model training, fine-tuning and evaluation.",
              tags: ["Data preprocessing"],
            },
            {
              title: "LLM fine-tuning & NLP",
              text: "Designed complete pipelines combining Transformer model fine-tuning with automated evaluation to improve accuracy for specific business needs.",
              tags: ["LLM", "Transformers", "NLP"],
            },
            {
              title: "RAG architectures & AI agents",
              text: "Designed Retrieval-Augmented Generation (RAG) systems, integrated vector databases (embeddings) and developed conversational agents and contextual chatbots.",
              tags: ["RAG", "Embeddings", "AI agents"],
            },
            {
              title: "BI reporting & strategic communication",
              text: "Designed dashboards and detailed analytical reports to track model performance.",
              tags: ["BI reporting"],
            },
          ],
        },
        {
          role: "Final-year internship",
          company: "HenceForth",
          location: "Rabat",
          period: "February 2023 – August 2023",
          current: false,
          missions: [
            {
              title: "Semantic search engine",
              text: "Developed a BERT-based search engine that better understands and interprets queries to improve information retrieval.",
              tags: ["Python", "Flask", "Docker"],
            },
            {
              title: "BERT fine-tuning",
              text: "Fine-tuned BERT on a classification task to strengthen semantic search.",
              tags: ["BERT", "PyTorch", "Transformers"],
            },
            {
              title: "Hybrid ranking with BM25 and BERT",
              text: "Implemented a ranking system combining keyword search (BM25) with BERT's semantic understanding for better performance.",
              tags: ["BM25", "Ranking"],
            },
            {
              title: "Relevance optimization",
              text: "Optimized semantic search with advanced NLP techniques to deliver more relevant results.",
              tags: ["NLP", "Semantic search"],
            },
          ],
        },
      ],
    },

    projects: {
      title: "Projects",
      button: "View project",
    },

    contact: {
      title: "Let's work together",
      description:
        "Have a Data or AI project? Feel free to get in touch.",
      button: "Send a message",
    },

    expertise: {
      title: "What I do",
      items: [
        {
          number: "01",
          title: "Analytics & Visualization",
          skills: "Power BI · Tableau · Microsoft Fabric",
        },
        {
          number: "02",
          title: "Data Quality & ETL",
          skills: "Python · SQL · Automated checks",
        },
        {
          number: "03",
          title: "Modeling & AI",
          skills: "Predictive analytics · LLM · RAG",
        },
      ],
    },
  },
}