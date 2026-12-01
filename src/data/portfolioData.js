import tecnicasReunidasLogo from "../assets/logos/tecnicas-reunidas.png";
import uc3mLogo from "../assets/logos/uc3m.png";
import cunefLogo from "../assets/logos/cunef.png";
import awsLogo from "../assets/logos/aws.png";

export const CONTACT_EMAIL = "juancarloseovejero@gmail.com";
export const GITHUB_URL = "https://github.com/jcestefania";
export const LINKEDIN_URL =
  "https://www.linkedin.com/in/juan-carlos-estefan%C3%ADa-ovejero-b4b8862b3/";
export const CV_URLS = {
  es: (process.env.PUBLIC_URL || "") + "/cv/JuanCarlos_Estefania_CV.pdf",
  en: (process.env.PUBLIC_URL || "") + "/cv/JuanCarlos_Estefania_CV_EN.pdf",
};
export const CV_FILENAMES = {
  es: "CV_JuanCarlos_Estefania_Ovejero_ES.pdf",
  en: "CV_JuanCarlos_Estefania_Ovejero_EN.pdf",
};

export const translations = {
  es: {
    pageTitle: "Juan Carlos Estefanía Ovejero — Portfolio",
    skipToContent: "Saltar al contenido principal",
    nav: {
      experience: "Experiencia",
      education: "Educación",
      projects: "Proyectos",
      credentials: "Certificaciones",
      skills: "Habilidades",
      contact: "Contacto",
    },
    hero: {
      badge: "AI Engineer @ Técnicas Reunidas",
      title: "Juan Carlos Estefanía Ovejero",
      subtitle:
        "AI Engineer en Técnicas Reunidas. Graduado en Ingeniería Informática (CUNEF) y Máster en Inteligencia Artificial Aplicada por la Universidad Carlos III de Madrid (UC3M). Enfocado en agentes de IA, Machine Learning, NLP y arquitecturas cloud.",
      downloadCv: "Descargar CV (PDF)",
      viewProjects: "Explorar proyectos",
    },
    experience: {
      eyebrow: "Experiencia laboral",
      title: "Trayectoria Profesional",
      items: [
        {
          date: "Abril 2026 – Actualidad",
          location: "Madrid, España (Híbrido)",
          role: "AI Engineer",
          company: "Técnicas Reunidas",
          logo: tecnicasReunidasLogo,
          logoAlt: "Logo de Técnicas Reunidas",
          summary:
            "Departamento de Aplicaciones Corporativas (equipo de IA), enfocado en la optimización de procesos industriales mediante Inteligencia Artificial y arquitecturas .NET.",
          highlights: [
            {
              strong: "Desarrollo de Software:",
              text: "Diseño y desarrollo de aplicaciones dentro del entorno .NET.",
            },
            {
              strong: "IA y Desarrollo de Agentes:",
              text: "Diseño, desarrollo y despliegue de agentes de IA personalizados mediante el framework Google ADK.",
            },
            {
              strong: "Transformación Digital:",
              text: "Liderazgo en la integración y adopción de procedimientos basados en IA dentro de flujos de ingeniería y producción.",
            },
            {
              strong: "Machine Learning:",
              text: "Desarrollo, despliegue y mantenimiento de modelos de ML orientados a automatizar y optimizar procesos internos.",
            },
            {
              strong: "Innovación y Arquitectura:",
              text: "Arquitectura de soluciones escalables de IA para mejorar la eficiencia operativa en operaciones de energía e ingeniería.",
            },
          ],
        },
      ],
    },
    education: {
      eyebrow: "Formación universitaria",
      title: "Trayectoria Académica",
      items: [
        {
          date: "2025 – 2026",
          title: "Máster en Inteligencia Artificial Aplicada",
          org: "Universidad Carlos III de Madrid (UC3M)",
          logo: uc3mLogo,
          logoAlt: "Logo de la Universidad Carlos III de Madrid (UC3M)",
          highlights: [
            {
              strong: "TFM (9,6/10 — Sobresaliente):",
              text: "Enrutamiento autónomo de drones en búsqueda y rescate sobre mapas vectorizados con metaheurísticas bioinspiradas.",
            },
            {
              strong: "Campeón Competición de Machine Learning",
              text: "de la titulación.",
            },
          ],
        },
        {
          date: "2021 – 2025",
          title: "Grado en Ingeniería Informática (Mención en Computación)",
          org: "CUNEF Universidad (Escuela Politécnica Superior)",
          logo: cunefLogo,
          logoAlt: "Logo de CUNEF Universidad",
          highlights: [
            {
              strong: "Matrícula de Honor",
              text: "en Inteligencia Artificial, Machine Learning y TFG (9,6/10).",
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow: "Portafolio técnico",
      title: "Proyectos Destacados",
      filterAll: "Todos",
      filterAi: "IA & NLP",
      filterIot: "IoT & Sistemas",
      featured: "Destacado",
      viewCode: "Ver en GitHub",
    },
    credentials: {
      eyebrow: "Acreditaciones",
      title: "Idiomas y Certificaciones",
      languagesTitle: "Idiomas",
      certificationsTitle: "Certificaciones",
      languages: [
        { flag: "es", name: "Español", level: "Nativo" },
        { flag: "gb", name: "Inglés", level: "C1 — Cambridge Advanced" },
        { flag: "fr", name: "Francés", level: "Básico" },
      ],
      certifications: [
        {
          title: "AWS Academy Graduate – Cloud Foundations",
          subtitle: "AWS Cloud Practitioner",
          issuer: "Amazon Web Services",
          logo: awsLogo,
          logoAlt: "Logo de Amazon Web Services (AWS)",
          url: "https://www.credly.com/badges/57da8153-bfba-4f82-b8be-6b7fdcda570f/public_url",
          cta: "Ver credencial",
        },
      ],
    },
    skills: {
      eyebrow: "Stack tecnológico",
      title: "Habilidades Técnicas",
      categories: [
        { key: "languages", title: "Lenguajes" },
        { key: "ai", title: "IA y Datos" },
        { key: "web", title: "Web, Cloud y Herramientas" },
        { key: "db", title: "Bases de Datos" },
      ],
    },
    contact: {
      eyebrow: "Hablemos",
      title: "Contacto",
      desc: "¿Quieres comentar un proyecto, colaborar o hablar sobre una oportunidad profesional? Escríbeme directamente o usa el formulario.",
      copy: "Copiar email",
      copied: "¡Copiado!",
      cv: "CV (PDF)",
      formNameLabel: "Nombre completo",
      formNamePlaceholder: "Tu nombre",
      formEmailLabel: "Email",
      formEmailPlaceholder: "tu@email.com",
      formMessageLabel: "Mensaje",
      formMessagePlaceholder: "Escribe tu mensaje aquí...",
      submit: "Enviar mensaje",
      sending: "Enviando...",
      successMsg: "Mensaje enviado correctamente. ¡Gracias por contactar!",
      errorMsg:
        "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por email.",
    },
    footer: {
      location: "Pozuelo de Alarcón, Madrid",
      lastUpdated: "Última actualización:",
      backTop: "Volver arriba ↑",
    },
  },
  en: {
    pageTitle: "Juan Carlos Estefanía Ovejero — Portfolio",
    skipToContent: "Skip to main content",
    nav: {
      experience: "Experience",
      education: "Education",
      projects: "Projects",
      credentials: "Certifications",
      skills: "Skills",
      contact: "Contact",
    },
    hero: {
      badge: "AI Engineer @ Técnicas Reunidas",
      title: "Juan Carlos Estefanía Ovejero",
      subtitle:
        "AI Engineer at Técnicas Reunidas. B.Sc. in Computer Science (CUNEF) and M.Sc. in Applied Artificial Intelligence from Universidad Carlos III de Madrid (UC3M). Focused on AI agents, Machine Learning, NLP, and cloud architectures.",
      downloadCv: "Download CV (PDF)",
      viewProjects: "Explore projects",
    },
    experience: {
      eyebrow: "Work history",
      title: "Professional Experience",
      items: [
        {
          date: "April 2026 – Present",
          location: "Madrid, Spain (Hybrid)",
          role: "AI Engineer",
          company: "Técnicas Reunidas",
          logo: tecnicasReunidasLogo,
          logoAlt: "Técnicas Reunidas logo",
          summary:
            "Corporate Applications Department (AI Team), focused on optimizing industrial processes through Artificial Intelligence and .NET architectures.",
          highlights: [
            {
              strong: "Software Development:",
              text: "Design and development of applications within the .NET ecosystem.",
            },
            {
              strong: "AI & Agent Development:",
              text: "Design, development, and deployment of custom AI agents using the Google ADK framework.",
            },
            {
              strong: "Digital Transformation:",
              text: "Leading the integration and adoption of AI-based procedures within engineering and production workflows.",
            },
            {
              strong: "Machine Learning:",
              text: "Development, deployment, and maintenance of ML models to automate and optimize internal processes.",
            },
            {
              strong: "Innovation & Architecture:",
              text: "Architecting scalable AI solutions to improve operational efficiency across energy and engineering operations.",
            },
          ],
        },
      ],
    },
    education: {
      eyebrow: "Academic background",
      title: "Academic Background",
      items: [
        {
          date: "2025 – 2026",
          title: "M.Sc. in Applied Artificial Intelligence",
          org: "Universidad Carlos III de Madrid (UC3M)",
          logo: uc3mLogo,
          logoAlt: "Universidad Carlos III de Madrid (UC3M) logo",
          highlights: [
            {
              strong: "M.Sc. Thesis (9.6/10 — Outstanding):",
              text: "Autonomous drone routing for search and rescue over vectorized maps using bio-inspired metaheuristics.",
            },
            {
              strong: "Machine Learning Competition Champion",
              text: "of the Master's program.",
            },
          ],
        },
        {
          date: "2021 – 2025",
          title: "B.Sc. in Computer Science (Computing Specialization)",
          org: "CUNEF University (School of Engineering)",
          logo: cunefLogo,
          logoAlt: "CUNEF University logo",
          highlights: [
            {
              strong: "Honors Distinction (Matrícula de Honor)",
              text: "in Artificial Intelligence, Machine Learning, and B.Sc. Thesis (9.6/10).",
            },
          ],
        },
      ],
    },
    projects: {
      eyebrow: "Technical portfolio",
      title: "Featured Projects",
      filterAll: "All",
      filterAi: "AI & NLP",
      filterIot: "IoT & Systems",
      featured: "Featured",
      viewCode: "View on GitHub",
    },
    credentials: {
      eyebrow: "Credentials",
      title: "Languages & Certifications",
      languagesTitle: "Languages",
      certificationsTitle: "Certifications",
      languages: [
        { flag: "es", name: "Spanish", level: "Native" },
        { flag: "gb", name: "English", level: "C1 — Cambridge Advanced" },
        { flag: "fr", name: "French", level: "Basic" },
      ],
      certifications: [
        {
          title: "AWS Academy Graduate – Cloud Foundations",
          subtitle: "AWS Cloud Practitioner",
          issuer: "Amazon Web Services",
          logo: awsLogo,
          logoAlt: "Amazon Web Services (AWS) logo",
          url: "https://www.credly.com/badges/57da8153-bfba-4f82-b8be-6b7fdcda570f/public_url",
          cta: "View credential",
        },
      ],
    },
    skills: {
      eyebrow: "Tech stack",
      title: "Technical Skills",
      categories: [
        { key: "languages", title: "Languages" },
        { key: "ai", title: "AI & Data" },
        { key: "web", title: "Web, Cloud & Tools" },
        { key: "db", title: "Databases" },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Contact",
      desc: "Interested in discussing a project, collaborating, or talking about an opportunity? Reach out directly or send a message using the form.",
      copy: "Copy email",
      copied: "Copied!",
      cv: "CV (PDF)",
      formNameLabel: "Full name",
      formNamePlaceholder: "Your name",
      formEmailLabel: "Email",
      formEmailPlaceholder: "you@example.com",
      formMessageLabel: "Message",
      formMessagePlaceholder: "Write your message here...",
      submit: "Send message",
      sending: "Sending...",
      successMsg: "Message sent successfully. Thank you for reaching out!",
      errorMsg:
        "Could not send message. Please try again or email me directly.",
    },
    footer: {
      location: "Madrid, Spain",
      lastUpdated: "Last updated:",
      backTop: "Back to top ↑",
    },
  },
};

export const projects = [
  {
    id: "uav-sar",
    category: "ai",
    featured: true,
    url: "https://github.com/jcestefania/uav-search-and-rescue",
    image: (process.env.PUBLIC_URL || "") + "/projects_images/uav-sar.jpg",
    tags: ["Python", "Bio-Inspired AI", "Robotics / UAV", "GIS / OSM"],
    date: { es: "TFM · 9,6/10", en: "M.Sc. Thesis · 9.6/10" },
    title: {
      es: "UAV Search & Rescue — Enrutamiento Inteligente",
      en: "UAV Search & Rescue — Intelligent Drone Routing",
    },
    description: {
      es: "Planificación autónoma de rutas para drones en búsqueda y rescate sobre mapas vectorizados de OpenStreetMap (Trabajo de Fin de Máster, UC3M).",
      en: "Autonomous drone path planning for search and rescue missions over vectorized OpenStreetMap environments (Master's Thesis, UC3M).",
    },
    highlights: {
      es: [
        "Combina modelos probabilísticos de dispersión (Koester) con metaheurísticas bioinspiradas (ABC, BHA, ACO).",
        "Alcanza hasta 7× mayor tasa de éxito de detección respecto a estrategias base (Sobresaliente 9,6/10).",
      ],
      en: [
        "Combines Koester probabilistic dispersion models with bio-inspired metaheuristics (ABC, BHA, ACO).",
        "Achieves up to 7× higher detection success rate over baseline strategies (9.6/10 — Outstanding).",
      ],
    },
  },
  {
    id: "nlp-chatbot",
    category: "ai",
    featured: true,
    url: "https://github.com/jcestefania/NLP_ChatBot",
    image: (process.env.PUBLIC_URL || "") + "/projects_images/chatbot.jpg",
    tags: ["Python", "RAG", "Llama 3.2", "Ollama", "ChromaDB", "Docker"],
    date: { es: "2026", en: "2026" },
    title: {
      es: "Chatbot RAG de Recetas — IA Generativa",
      en: "RAG Recipe Chatbot — Generative AI",
    },
    description: {
      es: "Asistente culinario inteligente basado en Retrieval-Augmented Generation (RAG) para respuestas precisas sobre documentos PDF.",
      en: "Intelligent culinary assistant built with Retrieval-Augmented Generation (RAG) for accurate answers grounded in PDF sources.",
    },
    highlights: {
      es: [
        "Arquitectura RAG local con Llama 3.2 y Ollama conectada a base vectorial ChromaDB desplegada en Docker.",
        "Evaluación cuantitativa mediante BERTScore, FactScore, MRR y Recall@K.",
      ],
      en: [
        "Local RAG pipeline powered by Llama 3.2 & Ollama backed by a Dockerized ChromaDB vector store.",
        "Quantitatively evaluated using BERTScore, FactScore, MRR, and Recall@K metrics.",
      ],
    },
  },
  {
    id: "pressure-sensor-seat",
    category: "iot",
    featured: true,
    url: "https://github.com/jcestefania/pressure-sensor-seat",
    image: (process.env.PUBLIC_URL || "") + "/projects_images/tfg.jpg",
    tags: ["C/C++", "ESP32", "IoT", "Arduino", "Google Cloud API"],
    date: { es: "TFG · 9,6/10 MH", en: "B.Sc. Thesis · 9.6/10 Honors" },
    title: {
      es: "Pressure Sensor Seat — Monitorización IoT",
      en: "Pressure Sensor Seat — Smart IoT Monitor",
    },
    description: {
      es: "Sistema hardware-software de monitorización inteligente en tiempo real para análisis postural y gestión de ocupación (Trabajo de Fin de Grado).",
      en: "Real-time hardware and software IoT monitoring system for posture analysis and occupancy management (Bachelor's Thesis).",
    },
    highlights: {
      es: [
        "Captura de presión mediante sensores piezorresistivos en ESP32 e integración con Google Cloud API.",
        "Calificación de 9,6/10 con Matrícula de Honor en CUNEF Universidad.",
      ],
      en: [
        "Real-time pressure sensing with piezoresistive arrays on ESP32 integrated with Google Cloud API.",
        "Awarded 9.6/10 with Honors distinction (Matrícula de Honor) at CUNEF University.",
      ],
    },
  },
];

export const skillGroups = {
  languages: [
    { name: "Python", devicon: "devicon-python-plain colored" },
    { name: "C", devicon: "devicon-c-plain colored" },
    { name: "C++", devicon: "devicon-cplusplus-plain colored" },
    { name: "PHP", devicon: "devicon-php-plain colored" },
    { name: "SQL", devicon: "devicon-azuresqldatabase-plain colored" },
    { name: "Java", devicon: "devicon-java-plain colored" },
    { name: "JavaScript (ES6+)", devicon: "devicon-javascript-plain colored" },
    { name: "HTML5", devicon: "devicon-html5-plain colored" },
    { name: "CSS3", devicon: "devicon-css3-plain colored" },
  ],
  ai: [
    { name: "TensorFlow", devicon: "devicon-tensorflow-original colored" },
    { name: "PyTorch", devicon: "devicon-pytorch-original colored" },
    { name: "LangChain", svg: "link" },
    { name: "Google ADK", svg: "bot" },
    { name: "Scikit-Learn", devicon: "devicon-scikitlearn-plain colored" },
    { name: "Pandas", devicon: "devicon-pandas-plain colored" },
    { name: "NumPy", devicon: "devicon-numpy-plain colored" },
    { name: "NLTK", svg: "chat" },
    { name: "CNNs", svg: "neural" },
  ],
  web: [
    { name: ".NET", devicon: "devicon-dotnetcore-plain colored" },
    { name: "React", devicon: "devicon-react-original colored" },
    { name: "Node.js", devicon: "devicon-nodejs-plain colored" },
    { name: "Express", devicon: "devicon-express-original" },
    { name: "Docker", devicon: "devicon-docker-plain colored" },
    { name: "Git", devicon: "devicon-git-plain colored" },
    { name: "AWS Cloud", svg: "cloud" },
    { name: "Postman", devicon: "devicon-postman-plain colored" },
    { name: "Swagger / OpenAPI", devicon: "devicon-swagger-plain colored" },
  ],
  db: [
    { name: "MySQL", devicon: "devicon-mysql-original colored" },
    { name: "Oracle", devicon: "devicon-oracle-original colored" },
    { name: "SQL Server", devicon: "devicon-microsoftsqlserver-plain colored" },
    { name: "MongoDB", devicon: "devicon-mongodb-plain colored" },
    { name: "Cassandra", devicon: "devicon-cassandra-plain colored" },
    { name: "Neo4j", devicon: "devicon-neo4j-plain colored" },
  ],
};
