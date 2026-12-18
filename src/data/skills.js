import { FaAws, FaJava } from "react-icons/fa6"
import {
  SiAngular,
  SiApachehadoop,
  SiApachespark,
  SiDjango,
  SiDocker,
  SiElasticsearch,
  SiKibana,
  SiMongodb,
  SiMysql,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiR,
  SiReact,
  SiScikitlearn,
  SiSpacy,
  SiTensorflow,
} from "react-icons/si"

// icon  : logo de l'outil (sinon, "short" affiche des initiales)
// color : couleur du logo quand il est mis en avant
export const skillCategories = [
  {
    label: { fr: "Visualisation de données", en: "Data visualization" },
    tools: [
      { name: "Tableau", short: "Ta", color: "#C2571A" },
      { name: "Power BI", short: "BI", color: "#A67C00" },
      { name: "Elasticsearch", icon: SiElasticsearch, color: "#00857C" },
      { name: "Kibana", icon: SiKibana, color: "#D6336C" },
    ],
  },
  {
    label: { fr: "Bases de données", en: "Databases" },
    tools: [
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MongoDB", icon: SiMongodb, color: "#3A9A3A" },
    ],
  },
  {
    label: { fr: "Langages et frameworks", en: "Languages & frameworks" },
    tools: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "R", icon: SiR, color: "#276DC3" },
      { name: "Java", icon: FaJava, color: "#C74634" },
      { name: "Django", icon: SiDjango, color: "#0C6B45" },
      { name: "React", icon: SiReact, color: "#0E8FB3" },
      { name: "Angular", icon: SiAngular, color: "#C3002F" },
    ],
  },
  {
    label: { fr: "Big Data", en: "Big Data" },
    tools: [
      { name: "Hadoop", icon: SiApachehadoop, color: "#B88A00" },
      { name: "Spark", icon: SiApachespark, color: "#E25A1C" },
    ],
  },
  {
    label: { fr: "Data Science et IA", en: "Data Science & AI" },
    tools: [
      { name: "NumPy", icon: SiNumpy, color: "#4D77CF" },
      { name: "Pandas", icon: SiPandas, color: "#150458" },
      { name: "Seaborn", short: "sns", color: "#4C72B0" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#E86A00" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "scikit-learn", icon: SiScikitlearn, color: "#E07B1A" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "spaCy", icon: SiSpacy, color: "#0889B5" },
      { name: "NLTK", short: "NL", color: "#3B6E8F" },
    ],
  },
  {
    label: { fr: "Cloud et conteneurisation", en: "Cloud & containers" },
    tools: [
      {
        name: "AWS",
        icon: FaAws,
        color: "#D97900",
        detail: "EC2 · S3 · ECR · SageMaker",
      },
      { name: "Docker", icon: SiDocker, color: "#1D86D9" },
    ],
  },
]