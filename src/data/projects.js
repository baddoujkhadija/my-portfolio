// context : où le projet a été réalisé
// url     : lien GitHub ou démo (facultatif, "" = pas de bouton)
export const projects = [
  {
    id: "text-to-sql",
    url: "",
    tools: ["Python", "SQL", "LangChain", "Qwen", "Hugging Face", "PEFT", "QLoRA"],
    fr: {
      title: "Agent text-to-SQL pour le domaine juridique",
      context: "", // TODO : entreprise
      summary:
        "Un agent qui permet à des utilisateurs non techniques d'interroger une base juridique d'environ 50 tables en langage naturel, surtout en arabe.",
      metrics: [
        { value: "~50", label: "tables interrogées" },
        { value: "~200", label: "paires synthétiques" },
        { value: "3", label: "modèles fine-tunés" },
      ],
      steps: ["Question", "Sélection du schéma", "Agent Qwen", "Requête SQL"],
      points: [
        "Conception de l'agent avec LangChain et Qwen, avec des descriptions de schéma co-rédigées avec des experts et une sélection du schéma par embeddings.",
        "Génération de données d'entraînement synthétiques depuis un schéma obfusqué, pour protéger des données gouvernementales.",
        "Extension d'un framework d'évaluation SQL par exécution (sql-eval de Defog), révélant une chute de précision dès 3 tables jointes.",
        "Mise en place d'un pipeline de fine-tuning QLoRA configurable, repris par l'équipe.",
        "Démonstrations auprès de représentants du ministère de la Justice.",
      ],
    },
    en: {
      title: "Text-to-SQL agent for the legal domain",
      context: "", // TODO : entreprise
      summary:
        "An agent that lets non-technical users query a legal database of about 50 tables in natural language, mostly in Arabic.",
      metrics: [
        { value: "~50", label: "tables queried" },
        { value: "~200", label: "synthetic pairs" },
        { value: "3", label: "fine-tuned models" },
      ],
      steps: ["Question", "Schema selection", "Qwen agent", "SQL query"],
      points: [
        "Designed the agent with LangChain and Qwen, using schema descriptions co-written with experts and embedding-based schema selection.",
        "Generated synthetic training data from an obfuscated schema to protect government data.",
        "Extended an execution-based SQL evaluation framework (Defog's sql-eval), revealing an accuracy drop from 3 joined tables onwards.",
        "Built a configurable QLoRA fine-tuning pipeline, later adopted by the team.",
        "Delivered demos to representatives of the Ministry of Justice.",
      ],
    },
  },
  {
    id: "query-expansion",
    url: "",
    tools: ["Llama 3 8B", "LoRA", "GPT-4", "Embeddings", "Pyserini", "BEIR"],
    fr: {
      title: "Expansion de requêtes par LLM",
      context: "", // TODO : entreprise
      summary:
        "Des méthodes issues d'articles récents pour enrichir les requêtes d'un moteur de recherche avec des LLM, évaluées sur 15 jeux de données BEIR.",
      metrics: [
        { value: "+13,5 %", label: "NDCG@10 en moyenne" },
        { value: "14/15", label: "jeux améliorés" },
        { value: "500", label: "exemples de fine-tuning" },
      ],
      steps: ["Requête", "Expansion LLM", "Filtre embeddings", "Recherche"],
      points: [
        "Implémentation de méthodes d'expansion de requêtes par LLM, évaluées avec Pyserini.",
        "Conception d'un filtre par embeddings des phrases générées par le LLM, avec un NDCG@10 en hausse sur 14 jeux sur 15.",
        "Fine-tuning de Llama 3 (8B) avec LoRA sur 500 exemples générés par GPT-4 pour spécialiser l'expansion de requêtes.",
      ],
    },
    en: {
      title: "LLM-based query expansion",
      context: "", // TODO : entreprise
      summary:
        "Methods from recent papers that use LLMs to enrich search engine queries, evaluated on 15 BEIR datasets.",
      metrics: [
        { value: "+13.5%", label: "average NDCG@10" },
        { value: "14/15", label: "datasets improved" },
        { value: "500", label: "fine-tuning examples" },
      ],
      steps: ["Query", "LLM expansion", "Embedding filter", "Retrieval"],
      points: [
        "Implemented LLM-based query expansion methods, evaluated with Pyserini.",
        "Designed an embedding-based filter for LLM-generated sentences, improving NDCG@10 on 14 out of 15 datasets.",
        "Fine-tuned Llama 3 (8B) with LoRA on 500 GPT-4-generated examples to specialize it in query expansion.",
      ],
    },
  },
  {
    id: "finance-chatbot",
    url: "",
    tools: ["Python", "PyTorch", "Pandas", "Flask", "Docker", "ChromaDB", "Llama 3 8B", "Power BI"],
    fr: {
      title: "Chatbot financier avec IA générative et RAG",
      context: "Réalisé chez HenceForth",
      summary:
        "Un chatbot qui répond en temps réel à des questions financières en s'appuyant sur des documents pertinents.",
      steps: ["Question", "Recherche ChromaDB", "Prompt enrichi", "Llama 3"],
      points: [
        "Développement du chatbot avec l'IA générative et les techniques de Retrieval-Augmented Generation (RAG).",
        "Fine-tuning de Llama 3 8B pour la réponse aux questions et déploiement pour des interactions en temps réel.",
        "Intégration de la base de données vectorielle ChromaDB pour améliorer la précision des réponses.",
        "Extraction des documents pertinents pour affiner les prompts du LLM.",
      ],
    },
    en: {
      title: "Financial chatbot with generative AI and RAG",
      context: "Built at HenceForth",
      summary:
        "A chatbot that answers financial questions in real time, grounded in relevant documents.",
      steps: ["Question", "ChromaDB search", "Enriched prompt", "Llama 3"],
      points: [
        "Developed the chatbot with generative AI and Retrieval-Augmented Generation (RAG) techniques.",
        "Fine-tuned Llama 3 8B for question answering and deployed it for real-time interactions.",
        "Integrated the ChromaDB vector database to improve answer accuracy.",
        "Retrieved relevant documents to refine the LLM prompts.",
      ],
    },
  },
  {
    id: "bert-search",
    url: "",
    tools: ["Python", "PyTorch", "Transformers", "BERT", "BM25", "Flask", "Docker"],
    fr: {
      title: "Moteur de recherche sémantique avec BERT",
      context: "Réalisé chez HenceForth · Stage de fin d'études",
      summary:
        "Un moteur de recherche qui comprend le sens des requêtes pour fournir des résultats plus pertinents.",
      steps: ["Requête", "BM25", "BERT", "Résultats classés"],
      points: [
        "Développement d'un moteur de recherche avec BERT pour une récupération d'information améliorée.",
        "Ajustement de BERT pour la classification afin de renforcer la recherche sémantique.",
        "Implémentation d'un système de classement combinant BM25 et BERT.",
      ],
    },
    en: {
      title: "Semantic search engine with BERT",
      context: "Built at HenceForth · Final-year internship",
      summary:
        "A search engine that understands the meaning of queries to deliver more relevant results.",
      steps: ["Query", "BM25", "BERT", "Ranked results"],
      points: [
        "Developed a BERT-based search engine for improved information retrieval.",
        "Fine-tuned BERT for classification to strengthen semantic search.",
        "Implemented a ranking system combining BM25 and BERT.",
      ],
    },
  },
  {
    id: "vector-database",
    url: "",
    tools: ["Python", "PyTorch", "Spark", "Kafka", "Hadoop HDFS", "BERT", "Docker"],
    fr: {
      title: "Base de données vectorielle pour documents",
      context: "Réalisé chez HenceForth",
      summary:
        "Une base qui stocke, organise et retrouve des documents à partir de leurs représentations vectorielles.",
      steps: ["Documents", "Kafka et Spark", "Vecteurs BERT", "Recherche"],
      points: [
        "Création d'une base de données vectorielle pour stocker et organiser des documents.",
        "Mise en place d'une recherche avancée basée sur la similarité vectorielle, pour des requêtes plus précises et plus rapides.",
        "Utilisation de Hadoop, Spark et Kafka pour paralléliser le traitement et améliorer la scalabilité.",
      ],
    },
    en: {
      title: "Vector database for documents",
      context: "Built at HenceForth",
      summary:
        "A database that stores, organizes and retrieves documents using their vector representations.",
      steps: ["Documents", "Kafka & Spark", "BERT vectors", "Search"],
      points: [
        "Built a vector database to store and organize documents.",
        "Set up advanced search based on vector similarity for faster and more accurate queries.",
        "Used Hadoop, Spark and Kafka to parallelize processing and improve scalability.",
      ],
    },
  },
]