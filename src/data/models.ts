export type Model = {
  slug: string;
  name: string;
  tagline: string;
  hero: string;
  gallery: string[];
  area?: string;
  dimensions?: string;
  priceFrom?: string;
  highlights: string[];
  rooms?: { label: string; value: string }[];
  description: string[];
  status: "live" | "soon";
  order: number;
};

export const models: Model[] = [
  {
    slug: "lago-naki",
    name: "Лаго Наки",
    tagline: "Горное шале под глэмпинг",
    hero: "/images/gallery-exterior-1.webp",
    gallery: [],
    highlights: [
      "Панорамное остекление торца",
      "Формат под глэмпинг в предгорьях",
      "Всесезонная эксплуатация",
    ],
    description: [
      "Компактный модуль в духе горных шале. Проектируем под глэмпинг-площадки в предгорьях Кавказа.",
      "Фото и планировку опубликуем после запуска серии. Оставьте заявку — пришлём подробности первыми.",
    ],
    status: "soon",
    order: 1,
  },
  {
    slug: "semeiny",
    name: "Семейный",
    tagline: "Дом для семьи на круглый год",
    hero: "/images/model-semeiny-1.webp",
    gallery: [
      "/images/model-semeiny-1.webp",
      "/images/model-semeiny-2.webp",
      "/images/model-semeiny-3.webp",
      "/images/gallery-interior-1.webp",
    ],
    area: "28,1 м²",
    dimensions: "10,3 × 3,5 × 3,0 м",
    highlights: [
      "Кухня-гостиная 15,1 м²",
      "Отдельная спальня 9,3 м²",
      "Полная комплектация: мебель, техника, текстиль",
    ],
    rooms: [
      { label: "Кухня-гостиная", value: "15,1 м²" },
      { label: "Спальня", value: "9,3 м²" },
      { label: "Санузел", value: "2,7 м²" },
    ],
    description: [
      "Планировка под постоянное проживание: открытая кухня-гостиная, отдельная спальня, полноценный санузел.",
      "Зимой держит тепло, летом — прохладу: стальная рама и ППУ 150 мм без мостиков холода. Приезжает на участок готовым — мебель, техника, текстиль уже внутри.",
    ],
    status: "live",
    order: 2,
  },
  {
    slug: "zadalesk",
    name: "Задалеск",
    tagline: "Компактный модуль под индивидуальный заказ",
    hero: "/images/gallery-exterior-5.webp",
    gallery: [],
    highlights: ["Выпуск к сезону 2026", "Формат под глэмпинг"],
    description: [
      "Модель в разработке. Опубликуем описание после завершения чертежей.",
    ],
    status: "soon",
    order: 3,
  },
  {
    slug: "mamison-3d",
    name: "Мамисон 3Д",
    tagline: "Объёмный фасад, двускатная кровля",
    hero: "/images/gallery-exterior-6.webp",
    gallery: [],
    highlights: ["Объёмный фасад", "Двускатная кровля"],
    description: [
      "Готовим описание и планировку. Если интересна модель — оставьте заявку, вернёмся с материалами.",
    ],
    status: "soon",
    order: 4,
  },
  {
    slug: "mamison-2m",
    name: "Мамисон 2М",
    tagline: "Компактная пара модулей",
    hero: "/images/gallery-exterior-2.webp",
    gallery: [],
    highlights: ["Компактная пара модулей", "Минималистичный фасад"],
    description: [
      "Модель в разработке. Характеристики согласуем с заказчиком индивидуально.",
    ],
    status: "soon",
    order: 5,
  },
  {
    slug: "stolovaya",
    name: "Столовая",
    tagline: "Общественный модуль для глэмпинг-площадки",
    hero: "/images/gallery-exterior-3.webp",
    gallery: [],
    highlights: [
      "Кухонный блок профессионального уровня",
      "Зона на 12–20 гостей",
      "Открытая терраса",
    ],
    description: [
      "Модуль общественного питания для глэмпинга, кемпинга или базы отдыха. Готовим раскладку и планировку — зайдите позже.",
    ],
    status: "soon",
    order: 6,
  },
  {
    slug: "studiya",
    name: "Студия",
    tagline: "Студия с панорамным остеклением",
    hero: "/images/model-studiya10-1.webp",
    gallery: [
      "/images/model-studiya10-1.webp",
      "/images/model-studiya10-2.webp",
      "/images/model-studiya10-3.webp",
      "/images/gallery-interior-3.webp",
    ],
    area: "28,1 м²",
    dimensions: "10,3 × 3,5 × 3,0 м",
    highlights: [
      "Приезжает в сборе",
      "Установка и подключение за 1 день",
      "Срок эксплуатации от 20 лет",
    ],
    rooms: [
      { label: "Кухня-гостиная", value: "13,8 м²" },
      { label: "Спальня", value: "7,85 м²" },
      { label: "Прихожая", value: "2,98 м²" },
      { label: "Санузел", value: "3,3 м²" },
    ],
    description: [
      "Открытая планировка, максимум света — от пола до потолка. Формат, который одинаково уместен и у леса, и на горном плато.",
      "Комплектация на выбор: бытовая техника, мебель, гардеробная, ТВ, элементы «умного дома». Подходит под заявки на гранты в туристической отрасли.",
    ],
    status: "live",
    order: 7,
  },
  {
    slug: "kahtisar",
    name: "Кахтисар",
    tagline: "Классический формат под частное владение",
    hero: "/images/gallery-exterior-4.webp",
    gallery: [],
    highlights: ["Утеплённая кровля", "Терраса с навесом"],
    description: [
      "Описание и фотоматериалы готовим. Зайдите позже или оставьте заявку — расскажем подробно.",
    ],
    status: "soon",
    order: 8,
  },
  {
    slug: "panorama-9",
    name: "Панорама 9",
    tagline: "Компактная версия с панорамным торцом",
    hero: "/images/gallery-interior-4.webp",
    gallery: [],
    highlights: ["Одна спальня", "Панорамное остекление"],
    description: [
      "Модель готовится к публикации. Характеристики и планировку добавим после запуска серии.",
    ],
    status: "soon",
    order: 9,
  },
  {
    slug: "panorama-10",
    name: "Панорама 10",
    tagline: "Флагман линейки",
    hero: "/images/model-panorama10-1.webp",
    gallery: [
      "/images/model-panorama10-1.webp",
      "/images/model-panorama10-2.webp",
      "/images/model-panorama10-3.webp",
      "/images/model-panorama10-4.webp",
    ],
    area: "28,1 м²",
    dimensions: "10,3 × 3,5 × 3,0 м",
    highlights: [
      "Панорамное остекление в торце",
      "Утеплённая стальная конструкция",
      "Полная внутренняя комплектация",
    ],
    rooms: [
      { label: "Кухня-гостиная", value: "15,1 м²" },
      { label: "Спальня", value: "9,3 м²" },
      { label: "Санузел", value: "2,7 м²" },
    ],
    description: [
      "Первый серийный модуль, с которого началось наше производство. На нём мы отработали узлы стеновых пирогов, стыки остекления и схему вентиляции.",
      "Приезжает полностью собранным. Подключение к фундаменту, электричеству и канализации — один день.",
    ],
    status: "live",
    order: 10,
  },
];

export const modelsOrdered = [...models].sort((a, b) => a.order - b.order);
export const liveModels = modelsOrdered.filter((m) => m.status === "live");
export const soonModels = modelsOrdered.filter((m) => m.status === "soon");
