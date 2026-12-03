import { Course, Language, QuizQuestion, Topic } from './types';

export const TOPICS: Topic[] = [
  'Archaeology and anthropology',
  'The built environment',
  'Business and entrepreneurship',
  'Creative writing, literature and arts',
  'Economics, politics and society',
  'History and heritage',
  'Languages and communication',
  'Mind, health and human behaviour',
  'Natural sciences, environment and sustainability',
  'Philosophy, ethics and belief',
  'Research and study skills',
  'Technology, data and AI'
];

export const TOPIC_LABELS: Record<Topic, Record<Language, string>> = {
  'Archaeology and anthropology': {
    en: 'Archaeology and anthropology',
    es: 'Arqueología y antropología',
    fr: 'Archéologie et anthropologie',
    zh: '考古学与人类学'
  },
  'The built environment': {
    en: 'The built environment',
    es: 'El entorno construido',
    fr: 'L’environnement bâti',
    zh: '建筑与人居环境'
  },
  'Business and entrepreneurship': {
    en: 'Business and entrepreneurship',
    es: 'Negocios y emprendimiento',
    fr: 'Affaires et entrepreneuriat',
    zh: '商业与创业'
  },
  'Creative writing, literature and arts': {
    en: 'Creative writing, literature and arts',
    es: 'Escritura creativa, literatura y artes',
    fr: 'Écriture créative, littérature et arts',
    zh: '创意写作、文学与艺术'
  },
  'Economics, politics and society': {
    en: 'Economics, politics and society',
    es: 'Economía, política y sociedad',
    fr: 'Économie, politique et société',
    zh: '经济、政治与社会'
  },
  'History and heritage': {
    en: 'History and heritage',
    es: 'Historia y patrimonio',
    fr: 'Histoire et patrimoine',
    zh: '历史与文化遗产'
  },
  'Languages and communication': {
    en: 'Languages and communication',
    es: 'Idiomas y comunicación',
    fr: 'Langues et communication',
    zh: '语言与沟通'
  },
  'Mind, health and human behaviour': {
    en: 'Mind, health and human behaviour',
    es: 'Mente, salud y comportamiento humano',
    fr: 'Esprit, santé et comportement humain',
    zh: '心理、健康与人类行为'
  },
  'Natural sciences, environment and sustainability': {
    en: 'Natural sciences, environment and sustainability',
    es: 'Ciencias naturales, medio ambiente y sostenibilidad',
    fr: 'Sciences naturelles, environnement et durabilité',
    zh: '自然科学、环境与可持续发展'
  },
  'Philosophy, ethics and belief': {
    en: 'Philosophy, ethics and belief',
    es: 'Filosofía, ética y creencias',
    fr: 'Philosophie, éthique et croyances',
    zh: '哲学、伦理与信仰'
  },
  'Research and study skills': {
    en: 'Research and study skills',
    es: 'Habilidades de investigación y estudio',
    fr: 'Compétences de recherche et d’étude',
    zh: '研究与学习技能'
  },
  'Technology, data and AI': {
    en: 'Technology, data and AI',
    es: 'Tecnología, datos e IA',
    fr: 'Technologie, données et IA',
    zh: '技术、数据与人工智能'
  }
};

export const TIMING_LABELS: Record<string, Record<Language, string>> = {
  Daytime: {
    en: 'Daytime',
    es: 'Horario de día',
    fr: 'En journée',
    zh: '白天'
  },
  'Late Afternoon': {
    en: 'Late afternoon',
    es: 'Última hora de la tarde',
    fr: 'Fin d’après-midi',
    zh: '傍晚'
  },
  Evening: {
    en: 'Evening',
    es: 'Noche',
    fr: 'En soirée',
    zh: '晚间'
  },
  Weekend: {
    en: 'Weekend',
    es: 'Fin de semana',
    fr: 'Week-end',
    zh: '周末'
  }
};

export const FORMAT_LABELS: Record<string, Record<Language, string>> = {
  'In person': {
    en: 'In person',
    es: 'Presencial',
    fr: 'En présentiel',
    zh: '线下授课'
  },
  Online: {
    en: 'Online',
    es: 'En línea',
    fr: 'En ligne',
    zh: '在线课程'
  },
  Hybrid: {
    en: 'Hybrid (in person and online)',
    es: 'Híbrido (presencial y en línea)',
    fr: 'Hybride (présentiel et en ligne)',
    zh: '混合授课（线上与线下）'
  }
};

export const DURATION_LABELS: Record<string, Record<Language, string>> = {
  Short: {
    en: 'Short course',
    es: 'Curso corto',
    fr: 'Cours court',
    zh: '短期课程'
  },
  Long: {
    en: 'Long-term study',
    es: 'Estudio a largo plazo',
    fr: 'Études de longue durée',
    zh: '长期课程'
  }
};

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Introduction to Archaeology',
    description: 'Discover how archaeologists uncover the past through digs, everyday objects, and historical sites.',
    image: 'https://picsum.photos/seed/archaeology/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '10 weeks',
    timing: 'Evening',
    format: 'In person',
    accredited: true,
    topics: ['Archaeology and anthropology', 'History and heritage'],
    translations: {
      en: {
        title: 'Introduction to Archaeology',
        description: 'Discover how archaeologists uncover the past through digs, everyday objects, and historical sites.',
        durationText: '10 weeks'
      },
      es: {
        title: 'Introducción a la Arqueología',
        description: 'Descubre cómo los arqueólogos revelan el pasado mediante excavaciones, objetos cotidianos y sitios históricos.',
        durationText: '10 semanas'
      },
      fr: {
        title: 'Introduction à l’Archéologie',
        description: 'Découvrez comment les archéologues révèlent le passé grâce aux fouilles, aux objets du quotidien et aux sites historiques.',
        durationText: '10 semaines'
      },
      zh: {
        title: '考古学入门',
        description: '探索考古学家如何通过田野发掘、日常器物与历史遗址揭开人类过往。',
        durationText: '10 周'
      }
    }
  },
  {
    id: '2',
    title: 'Sustainable Architecture',
    description: 'Learn how buildings and cities can be designed to use less energy and protect the environment.',
    image: 'https://picsum.photos/seed/architecture/600/400',
    availability: 'Open',
    duration: 'Long',
    durationText: '1 year',
    timing: 'Daytime',
    format: 'Hybrid',
    accredited: true,
    topics: ['The built environment', 'Natural sciences, environment and sustainability'],
    translations: {
      en: {
        title: 'Sustainable Architecture',
        description: 'Learn how buildings and cities can be designed to use less energy and protect the environment.',
        durationText: '1 year'
      },
      es: {
        title: 'Arquitectura Sostenible',
        description: 'Aprende cómo diseñar edificios y ciudades que consuman menos energía y protejan el medio ambiente.',
        durationText: '1 año'
      },
      fr: {
        title: 'Architecture Durable',
        description: 'Apprenez comment concevoir des bâtiments et des villes qui consomment moins d’énergie et protègent l’environnement.',
        durationText: '1 an'
      },
      zh: {
        title: '可持续建筑设计',
        description: '学习如何设计低能耗且有利于环境保护的现代建筑与城市空间。',
        durationText: '1 年'
      }
    }
  },
  {
    id: '3',
    title: 'Entrepreneurship for Creatives',
    description: 'Turn your creative ideas into a steady business with clear, practical tools for planning and marketing.',
    image: 'https://picsum.photos/seed/business/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '5 weeks',
    timing: 'Weekend',
    format: 'Online',
    accredited: false,
    topics: ['Business and entrepreneurship', 'Creative writing, literature and arts'],
    translations: {
      en: {
        title: 'Entrepreneurship for Creatives',
        description: 'Turn your creative ideas into a steady business with clear, practical tools for planning and marketing.',
        durationText: '5 weeks'
      },
      es: {
        title: 'Emprendimiento para Creativos',
        description: 'Convierte tus ideas creativas en un negocio estable con herramientas claras y prácticas de planificación y marketing.',
        durationText: '5 semanas'
      },
      fr: {
        title: 'Entrepreneuriat pour les Créatifs',
        description: 'Transformez vos idées créatives en une activité durable grâce à des outils simples et pratiques de gestion et de marketing.',
        durationText: '5 semaines'
      },
      zh: {
        title: '创意人士创业指南',
        description: '借助清晰实用的规划与市场推广工具，将你的创意转化为稳定的事业。',
        durationText: '5 周'
      }
    }
  },
  {
    id: '4',
    title: 'Creative Writing Workshop',
    description: 'Build confidence in your writing, try new story ideas, and share feedback in a friendly workshop.',
    image: 'https://picsum.photos/seed/writing/600/400',
    availability: 'Closed',
    duration: 'Short',
    durationText: '8 weeks',
    timing: 'Late Afternoon',
    format: 'In person',
    accredited: false,
    topics: ['Creative writing, literature and arts'],
    translations: {
      en: {
        title: 'Creative Writing Workshop',
        description: 'Build confidence in your writing, try new story ideas, and share feedback in a friendly workshop.',
        durationText: '8 weeks'
      },
      es: {
        title: 'Taller de Escritura Creativa',
        description: 'Gana confianza al escribir, prueba nuevas ideas de historias y comparte comentarios en un taller cercano.',
        durationText: '8 semanas'
      },
      fr: {
        title: 'Atelier d’Écriture Créative',
        description: 'Gagnez en confiance à l’écrit, testez de nouvelles idées d’histoires et échangez vos avis dans un atelier convivial.',
        durationText: '8 semaines'
      },
      zh: {
        title: '创意写作工作坊',
        description: '在友好的讨论氛围中提升写作自信，尝试新的故事构思并互相交流反馈。',
        durationText: '8 周'
      }
    }
  },
  {
    id: '5',
    title: 'Global Politics and Society',
    description: 'Explore how governments, economies, and everyday communities shape our world today.',
    image: 'https://picsum.photos/seed/politics/600/400',
    availability: 'Open',
    duration: 'Long',
    durationText: '2 years',
    timing: 'Daytime',
    format: 'Hybrid',
    accredited: true,
    topics: ['Economics, politics and society'],
    translations: {
      en: {
        title: 'Global Politics and Society',
        description: 'Explore how governments, economies, and everyday communities shape our world today.',
        durationText: '2 years'
      },
      es: {
        title: 'Política Global y Sociedad',
        description: 'Explora cómo los gobiernos, las economías y las comunidades dan forma al mundo actual.',
        durationText: '2 años'
      },
      fr: {
        title: 'Politique Mondiale et Société',
        description: 'Découvrez comment les gouvernements, les économies et les sociétés façonnent le monde d’aujourd’hui.',
        durationText: '2 ans'
      },
      zh: {
        title: '全球政治与社会',
        description: '探讨各国政府、经济体系与社会群体如何共同塑造当今世界。',
        durationText: '2 年'
      }
    }
  },
  {
    id: '6',
    title: 'Modern History of Europe',
    description: 'Take a clear look at the major people and events that shaped modern Europe.',
    image: 'https://picsum.photos/seed/history/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '10 weeks',
    timing: 'Evening',
    format: 'Online',
    accredited: true,
    topics: ['History and heritage'],
    translations: {
      en: {
        title: 'Modern History of Europe',
        description: 'Take a clear look at the major people and events that shaped modern Europe.',
        durationText: '10 weeks'
      },
      es: {
        title: 'Historia Moderna de Europa',
        description: 'Un recorrido claro por las personas y los acontecimientos clave que dieron forma a la Europa actual.',
        durationText: '10 semanas'
      },
      fr: {
        title: 'Histoire Moderne de l’Europe',
        description: 'Un regard clair sur les grands acteurs et événements qui ont façonné l’Europe moderne.',
        durationText: '10 semaines'
      },
      zh: {
        title: '欧洲现代史',
        description: '清晰梳理塑造现代欧洲的关键人物与重大历史事件。',
        durationText: '10 周'
      }
    }
  },
  {
    id: '7',
    title: 'Clear and Confident Communication',
    description: 'Improve how you speak, listen, and write at work so people understand your ideas easily.',
    image: 'https://picsum.photos/seed/communication/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '3 days',
    timing: 'Daytime',
    format: 'Online',
    accredited: false,
    topics: ['Languages and communication', 'Business and entrepreneurship'],
    translations: {
      en: {
        title: 'Clear and Confident Communication',
        description: 'Improve how you speak, listen, and write at work so people understand your ideas easily.',
        durationText: '3 days'
      },
      es: {
        title: 'Comunicación Clara y Segura',
        description: 'Mejora tu forma de hablar, escuchar y escribir en el trabajo para que tus ideas se entiendan con facilidad.',
        durationText: '3 días'
      },
      fr: {
        title: 'Communication Claire et Confiante',
        description: 'Améliorez votre façon de parler, d’écouter et d’écrire au travail afin que vos idées soient comprises facilement.',
        durationText: '3 jours'
      },
      zh: {
        title: '清晰自信的沟通技巧',
        description: '提升职场表达、倾听与写作能力，让他人轻松理解你的想法。',
        durationText: '3 天'
      }
    }
  },
  {
    id: '8',
    title: 'Psychology of Everyday Behaviour',
    description: 'Learn how our thoughts, habits, and surroundings influence the choices we make every day.',
    image: 'https://picsum.photos/seed/psychology/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '10 weeks',
    timing: 'Evening',
    format: 'In person',
    accredited: true,
    topics: ['Mind, health and human behaviour'],
    translations: {
      en: {
        title: 'Psychology of Everyday Behaviour',
        description: 'Learn how our thoughts, habits, and surroundings influence the choices we make every day.',
        durationText: '10 weeks'
      },
      es: {
        title: 'Psicología del Comportamiento Cotidiano',
        description: 'Aprende cómo nuestros pensamientos, hábitos y entorno influyen en las decisiones que tomamos cada día.',
        durationText: '10 semanas'
      },
      fr: {
        title: 'Psychologie du Comportement Quotidien',
        description: 'Découvrez comment nos pensées, nos habitudes et notre environnement influencent nos choix de tous les jours.',
        durationText: '10 semaines'
      },
      zh: {
        title: '日常行为心理学',
        description: '了解思维、习惯和周围环境如何影响我们每天的决定与行为。',
        durationText: '10 周'
      }
    }
  },
  {
    id: '9',
    title: 'Climate and Everyday Sustainability',
    description: 'Explore practical ways communities and organisations can care for the planet and cut waste.',
    image: 'https://picsum.photos/seed/environment/600/400',
    availability: 'Open',
    duration: 'Long',
    durationText: '1 year',
    timing: 'Weekend',
    format: 'Hybrid',
    accredited: true,
    topics: ['Natural sciences, environment and sustainability'],
    translations: {
      en: {
        title: 'Climate and Everyday Sustainability',
        description: 'Explore practical ways communities and organisations can care for the planet and cut waste.',
        durationText: '1 year'
      },
      es: {
        title: 'Clima y Sostenibilidad Práctica',
        description: 'Explora formas prácticas en que las comunidades y organizaciones pueden cuidar el planeta y reducir residuos.',
        durationText: '1 año'
      },
      fr: {
        title: 'Climat et Durabilité au Quotidien',
        description: 'Découvrez des moyens concrets permettant aux communautés et aux organisations de protéger la planète et réduire les déchets.',
        durationText: '1 an'
      },
      zh: {
        title: '气候变化与日常可持续发展',
        description: '探索社区与机构如何采取切实可行的行动保护地球并减少浪费。',
        durationText: '1 年'
      }
    }
  },
  {
    id: '10',
    title: 'Ethics in the Digital World',
    description: 'Discuss the everyday questions of fairness, privacy, and trust raised by AI and social media.',
    image: 'https://picsum.photos/seed/ethics/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '6 weeks',
    timing: 'Late Afternoon',
    format: 'Online',
    accredited: false,
    topics: ['Philosophy, ethics and belief', 'Technology, data and AI'],
    translations: {
      en: {
        title: 'Ethics in the Digital World',
        description: 'Discuss the everyday questions of fairness, privacy, and trust raised by AI and social media.',
        durationText: '6 weeks'
      },
      es: {
        title: 'Ética en el Mundo Digital',
        description: 'Debate sobre las cuestiones cotidianas de justicia, privacidad y confianza que plantean la IA y las redes sociales.',
        durationText: '6 semanas'
      },
      fr: {
        title: 'L’Éthique dans le Monde Numérique',
        description: 'Discutez des questions concrètes d’équité, de vie privée et de confiance soulevées par l’IA et les réseaux sociaux.',
        durationText: '6 semaines'
      },
      zh: {
        title: '数字时代的伦理思考',
        description: '探讨人工智能与社交媒体在公平性、隐私保护与社会信任方面带来的现实问题。',
        durationText: '6 周'
      }
    }
  },
  {
    id: '11',
    title: 'Practical Research Skills',
    description: 'Learn clear steps to plan a study, gather trustworthy facts, and present your findings well.',
    image: 'https://picsum.photos/seed/research/600/400',
    availability: 'Closed',
    duration: 'Long',
    durationText: '1 year',
    timing: 'Daytime',
    format: 'In person',
    accredited: true,
    topics: ['Research and study skills'],
    translations: {
      en: {
        title: 'Practical Research Skills',
        description: 'Learn clear steps to plan a study, gather trustworthy facts, and present your findings well.',
        durationText: '1 year'
      },
      es: {
        title: 'Habilidades Prácticas de Investigación',
        description: 'Aprende pasos claros para planificar un estudio, reunir datos fiables y presentar tus resultados con claridad.',
        durationText: '1 año'
      },
      fr: {
        title: 'Compétences Pratiques de Recherche',
        description: 'Apprenez des étapes simples pour planifier une étude, recueillir des faits fiables et bien présenter vos résultats.',
        durationText: '1 an'
      },
      zh: {
        title: '实用研究方法与技能',
        description: '学习如何系统规划研究、收集可靠信息并清晰呈现研究成果。',
        durationText: '1 年'
      }
    }
  },
  {
    id: '12',
    title: 'Getting Started with AI',
    description: 'Understand how artificial intelligence works in plain language, and see how it is used today.',
    image: 'https://picsum.photos/seed/ai/600/400',
    availability: 'Open',
    duration: 'Short',
    durationText: '10 weeks',
    timing: 'Evening',
    format: 'Online',
    accredited: true,
    topics: ['Technology, data and AI'],
    translations: {
      en: {
        title: 'Getting Started with AI',
        description: 'Understand how artificial intelligence works in plain language, and see how it is used today.',
        durationText: '10 weeks'
      },
      es: {
        title: 'Primeros Pasos en Inteligencia Artificial',
        description: 'Comprende en un lenguaje sencillo cómo funciona la inteligencia artificial y cómo se utiliza hoy en día.',
        durationText: '10 semanas'
      },
      fr: {
        title: 'Premiers Pas avec l’IA',
        description: 'Comprenez simplement le fonctionnement de l’intelligence artificielle et ses usages actuels.',
        durationText: '10 semaines'
      },
      zh: {
        title: '人工智能基础入门',
        description: '用通俗易懂的方式了解人工智能的工作原理及在现代生活中的实际应用。',
        durationText: '10 周'
      }
    }
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: {
      en: 'What is your main reason for taking a course?',
      es: '¿Cuál es tu motivo principal para hacer un curso?',
      fr: 'Quelle est votre principale raison de suivre un cours ?',
      zh: '您参加课程的主要目的是什么？'
    },
    options: [
      {
        id: 'A',
        text: {
          en: 'Personal interest or a hobby',
          es: 'Interés personal o pasatiempo',
          fr: 'Intérêt personnel ou loisir',
          zh: '个人兴趣或爱好'
        }
      },
      {
        id: 'B',
        text: {
          en: 'Build skills for my current job',
          es: 'Mejorar habilidades para mi trabajo actual',
          fr: 'Développer des compétences pour mon travail actuel',
          zh: '提升当前工作所需的技能'
        }
      },
      {
        id: 'C',
        text: {
          en: 'Prepare for a new career',
          es: 'Prepararme para cambiar de carrera',
          fr: 'Me préparer à une nouvelle carrière',
          zh: '为转行或开启新职业做准备'
        }
      },
      {
        id: 'D',
        text: {
          en: 'Work towards a university degree',
          es: 'Avanzar hacia un título universitario',
          fr: 'Préparer un diplôme universitaire',
          zh: '为攻读大学学位打基础'
        }
      },
      {
        id: 'E',
        text: {
          en: 'Earn a recognised qualification',
          es: 'Obtener una titulación oficial',
          fr: 'Obtenir une qualification reconnue',
          zh: '获得正式认可的学历或证书'
        }
      }
    ]
  },
  {
    id: 2,
    text: {
      en: 'How long would you like your course to be?',
      es: '¿Cuánto tiempo te gustaría que durara tu curso?',
      fr: 'Quelle durée de cours préférez-vous ?',
      zh: '您希望课程持续多长时间？'
    },
    options: [
      {
        id: 'A',
        text: {
          en: 'Short events (1 day or a weekend)',
          es: 'Eventos cortos (1 día o un fin de semana)',
          fr: 'Événements courts (1 journée ou un week-end)',
          zh: '短期活动（1天或周末）'
        }
      },
      {
        id: 'B',
        text: {
          en: 'Weekly classes (1 to 2 terms)',
          es: 'Clases semanales (1 a 2 trimestres)',
          fr: 'Cours hebdomadaires (1 à 2 trimestres)',
          zh: '每周课程（1至2个学期）'
        }
      },
      {
        id: 'C',
        text: {
          en: 'Short intensive course (1 to 2 weeks)',
          es: 'Curso intensivo corto (1 a 2 semanas)',
          fr: 'Cours intensif court (1 à 2 semaines)',
          zh: '短期强化课程（1至2周）'
        }
      },
      {
        id: 'D',
        text: {
          en: 'Long-term study (1 to 2 years or more)',
          es: 'Estudio a largo plazo (1 a 2 años o más)',
          fr: 'Études de longue durée (1 à 2 ans ou plus)',
          zh: '长期学习（1至2年或更久）'
        }
      },
      {
        id: 'E',
        text: {
          en: 'Flexible (study at your own pace)',
          es: 'Flexible (estudia a tu propio ritmo)',
          fr: 'Flexible (étudiez à votre rythme)',
          zh: '灵活安排（按自己的节奏学习）'
        }
      }
    ]
  },
  {
    id: 3,
    text: {
      en: 'When are you usually free to study?',
      es: '¿Cuándo sueles tener tiempo libre para estudiar?',
      fr: 'Quand êtes-vous généralement libre pour étudier ?',
      zh: '您通常什么时间有空学习？'
    },
    options: [
      {
        id: 'A',
        text: {
          en: 'Weekday mornings',
          es: 'Mañanas entre semana',
          fr: 'Matins en semaine',
          zh: '工作日上午'
        }
      },
      {
        id: 'B',
        text: {
          en: 'Weekday afternoons',
          es: 'Tardes entre semana',
          fr: 'Après-midis en semaine',
          zh: '工作日下午'
        }
      },
      {
        id: 'C',
        text: {
          en: 'Weekday evenings',
          es: 'Noches entre semana',
          fr: 'Soirs en semaine',
          zh: '工作日晚上'
        }
      },
      {
        id: 'D',
        text: {
          en: 'Weekends',
          es: 'Fines de semana',
          fr: 'Week-ends',
          zh: '周末'
        }
      },
      {
        id: 'E',
        text: {
          en: 'Anytime (learn at your own pace)',
          es: 'En cualquier momento (a tu ritmo)',
          fr: 'À tout moment (à votre rythme)',
          zh: '任何时间（随时随地自主学习）'
        }
      }
    ]
  },
  {
    id: 4,
    text: {
      en: 'How would you like to study?',
      es: '¿Cómo te gustaría estudiar?',
      fr: 'Comment souhaitez-vous étudier ?',
      zh: '您更喜欢哪种学习方式？'
    },
    options: [
      {
        id: 'A',
        text: {
          en: 'In person (in Oxford)',
          es: 'Presencial (en Oxford)',
          fr: 'En présentiel (à Oxford)',
          zh: '线下学习（在牛津）'
        }
      },
      {
        id: 'B',
        text: {
          en: 'Online with live classes',
          es: 'En línea con clases en directo',
          fr: 'En ligne avec des cours en direct',
          zh: '在线直播课程'
        }
      },
      {
        id: 'C',
        text: {
          en: 'Online at your own pace',
          es: 'En línea a tu propio ritmo',
          fr: 'En ligne à votre propre rythme',
          zh: '在线自主安排进度'
        }
      },
      {
        id: 'D',
        text: {
          en: 'A mix of online and in-person',
          es: 'Una mezcla de presencial y en línea',
          fr: 'Un mélange de présentiel et en ligne',
          zh: '线上与线下结合'
        }
      }
    ]
  },
  {
    id: 5,
    text: {
      en: 'Which subjects interest you?',
      es: '¿Qué temas te interesan?',
      fr: 'Quels sujets vous intéressent ?',
      zh: '您对哪些学科感兴趣？'
    },
    options: TOPICS.map((topic, index) => ({
      id: String.fromCharCode(65 + index),
      text: TOPIC_LABELS[topic]
    }))
  }
];
