/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  ChevronRight,
  Clock,
  Calendar,
  MapPin,
  Award,
  X,
  GraduationCap,
  Building2,
  Briefcase,
  PenTool,
  TrendingUp,
  Library,
  Languages,
  Brain,
  Leaf,
  Lightbulb,
  Cpu,
  History as HistoryIcon,
  Loader2,
  Heart,
  Image as ImageIcon,
  Check
} from 'lucide-react';
import { Course, Topic, QuizAnswer, Language } from './types';
import {
  COURSES,
  QUIZ_QUESTIONS,
  TOPICS,
  TOPIC_LABELS,
  TIMING_LABELS,
  FORMAT_LABELS,
  DURATION_LABELS
} from './constants';

const TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    brandTitle: 'University of Oxford Lifelong Learning',
    brandSub: 'Courses open to everyone',
    navBrowse: 'Browse courses and events',
    title: 'Oxford Lifelong Learning',
    subtitle: 'Find your next academic adventure',
    heroBody:
      'Learn something new with the University of Oxford. Whether you want to build skills for work, earn a qualification, or explore a subject you love, we have a course for you.',
    startQuiz: 'Take the course finder quiz',
    browseAll: 'Browse all courses',
    promoTitle: 'Flexible courses open to everyone',
    promoBody:
      'You do not need previous qualifications to join most of our short courses. Study online from anywhere in the world or join classes in person in Oxford.',
    featuredTitle: 'Popular ways to learn',
    featuredResidential: 'Residential courses',
    featuredNature: 'Nature and environment',
    featuredBusiness: 'Business skills',
    featuredOver65: 'Courses for over-65s',
    quizTitle: 'Course finder quiz',
    stepLabel: 'Step',
    ofLabel: 'of',
    next: 'Next',
    back: 'Back',
    seeResults: 'See my course matches',
    resultsTitle: 'Courses picked for you',
    resultsSubtitle:
      'Here are the courses that best match your subjects, schedule, and study goals.',
    recommendedHeading: 'Recommended for you',
    viewAll: 'View all courses',
    noResults: 'No courses match those filters. Try changing your choices or viewing all courses.',
    resetQuiz: 'Retake the quiz',
    availability: 'Availability',
    duration: 'Length',
    timing: 'Time of day',
    format: 'How you study',
    topicsLabel: 'Subjects',
    accredited: 'Accredited',
    notAccredited: 'Non-accredited',
    open: 'Open for booking',
    closed: 'Booking closed',
    viewDetails: 'View details',
    close: 'Close',
    saveCourse: 'Save course',
    savedCourse: 'Saved',
    language: 'Language',
    calculating: 'Finding courses for you...',
    calculatingSub:
      'We are checking your answers against our courses to find the best matches.',
    favorites: 'Saved courses',
    favoritesSub: 'Courses you have saved to look at later.',
    allCourses: 'All courses',
    allCoursesSub: 'Search and filter our courses by subject, time of day, length, or credit.',
    noFavorites:
      'You have not saved any courses yet. Click the heart icon on any course to save it here.',
    loadMore: 'Show more courses',
    filters: 'Filter courses',
    filterSubject: 'Subject',
    allSubjects: 'All subjects',
    allTimings: 'Any time of day',
    allDurations: 'Any length',
    accreditation: 'Credit & qualifications',
    allAccreditation: 'All courses',
    accreditedOnly: 'Counts towards a qualification',
    nonAccreditedOnly: 'For interest only (no credit)',
    searchPlaceholder: 'Search by title or keyword...',
    searchBtn: 'Search',
    clearFilters: 'Clear all filters',
    showingCountPrefix: 'Showing',
    showingCountSuffix: 'courses',
    showingSingleSuffix: 'course',
    bodleyTitle: 'Sir Thomas Bodley',
    bodleyRole: 'Founder of the Bodleian Library',
    coachStep1: 'Ah, a seeker of knowledge! Pray, tell me, what is the grand purpose of your quest?',
    coachStep2: 'Time is the rarest volume in my library. How much of it may we borrow for your studies?',
    coachStep3: 'The sun and moon both witness our labours. When does your mind shine brightest?',
    coachStep4: 'In my day, we had only parchment and ink! How do you wish to receive your wisdom?',
    coachStep5: 'A vast garden of disciplines! Which of these blooms shall we pluck for your bouquet?',
    footerBlurb:
      'We offer over 1,000 courses each year, both in Oxford and online, welcoming adult learners from all backgrounds.',
    copyright: '© 2026 University of Oxford. All rights reserved.'
  },
  es: {
    brandTitle: 'Aprendizaje Permanente de Oxford',
    brandSub: 'Cursos abiertos a todo el mundo',
    navBrowse: 'Explorar cursos y eventos',
    title: 'Aprendizaje Permanente en Oxford',
    subtitle: 'Encuentra tu próxima aventura académica',
    heroBody:
      'Aprende algo nuevo con la Universidad de Oxford. Ya sea para mejorar en tu trabajo, obtener un título o explorar un tema que te apasiona, tenemos un curso para ti.',
    startQuiz: 'Hacer el cuestionario de cursos',
    browseAll: 'Ver todos los cursos',
    promoTitle: 'Cursos flexibles abiertos a todo el mundo',
    promoBody:
      'No necesitas estudios previos para unirte a la mayoría de nuestros cursos cortos. Estudia en línea desde cualquier lugar o asiste de forma presencial en Oxford.',
    featuredTitle: 'Formas populares de aprender',
    featuredResidential: 'Cursos residenciales',
    featuredNature: 'Naturaleza y medio ambiente',
    featuredBusiness: 'Habilidades empresariales',
    featuredOver65: 'Cursos para mayores de 65',
    quizTitle: 'Cuestionario para encontrar curso',
    stepLabel: 'Paso',
    ofLabel: 'de',
    next: 'Siguiente',
    back: 'Atrás',
    seeResults: 'Ver mis cursos recomendados',
    resultsTitle: 'Cursos elegidos para ti',
    resultsSubtitle:
      'Estos son los cursos que mejor se ajustan a tus intereses, horario y objetivos de estudio.',
    recommendedHeading: 'Recomendados para ti',
    viewAll: 'Ver todos los cursos',
    noResults: 'Ningún curso coincide con esos filtros. Prueba a cambiar tus opciones o ver todos los cursos.',
    resetQuiz: 'Repetir el cuestionario',
    availability: 'Disponibilidad',
    duration: 'Duración',
    timing: 'Horario',
    format: 'Modalidad',
    topicsLabel: 'Materias',
    accredited: 'Acreditado',
    notAccredited: 'Sin acreditación',
    open: 'Inscripción abierta',
    closed: 'Inscripción cerrada',
    viewDetails: 'Ver detalles',
    close: 'Cerrar',
    saveCourse: 'Guardar curso',
    savedCourse: 'Guardado',
    language: 'Idioma',
    calculating: 'Buscando cursos para ti...',
    calculatingSub:
      'Estamos comparando tus respuestas con nuestros cursos para encontrar las mejores opciones.',
    favorites: 'Cursos guardados',
    favoritesSub: 'Cursos que has guardado para consultar más tarde.',
    allCourses: 'Todos los cursos',
    allCoursesSub: 'Busca y filtra nuestros cursos por materia, horario, duración o acreditación.',
    noFavorites:
      'Aún no has guardado ningún curso. Haz clic en el icono del corazón en cualquier curso para guardarlo aquí.',
    loadMore: 'Mostrar más cursos',
    filters: 'Filtrar cursos',
    filterSubject: 'Materia',
    allSubjects: 'Todas las materias',
    allTimings: 'Cualquier horario',
    allDurations: 'Cualquier duración',
    accreditation: 'Acreditación y títulos',
    allAccreditation: 'Todos los cursos',
    accreditedOnly: 'Con crédito académico',
    nonAccreditedOnly: 'Solo por interés personal',
    searchPlaceholder: 'Buscar por título o palabra clave...',
    searchBtn: 'Buscar',
    clearFilters: 'Limpiar filtros',
    showingCountPrefix: 'Mostrando',
    showingCountSuffix: 'cursos',
    showingSingleSuffix: 'curso',
    bodleyTitle: 'Sir Thomas Bodley',
    bodleyRole: 'Fundador de la Biblioteca Bodleiana',
    coachStep1: '¡Ah, un buscador de sabiduría! Dime, pues, ¿cuál es el noble propósito de tu aventura?',
    coachStep2: 'El tiempo es el tomo más preciado de mi biblioteca. ¿Cuánto podemos tomar prestado para tus estudios?',
    coachStep3: 'El sol y la luna son testigos de nuestros afanes. ¿Cuándo brilla más tu ingenio?',
    coachStep4: '¡En mis tiempos solo teníamos pergamino y tinta! ¿Cómo deseas recibir tu saber?',
    coachStep5: '¡Un vasto jardín de disciplinas! ¿Cuál de estas flores elegiremos para tu ramillete?',
    footerBlurb:
      'Ofrecemos más de 1,000 cursos al año, tanto en Oxford como en línea, abiertos a personas adultas de todo tipo de trayectorias.',
    copyright: '© 2026 Universidad de Oxford. Todos los derechos reservados.'
  },
  fr: {
    brandTitle: 'Formation Continue d’Oxford',
    brandSub: 'Des cours ouverts à tous',
    navBrowse: 'Parcourir les cours et événements',
    title: 'Formation Continue à Oxford',
    subtitle: 'Trouvez votre prochaine aventure académique',
    heroBody:
      'Apprenez quelque chose de nouveau avec l’Université d’Oxford. Que vous souhaitiez progresser au travail, obtenir un diplôme ou explorer une passion, nous avons un cours pour vous.',
    startQuiz: 'Faire le questionnaire d’orientation',
    browseAll: 'Parcourir tous les cours',
    promoTitle: 'Des cours flexibles ouverts à tous',
    promoBody:
      'Aucun diplôme préalable n’est requis pour la plupart de nos cours courts. Étudiez en ligne depuis n’importe où ou rejoignez nos cours en présentiel à Oxford.',
    featuredTitle: 'Façons populaires d’apprendre',
    featuredResidential: 'Cours résidentiels',
    featuredNature: 'Nature et environnement',
    featuredBusiness: 'Compétences professionnelles',
    featuredOver65: 'Cours pour les plus de 65 ans',
    quizTitle: 'Questionnaire de recherche de cours',
    stepLabel: 'Étape',
    ofLabel: 'sur',
    next: 'Suivant',
    back: 'Retour',
    seeResults: 'Voir mes recommandations',
    resultsTitle: 'Des cours sélectionnés pour vous',
    resultsSubtitle:
      'Voici les cours qui correspondent le mieux à vos sujets, à votre emploi du temps et à vos objectifs.',
    recommendedHeading: 'Recommandés pour vous',
    viewAll: 'Voir tous les cours',
    noResults: 'Aucun cours ne correspond à ces filtres. Essayez de modifier vos choix ou affichez tous les cours.',
    resetQuiz: 'Refaire le questionnaire',
    availability: 'Disponibilité',
    duration: 'Durée',
    timing: 'Horaire',
    format: 'Format',
    topicsLabel: 'Disciplines',
    accredited: 'Accrédité',
    notAccredited: 'Non accrédité',
    open: 'Inscriptions ouvertes',
    closed: 'Inscriptions fermées',
    viewDetails: 'Voir les détails',
    close: 'Fermer',
    saveCourse: 'Enregistrer le cours',
    savedCourse: 'Enregistré',
    language: 'Langue',
    calculating: 'Recherche de vos cours...',
    calculatingSub:
      'Nous comparons vos réponses avec notre catalogue pour trouver les meilleures options.',
    favorites: 'Cours enregistrés',
    favoritesSub: 'Les cours que vous avez mis de côté pour plus tard.',
    allCourses: 'Tous les cours',
    allCoursesSub: 'Recherchez et filtrez nos cours par discipline, horaire, durée ou accréditation.',
    noFavorites:
      'Vous n’avez encore enregistré aucun cours. Cliquez sur le cœur d’un cours pour le sauvegarder ici.',
    loadMore: 'Afficher plus de cours',
    filters: 'Filtrer les cours',
    filterSubject: 'Discipline',
    allSubjects: 'Toutes les disciplines',
    allTimings: 'Tout horaire',
    allDurations: 'Toute durée',
    accreditation: 'Crédits et qualifications',
    allAccreditation: 'Tous les cours',
    accreditedOnly: 'Avec crédits universitaires',
    nonAccreditedOnly: 'Pour le plaisir d’apprendre',
    searchPlaceholder: 'Rechercher par titre ou mot-clé...',
    searchBtn: 'Rechercher',
    clearFilters: 'Effacer les filtres',
    showingCountPrefix: 'Affichage de',
    showingCountSuffix: 'cours',
    showingSingleSuffix: 'cours',
    bodleyTitle: 'Sir Thomas Bodley',
    bodleyRole: 'Fondateur de la Bibliothèque Bodléienne',
    coachStep1: 'Ah, un chercheur de savoir ! Dites-moi donc, quel est le noble dessein de votre quête ?',
    coachStep2: 'Le temps est le plus rare des volumes de ma bibliothèque. Combien en prêterons-nous à vos études ?',
    coachStep3: 'Le soleil et la lune observent nos labeurs. À quelle heure votre esprit brille-t-il le plus ?',
    coachStep4: 'À mon époque, nous n’avions que parchemin et encre ! Comment souhaitez-vous recevoir votre sagesse ?',
    coachStep5: 'Quel vaste jardin de disciplines ! Laquelle de ces fleurs cueillerons-nous pour votre bouquet ?',
    footerBlurb:
      'Nous proposons plus de 1 000 cours par an, à Oxford et en ligne, ouverts aux apprenants adultes de tous horizons.',
    copyright: '© 2026 Université d’Oxford. Tous droits réservés.'
  },
  zh: {
    brandTitle: '牛津大学终身学习学院',
    brandSub: '面向所有人的开放课程',
    navBrowse: '浏览全部课程与活动',
    title: '牛津终身学习',
    subtitle: '寻找您的下一个学术冒险',
    heroBody:
      '与牛津大学一起学习新知。无论您希望提升职场技能、获得学历认证，还是探索个人兴趣，我们都有适合您的课程。',
    startQuiz: '参加选课匹配测试',
    browseAll: '浏览全部课程',
    promoTitle: '面向所有人开放的灵活课程',
    promoBody:
      '大多数短期课程无需任何前置学历要求。您可以随时随地在线学习，也可以亲临牛津课堂参与线下学习。',
    featuredTitle: '热门学习方式',
    featuredResidential: '牛津住宿研习课程',
    featuredNature: '自然与环境',
    featuredBusiness: '商业与管理技能',
    featuredOver65: '65岁以上长者课程',
    quizTitle: '选课匹配测试',
    stepLabel: '第',
    ofLabel: '步 / 共',
    next: '下一步',
    back: '上一步',
    seeResults: '查看推荐课程',
    resultsTitle: '为您精选的课程',
    resultsSubtitle: '以下是根据您的兴趣学科、可用时间和学习目标为您匹配的课程。',
    recommendedHeading: '为您推荐',
    viewAll: '查看全部课程',
    noResults: '没有符合当前筛选条件的课程，请尝试调整筛选条件或查看全部课程。',
    resetQuiz: '重新测试',
    availability: '报名状态',
    duration: '课程时长',
    timing: '上课时间',
    format: '授课方式',
    topicsLabel: '所属学科',
    accredited: '学分认证',
    notAccredited: '非学分课程',
    open: '开放报名',
    closed: '报名已截止',
    viewDetails: '查看详情',
    close: '关闭',
    saveCourse: '保存课程',
    savedCourse: '已保存',
    language: '语言',
    calculating: '正在为您匹配课程...',
    calculatingSub: '我们正在根据您的回答筛选最适合您的牛津课程。',
    favorites: '已收藏课程',
    favoritesSub: '您保存以便日后查看的课程列表。',
    allCourses: '全部课程',
    allCoursesSub: '按学科、时间、时长或认证类型搜索和筛选课程。',
    noFavorites: '您还没有收藏任何课程。点击课程卡片上的心形图标即可收藏。',
    loadMore: '显示更多课程',
    filters: '筛选课程',
    filterSubject: '学科领域',
    allSubjects: '全部学科',
    allTimings: '不限时间',
    allDurations: '不限时长',
    accreditation: '学历与学分认证',
    allAccreditation: '全部课程',
    accreditedOnly: '可计入学历学分',
    nonAccreditedOnly: '仅作兴趣学习（无学分）',
    searchPlaceholder: '按课程名称或关键词搜索...',
    searchBtn: '搜索',
    clearFilters: '清除所有筛选',
    showingCountPrefix: '共显示',
    showingCountSuffix: '门课程',
    showingSingleSuffix: '门课程',
    bodleyTitle: '托马斯·博德利爵士',
    bodleyRole: '博德利图书馆创始人',
    coachStep1: '啊，一位求知若渴的旅人！请讲讲，您此番求学所为何愿？',
    coachStep2: '光阴是我藏书阁中最珍稀的典籍，您可愿借出多少时日研习？',
    coachStep3: '日月皆为治学作证，您的才思在何时最为闪耀？',
    coachStep4: '在我的年代，唯有羊皮纸与墨水相伴！您希望以何种方式汲取智慧？',
    coachStep5: '好一座百花齐放的学问花园！我们要为您的花束采撷哪几枝？',
    footerBlurb:
      '我们每年在牛津本地及线上开设超过 1,000 门课程，欢迎来自不同背景的成年学习者加入。',
    copyright: '© 2026 牛津大学。保留所有权利。'
  }
};

const TOPIC_ICONS: Record<Topic, React.ReactNode> = {
  'Archaeology and anthropology': <HistoryIcon className="w-5 h-5" />,
  'The built environment': <Building2 className="w-5 h-5" />,
  'Business and entrepreneurship': <Briefcase className="w-5 h-5" />,
  'Creative writing, literature and arts': <PenTool className="w-5 h-5" />,
  'Economics, politics and society': <TrendingUp className="w-5 h-5" />,
  'History and heritage': <Library className="w-5 h-5" />,
  'Languages and communication': <Languages className="w-5 h-5" />,
  'Mind, health and human behaviour': <Brain className="w-5 h-5" />,
  'Natural sciences, environment and sustainability': <Leaf className="w-5 h-5" />,
  'Philosophy, ethics and belief': <Lightbulb className="w-5 h-5" />,
  'Research and study skills': <Search className="w-5 h-5" />,
  'Technology, data and AI': <Cpu className="w-5 h-5" />
};

interface CourseCardProps {
  course: Course;
  lang: Language;
  favorites: string[];
  toggleFavorite: (e: React.MouseEvent, id: string) => void;
  setSelectedCourse: (c: Course) => void;
  t: Record<string, string>;
}

const CourseCard: React.FC<CourseCardProps> = ({
  course,
  lang,
  favorites,
  toggleFavorite,
  setSelectedCourse,
  t
}) => {
  const localized = course.translations[lang];
  const isFav = favorites.includes(course.id);

  return (
    <motion.div
      layout
      onClick={() => setSelectedCourse(course)}
      className="recommendation-card flex flex-col relative cursor-pointer group"
    >
      <button
        type="button"
        onClick={(e) => toggleFavorite(e, course.id)}
        aria-label={t.favorites}
        className={`absolute top-2 right-2 z-10 p-1.5 border-2 border-primary transition-colors cursor-pointer ${
          isFav
            ? 'bg-primary text-white'
            : 'bg-white text-primary hover:bg-primary hover:text-white'
        }`}
      >
        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
      </button>

      <div className="recommendation-image relative aspect-video overflow-hidden bg-white flex items-center justify-center border-b-2 border-primary">
        <ImageIcon className="w-10 h-10 text-black/25" />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          <span
            className={`px-2 py-0.5 text-[10px] font-bold uppercase border border-primary ${
              course.availability === 'Open'
                ? 'bg-primary text-white'
                : 'bg-white text-primary'
            }`}
          >
            {course.availability === 'Open' ? t.open : t.closed}
          </span>
        </div>
      </div>

      <div className="recommendation-content p-4 flex-1 flex flex-col bg-white">
        <div className="mb-2 flex flex-wrap gap-1.5">
          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 border border-black/30 bg-soft">
            {TOPIC_LABELS[course.topics[0]][lang]}
          </span>
          {course.accredited && (
            <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 bg-primary text-white">
              {t.accredited}
            </span>
          )}
        </div>

        <h3 className="recommendation-title font-bold text-lg leading-tight mb-2">
          {localized.title}
        </h3>
        <p className="recommendation-meta text-xs text-black/70 mb-4 line-clamp-2">
          {localized.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-black/15">
          <div className="flex items-center gap-1.5 text-[11px] font-bold">
            <Clock className="w-3.5 h-3.5" />
            <span>{localized.durationText}</span>
          </div>
          <span className="font-bold text-xs flex items-center gap-1 group-hover:translate-x-1 transition-transform">
            {t.viewDetails}
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
};

interface FilterState {
  topics: Topic[];
  timing: string;
  accredited: string;
  duration: string;
}

const EMPTY_FILTERS: FilterState = {
  topics: [],
  timing: '',
  accredited: 'all',
  duration: ''
};

const FAVORITES_STORAGE_KEY = 'oxford_favorites';
const FAVORITES_TTL_MS = 24 * 60 * 60 * 1000; // 1 day in milliseconds

interface StoredFavorites {
  items: string[];
  expiresAt: number;
}

function readValidFavorites(): StoredFavorites | null {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw);

    // Handle legacy array format by assigning a 1-day expiry or clearing if empty
    if (Array.isArray(parsed)) {
      if (parsed.length === 0) {
        localStorage.removeItem(FAVORITES_STORAGE_KEY);
        return null;
      }
      const migrated: StoredFavorites = {
        items: parsed.filter((id): id is string => typeof id === 'string'),
        expiresAt: Date.now() + FAVORITES_TTL_MS
      };
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(migrated));
      return migrated;
    }

    if (
      parsed &&
      Array.isArray(parsed.items) &&
      typeof parsed.expiresAt === 'number'
    ) {
      if (Date.now() >= parsed.expiresAt || parsed.items.length === 0) {
        localStorage.removeItem(FAVORITES_STORAGE_KEY);
        return null;
      }
      return {
        items: parsed.items.filter((id: unknown): id is string => typeof id === 'string'),
        expiresAt: parsed.expiresAt
      };
    }

    localStorage.removeItem(FAVORITES_STORAGE_KEY);
    return null;
  } catch {
    localStorage.removeItem(FAVORITES_STORAGE_KEY);
    return null;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [view, setView] = useState<'home' | 'quiz' | 'calculating' | 'results' | 'all' | 'favorites'>('home');
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // Favorites and Filters (1-day TTL in localStorage)
  const [favorites, setFavorites] = useState<string[]>(() => {
    return readValidFavorites()?.items ?? [];
  });
  const [visibleCount, setVisibleCount] = useState(8);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [activeFilters, setActiveFilters] = useState<FilterState>(EMPTY_FILTERS);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (favorites.length === 0) {
      localStorage.removeItem(FAVORITES_STORAGE_KEY);
      return;
    }

    const expiresAt = Date.now() + FAVORITES_TTL_MS;
    const payload: StoredFavorites = { items: favorites, expiresAt };
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(payload));

    const purgeIfExpired = () => {
      const current = readValidFavorites();
      if (!current) {
        setFavorites([]);
      }
    };

    const timer = window.setTimeout(purgeIfExpired, FAVORITES_TTL_MS);
    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible') {
        purgeIfExpired();
      }
    };

    window.addEventListener('focus', handleVisibilityOrFocus);
    document.addEventListener('visibilitychange', handleVisibilityOrFocus);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', handleVisibilityOrFocus);
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
    };
  }, [favorites]);

  useEffect(() => {
    if (view === 'calculating') {
      const timer = setTimeout(() => {
        setView('results');
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [view]);

  // Lock background scroll & support Escape key when modal is open
  useEffect(() => {
    if (!selectedCourse) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCourse(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCourse]);

  const toggleFavorite = (e: React.MouseEvent, courseId: string) => {
    e.stopPropagation();
    setFavorites(prev =>
      prev.includes(courseId) ? prev.filter(id => id !== courseId) : [...prev, courseId]
    );
  };

  const handleAnswer = (questionId: number, answerId: string) => {
    const currentAnswer = answers.find(a => a.questionId === questionId);
    const currentIds = currentAnswer?.answerId.split(',').filter(Boolean) || [];

    const newIds = currentIds.includes(answerId)
      ? currentIds.filter(id => id !== answerId)
      : [...currentIds, answerId];

    const newAnswers = [
      ...answers.filter(a => a.questionId !== questionId),
      { questionId, answerId: newIds.join(',') }
    ];
    setAnswers(newAnswers);
  };

  const handleApplyBrowseSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setActiveFilters(filters);
    setSearchTerm(searchInput);
    setVisibleCount(8);
  };

  const handleClearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setActiveFilters(EMPTY_FILTERS);
    setSearchInput('');
    setSearchTerm('');
    setVisibleCount(8);
  };

  const openBrowseWithTopic = (topic?: Topic) => {
    const nextFilters: FilterState = topic
      ? { ...EMPTY_FILTERS, topics: [topic] }
      : EMPTY_FILTERS;
    setFilters(nextFilters);
    setActiveFilters(nextFilters);
    setSearchInput('');
    setSearchTerm('');
    setView('all');
  };

  const filteredCourses = useMemo(() => {
    if (view === 'favorites') {
      return COURSES.filter(c => favorites.includes(c.id));
    }

    if (view === 'all') {
      const term = searchTerm.trim().toLowerCase();
      return COURSES.filter(c => {
        const localized = c.translations[lang];
        const matchesSearch =
          !term ||
          c.title.toLowerCase().includes(term) ||
          c.description.toLowerCase().includes(term) ||
          localized.title.toLowerCase().includes(term) ||
          localized.description.toLowerCase().includes(term) ||
          c.topics.some(
            topic =>
              topic.toLowerCase().includes(term) ||
              TOPIC_LABELS[topic][lang].toLowerCase().includes(term)
          );

        const matchesTopic =
          activeFilters.topics.length === 0 ||
          c.topics.some(topic => activeFilters.topics.includes(topic));

        const matchesTiming = !activeFilters.timing || c.timing === activeFilters.timing;

        const matchesAccreditation =
          activeFilters.accredited === 'all' ||
          (activeFilters.accredited === 'yes' ? c.accredited : !c.accredited);

        const matchesDuration = !activeFilters.duration || c.duration === activeFilters.duration;

        return (
          matchesSearch &&
          matchesTopic &&
          matchesTiming &&
          matchesAccreditation &&
          matchesDuration
        );
      });
    }

    if (view === 'results' || view === 'calculating') {
      const selectedGoals = answers.find(a => a.questionId === 1)?.answerId.split(',').filter(Boolean) || [];
      const selectedDurations = answers.find(a => a.questionId === 2)?.answerId.split(',').filter(Boolean) || [];
      const selectedTimings = answers.find(a => a.questionId === 3)?.answerId.split(',').filter(Boolean) || [];
      const selectedFormats = answers.find(a => a.questionId === 4)?.answerId.split(',').filter(Boolean) || [];
      const selectedTopicIds = answers.find(a => a.questionId === 5)?.answerId.split(',').filter(Boolean) || [];

      const topicMap: Record<string, Topic> = {};
      TOPICS.forEach((topic, i) => {
        topicMap[String.fromCharCode(65 + i)] = topic;
      });
      const targetTopics = selectedTopicIds.map(id => topicMap[id]).filter(Boolean);

      // 1. Strict Subject Filter
      let pool = COURSES;
      if (targetTopics.length > 0) {
        pool = pool.filter(course => course.topics.some(topic => targetTopics.includes(topic)));
      }

      // 2. Scoring
      const scored = pool.map(course => {
        let score = 0;

        // Motivation/Goal (Question 1): D/E prefer accredited, A prefers open/hobby-friendly
        if ((selectedGoals.includes('D') || selectedGoals.includes('E')) && course.accredited) {
          score += 5;
        }
        if (selectedGoals.includes('A') && !course.accredited) {
          score += 2;
        }

        // Duration (Question 2)
        const durationMap: Record<string, string> = {
          A: 'Short',
          B: 'Short',
          C: 'Short',
          D: 'Long',
          E: 'Short'
        };
        const preferredDurations = selectedDurations.map(id => durationMap[id]);
        if (preferredDurations.includes(course.duration)) {
          score += 4;
        }

        // Timing (Question 3)
        const timingMap: Record<string, string[]> = {
          A: ['Daytime'],
          B: ['Daytime', 'Late Afternoon'],
          C: ['Evening'],
          D: ['Weekend']
        };
        const preferredTimings = selectedTimings.flatMap(id => timingMap[id] || []);
        if (preferredTimings.includes(course.timing)) {
          score += 4;
        }
        if (selectedTimings.includes('E') && (course.format === 'Online' || course.format === 'Hybrid')) {
          score += 4;
        }

        // Format (Question 4)
        const formatMap: Record<string, string> = {
          A: 'In person',
          B: 'Online',
          C: 'Online',
          D: 'Hybrid'
        };
        const preferredFormats = selectedFormats.map(id => formatMap[id]);
        if (preferredFormats.includes(course.format)) {
          score += 4;
        }

        return { course, score };
      });

      return scored.sort((a, b) => b.score - a.score).map(s => s.course);
    }

    return [];
  }, [view, answers, searchTerm, activeFilters, favorites, lang]);

  const currentQuestion = QUIZ_QUESTIONS[quizStep];

  const isSelected = (questionId: number, optionId: string) => {
    const answer = answers.find(a => a.questionId === questionId);
    if (!answer) return false;
    return answer.answerId.split(',').includes(optionId);
  };

  const displayedCourses = view === 'all' ? filteredCourses.slice(0, visibleCount) : filteredCourses;

  return (
    <div className="min-h-screen bg-white font-sans text-primary flex flex-col">
      {/* Header */}
      <header className="site-header sticky top-0 z-50 bg-white">
        <div
          className="logo-block cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="logo-mark" />
          <div>
            <p className="logo-title">{t.brandTitle}</p>
            <p className="logo-sub">{t.brandSub}</p>
          </div>
        </div>

        <nav className="site-nav hidden lg:flex">
          <button
            onClick={() => openBrowseWithTopic()}
            className="text-xs font-bold hover:underline cursor-pointer"
          >
            {t.navBrowse}
          </button>
          <button
            onClick={() => setView('favorites')}
            aria-label={t.favorites}
            className="relative p-1.5 border border-primary bg-white hover:bg-soft transition-colors cursor-pointer"
          >
            <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-primary' : ''}`} />
            {favorites.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[9px] font-bold w-4 h-4 flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </button>
          <select
            aria-label={t.language}
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            className="bg-white text-xs font-bold focus:outline-none cursor-pointer border-2 border-primary px-2 py-1"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
            <option value="zh">ZH</option>
          </select>
        </nav>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-3">
          <select
            aria-label={t.language}
            value={lang}
            onChange={(e) => setLang(e.target.value as Language)}
            className="bg-white text-xs font-bold focus:outline-none cursor-pointer border-2 border-primary px-1.5 py-1"
          >
            <option value="en">EN</option>
            <option value="es">ES</option>
            <option value="fr">FR</option>
            <option value="zh">ZH</option>
          </select>
          <button
            onClick={() => setView('favorites')}
            aria-label={t.favorites}
            className="relative p-1.5 border border-primary"
          >
            <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-primary' : ''}`} />
          </button>
          <button
            onClick={() => openBrowseWithTopic()}
            aria-label={t.searchBtn}
            className="p-1.5 border border-primary"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {/* Home View */}
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <section className="hero-banner">
                <h1 className="font-bold text-primary leading-[1.12] mb-5 text-[clamp(34px,5vw,54px)] max-w-[920px] mx-auto">
                  {t.subtitle}
                </h1>
                <p className="max-w-[820px] mx-auto mb-8 text-[clamp(16px,2vw,22px)] leading-relaxed text-black/80">
                  {t.heroBody}
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <button
                    onClick={() => {
                      setQuizStep(0);
                      setView('quiz');
                    }}
                    className="btn-primary"
                  >
                    {t.startQuiz}
                  </button>
                  <button
                    onClick={() => openBrowseWithTopic()}
                    className="btn-secondary"
                  >
                    {t.browseAll}
                  </button>
                </div>
              </section>

              <section className="promo-strip">
                <h2 className="text-2xl md:text-3xl font-bold mb-2.5">{t.promoTitle}</h2>
                <p className="max-w-[820px] mx-auto text-base md:text-lg text-white/90">
                  {t.promoBody}
                </p>
              </section>

              <section className="featured bg-soft py-12 px-5 border-b-2 border-primary">
                <h3 className="text-center text-2xl md:text-3xl font-bold mb-6">{t.featuredTitle}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-[1300px] mx-auto">
                  <button
                    onClick={() => openBrowseWithTopic('History and heritage')}
                    className="simple-card cursor-pointer"
                  >
                    {t.featuredResidential}
                  </button>
                  <button
                    onClick={() => openBrowseWithTopic('Natural sciences, environment and sustainability')}
                    className="simple-card cursor-pointer"
                  >
                    {t.featuredNature}
                  </button>
                  <button
                    onClick={() => openBrowseWithTopic('Business and entrepreneurship')}
                    className="simple-card cursor-pointer"
                  >
                    {t.featuredBusiness}
                  </button>
                  <button
                    onClick={() => openBrowseWithTopic()}
                    className="simple-card cursor-pointer"
                  >
                    {t.featuredOver65}
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {/* Quiz View */}
          {view === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="quiz-header">
                <div className="quiz-icon">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <p className="quiz-title">{t.quizTitle}</p>
                  <p className="quiz-step">
                    {lang === 'zh'
                      ? `${t.stepLabel} ${quizStep + 1} ${t.ofLabel} ${QUIZ_QUESTIONS.length} 步`
                      : `${t.stepLabel} ${quizStep + 1} ${t.ofLabel} ${QUIZ_QUESTIONS.length}`}
                  </p>
                </div>
                <button
                  onClick={() => setView('home')}
                  className="quiz-close"
                  aria-label={t.close}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="quiz-layout">
                <aside className="quiz-quote">
                  <div className="quote-box">
                    <img
                      src="https://c8.alamy.com/comp/D86R9R/sir-thomas-bodley-thane-D86R9R.jpg"
                      alt={t.bodleyTitle}
                      className="w-20 h-20 object-cover grayscale contrast-125 border-2 border-primary mb-4"
                    />
                    <p className="quote-author">{t.bodleyTitle}</p>
                    <p className="quote-role">{t.bodleyRole}</p>
                    <hr className="border-black/20 my-4" />
                    <p className="quote-text">"{t[`coachStep${quizStep + 1}`]}"</p>
                  </div>
                </aside>

                <section className="quiz-question">
                  <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight max-w-[900px]">
                    {currentQuestion.text[lang]}
                  </h2>

                  <div className={currentQuestion.id === 5 ? 'subject-grid mb-8' : 'quiz-options mb-8'}>
                    {currentQuestion.options.map((option, idx) => {
                      const selected = isSelected(currentQuestion.id, option.id);
                      if (currentQuestion.id === 5) {
                        const topicKey = TOPICS[idx];
                        return (
                          <button
                            key={option.id}
                            onClick={() => handleAnswer(currentQuestion.id, option.id)}
                            className={`subject-option ${selected ? 'selected' : ''}`}
                          >
                            <span className="flex items-center gap-3">
                              <span className="shrink-0">{TOPIC_ICONS[topicKey]}</span>
                              <span>{option.text[lang]}</span>
                            </span>
                            {selected && <Check className="w-5 h-5 shrink-0" />}
                          </button>
                        );
                      }
                      return (
                        <button
                          key={option.id}
                          onClick={() => handleAnswer(currentQuestion.id, option.id)}
                          className={`option-btn ${selected ? 'selected' : ''}`}
                        >
                          <span className="option-label">{option.id}</span>
                          <span className="option-text">{option.text[lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="quiz-actions flex flex-wrap gap-4">
                    <button
                      onClick={() => setQuizStep(Math.max(0, quizStep - 1))}
                      disabled={quizStep === 0}
                      className="btn-secondary"
                      style={{ visibility: quizStep === 0 ? 'hidden' : 'visible' }}
                    >
                      {t.back}
                    </button>

                    {quizStep < QUIZ_QUESTIONS.length - 1 ? (
                      <button
                        onClick={() => setQuizStep(quizStep + 1)}
                        disabled={!answers.find(a => a.questionId === currentQuestion.id)?.answerId}
                        className="btn-primary"
                      >
                        {t.next}
                      </button>
                    ) : (
                      <button
                        onClick={() => setView('calculating')}
                        disabled={!answers.find(a => a.questionId === currentQuestion.id)?.answerId}
                        className="btn-primary"
                      >
                        {t.seeResults}
                      </button>
                    )}
                  </div>
                </section>
              </div>
            </motion.div>
          )}

          {/* Calculating View */}
          {view === 'calculating' && (
            <motion.div
              key="calculating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto px-4 py-28 text-center"
            >
              <div className="relative inline-block mb-10">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="w-28 h-28 border-4 border-dashed border-primary"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">{t.calculating}</h2>
              <p className="text-lg text-black/65 max-w-lg mx-auto leading-relaxed">
                {t.calculatingSub}
              </p>

              <div className="mt-12 flex justify-center gap-2">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                    className="w-3 h-3 bg-primary"
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Results View */}
          {view === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <section className="result-hero bg-soft py-14 px-5 text-center border-b-2 border-primary">
                <h2 className="result-title text-[clamp(32px,5vw,48px)] font-bold mb-4">
                  {t.resultsTitle}
                </h2>
                <p className="result-desc max-w-[760px] mx-auto text-lg leading-relaxed text-black/80">
                  {t.resultsSubtitle}
                </p>
              </section>

              <section className="recommendations py-14 px-5 max-w-[1300px] mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
                  <h3 className="text-2xl md:text-3xl font-bold">{t.recommendedHeading}</h3>
                  <button
                    onClick={() => openBrowseWithTopic()}
                    className="text-primary font-bold flex items-center gap-2 hover:underline cursor-pointer"
                  >
                    {t.viewAll}
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {filteredCourses.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.slice(0, 6).map(course => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        lang={lang}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        setSelectedCourse={setSelectedCourse}
                        t={t}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16 border-2 border-dashed border-black/30">
                    <p className="text-lg font-bold text-black/60">{t.noResults}</p>
                  </div>
                )}

                <div className="mt-14 text-center">
                  <button
                    onClick={() => {
                      setAnswers([]);
                      setQuizStep(0);
                      setView('quiz');
                    }}
                    className="btn-primary"
                  >
                    {t.resetQuiz}
                  </button>
                </div>
              </section>
            </motion.div>
          )}

          {/* All Courses & Favorites View */}
          {(view === 'all' || view === 'favorites') && (
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-[1300px] mx-auto px-5 py-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b-2 border-primary">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold text-primary mb-3">
                    {view === 'favorites' ? t.favorites : t.allCourses}
                  </h2>
                  <p className="text-base md:text-lg text-black/70">
                    {view === 'favorites' ? t.favoritesSub : t.allCoursesSub}
                  </p>
                </div>

                {view === 'all' && (
                  <form onSubmit={handleApplyBrowseSearch} className="flex w-full md:w-auto gap-2">
                    <div className="relative flex-1 md:w-72">
                      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-black/50" />
                      <input
                        type="text"
                        placeholder={t.searchPlaceholder}
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="pl-10 pr-4 py-3 w-full border-2 border-primary focus:outline-none bg-white text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-5 py-3 bg-primary text-white border-2 border-primary font-bold text-sm hover:bg-white hover:text-primary transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {t.searchBtn}
                    </button>
                  </form>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Filters Sidebar */}
                {view === 'all' && (
                  <aside className="lg:col-span-1 space-y-6 border-2 border-primary bg-soft p-6 self-start">
                    <h3 className="font-bold text-xl uppercase tracking-wide border-b-2 border-primary pb-3">
                      {t.filters}
                    </h3>

                    {/* Subject Checkboxes */}
                    <div>
                      <h4 className="font-bold text-sm mb-3 uppercase tracking-wider">
                        {t.filterSubject}
                      </h4>
                      <div className="space-y-2">
                        {TOPICS.map(subject => {
                          const checked = filters.topics.includes(subject);
                          return (
                            <label key={subject} className="flex items-start gap-2.5 cursor-pointer group">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => {
                                  const nextTopics = checked
                                    ? filters.topics.filter(item => item !== subject)
                                    : [...filters.topics, subject];
                                  setFilters({ ...filters, topics: nextTopics });
                                }}
                                className="mt-0.5 w-4 h-4 border-2 border-primary rounded-none checked:bg-primary bg-white appearance-none cursor-pointer shrink-0 relative checked:after:content-['✓'] checked:after:text-white checked:after:text-[10px] checked:after:font-bold checked:after:absolute checked:after:inset-0 checked:after:flex checked:after:items-center checked:after:justify-center"
                              />
                              <span className="text-sm font-medium leading-snug group-hover:underline">
                                {TOPIC_LABELS[subject][lang]}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Timing Filter */}
                    <div>
                      <label className="block font-bold text-sm mb-2 uppercase tracking-wider">
                        {t.timing}
                      </label>
                      <select
                        value={filters.timing}
                        onChange={(e) => setFilters({ ...filters, timing: e.target.value })}
                        className="w-full border-2 border-primary bg-white px-3 py-2 text-sm font-medium focus:outline-none"
                      >
                        <option value="">{t.allTimings}</option>
                        <option value="Daytime">{TIMING_LABELS.Daytime[lang]}</option>
                        <option value="Late Afternoon">{TIMING_LABELS['Late Afternoon'][lang]}</option>
                        <option value="Evening">{TIMING_LABELS.Evening[lang]}</option>
                        <option value="Weekend">{TIMING_LABELS.Weekend[lang]}</option>
                      </select>
                    </div>

                    {/* Duration Filter */}
                    <div>
                      <label className="block font-bold text-sm mb-2 uppercase tracking-wider">
                        {t.duration}
                      </label>
                      <select
                        value={filters.duration}
                        onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
                        className="w-full border-2 border-primary bg-white px-3 py-2 text-sm font-medium focus:outline-none"
                      >
                        <option value="">{t.allDurations}</option>
                        <option value="Short">{DURATION_LABELS.Short[lang]}</option>
                        <option value="Long">{DURATION_LABELS.Long[lang]}</option>
                      </select>
                    </div>

                    {/* Accreditation Filter */}
                    <div>
                      <label className="block font-bold text-sm mb-2 uppercase tracking-wider">
                        {t.accreditation}
                      </label>
                      <select
                        value={filters.accredited}
                        onChange={(e) => setFilters({ ...filters, accredited: e.target.value })}
                        className="w-full border-2 border-primary bg-white px-3 py-2 text-sm font-medium focus:outline-none"
                      >
                        <option value="all">{t.allAccreditation}</option>
                        <option value="yes">{t.accreditedOnly}</option>
                        <option value="no">{t.nonAccreditedOnly}</option>
                      </select>
                    </div>

                    <div className="pt-2 space-y-3">
                      <button
                        type="button"
                        onClick={() => handleApplyBrowseSearch()}
                        className="w-full py-3 bg-primary text-white border-2 border-primary font-bold hover:bg-white hover:text-primary transition-colors cursor-pointer"
                      >
                        {t.searchBtn}
                      </button>

                      <button
                        type="button"
                        onClick={handleClearFilters}
                        className="w-full py-2.5 border-2 border-primary bg-white text-primary font-bold text-sm hover:bg-primary hover:text-white transition-colors cursor-pointer"
                      >
                        {t.clearFilters}
                      </button>
                    </div>
                  </aside>
                )}

                {/* Course Grid */}
                <div className={view === 'all' ? 'lg:col-span-3' : 'lg:col-span-4'}>
                  <div className="mb-6 flex items-center justify-between">
                    <p className="text-sm font-bold text-black/70">
                      {t.showingCountPrefix} {filteredCourses.length}{' '}
                      {filteredCourses.length === 1 ? t.showingSingleSuffix : t.showingCountSuffix}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {displayedCourses.map(course => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        lang={lang}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                        setSelectedCourse={setSelectedCourse}
                        t={t}
                      />
                    ))}
                  </div>

                  {view === 'all' && filteredCourses.length > visibleCount && (
                    <div className="mt-12 text-center">
                      <button
                        onClick={() => setVisibleCount(prev => prev + 6)}
                        className="btn-primary"
                      >
                        {t.loadMore}
                      </button>
                    </div>
                  )}

                  {displayedCourses.length === 0 && (
                    <div className="text-center py-20 border-2 border-dashed border-black/30 bg-soft px-6">
                      <p className="text-lg text-black/70 font-bold">
                        {view === 'favorites' ? t.noFavorites : t.noResults}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer id="site-footer" className="site-footer">
        <div className="max-w-[1300px] mx-auto">
          <div className="logo-block mb-6">
            <div className="logo-mark" />
            <div>
              <p className="logo-title">{t.brandTitle}</p>
              <p className="logo-sub">{t.brandSub}</p>
            </div>
          </div>
          <p className="text-black/75 max-w-xl leading-relaxed">
            {t.footerBlurb}
          </p>
        </div>
        <div className="max-w-[1300px] mx-auto mt-10 pt-6 border-t border-black/20 text-xs text-black/60 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>{t.copyright}</p>
          <div className="flex items-center gap-4 font-bold">
            {(['en', 'es', 'fr', 'zh'] as Language[]).map(code => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`px-2 py-0.5 border cursor-pointer uppercase ${
                  lang === code ? 'bg-primary text-white border-primary' : 'border-transparent hover:border-primary'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Course Detail Modal - fixed centered in viewport */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-modal-title"
          >
            <div
              onClick={() => setSelectedCourse(null)}
              className="absolute inset-0"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="modal-container flex flex-col md:flex-row p-0"
            >
              <div className="w-full md:w-2/5 h-48 md:h-auto relative bg-soft flex items-center justify-center border-b-2 md:border-b-0 md:border-r-2 border-primary shrink-0">
                <ImageIcon className="w-20 h-20 text-black/25" />
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  aria-label={t.close}
                  className="absolute top-4 right-4 bg-white p-2 border-2 border-primary text-primary md:hidden cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full md:w-3/5 p-6 sm:p-10">
                <div className="hidden md:flex justify-end mb-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCourse(null)}
                    aria-label={t.close}
                    className="p-1.5 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 mb-5">
                  <span
                    className={`px-3 py-1 text-xs font-bold uppercase tracking-wider border border-primary ${
                      selectedCourse.availability === 'Open'
                        ? 'bg-primary text-white'
                        : 'bg-white text-primary'
                    }`}
                  >
                    {selectedCourse.availability === 'Open' ? t.open : t.closed}
                  </span>
                  {selectedCourse.accredited && (
                    <span className="px-3 py-1 bg-soft text-primary border border-primary text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" />
                      {t.accredited}
                    </span>
                  )}
                </div>

                <h2
                  id="course-modal-title"
                  className="text-3xl font-bold text-primary mb-6 leading-tight"
                >
                  {selectedCourse.translations[lang].title}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-black/55 uppercase tracking-wider mb-0.5">
                        {t.duration}
                      </p>
                      <p className="font-bold">
                        {selectedCourse.translations[lang].durationText}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-black/55 uppercase tracking-wider mb-0.5">
                        {t.timing}
                      </p>
                      <p className="font-bold">{TIMING_LABELS[selectedCourse.timing][lang]}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-black/55 uppercase tracking-wider mb-0.5">
                        {t.format}
                      </p>
                      <p className="font-bold">{FORMAT_LABELS[selectedCourse.format][lang]}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <GraduationCap className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-black/55 uppercase tracking-wider mb-0.5">
                        {t.topicsLabel}
                      </p>
                      <p className="font-bold">
                        {selectedCourse.topics.map(topic => TOPIC_LABELS[topic][lang]).join(', ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-base sm:text-lg text-black/80 leading-relaxed">
                    {selectedCourse.translations[lang].description}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, selectedCourse.id)}
                    className={`flex-1 flex items-center justify-center gap-2 ${
                      favorites.includes(selectedCourse.id) ? 'btn-secondary' : 'btn-primary'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(selectedCourse.id) ? 'fill-current' : ''
                      }`}
                    />
                    <span>
                      {favorites.includes(selectedCourse.id) ? t.savedCourse : t.saveCourse}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
