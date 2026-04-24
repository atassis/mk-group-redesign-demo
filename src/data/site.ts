export const site = {
  name: "MK-ГРУПП",
  legalName: 'ООО «МК-ГРУПП»',
  url: "https://mk-group15.ru",
  tagline:
    "Модульные дома заводской сборки — для глэмпинга и загородной жизни",
  description:
    "Собираем модульные дома на производстве во Владикавказе за 30–90 дней. Привозим в сборе, ставим за один день, сдаём с мебелью и техникой.",
  phone: "+7 (918) 822-20-54",
  phoneHref: "tel:+79188222054",
  email: "mkgroup_15@mail.ru",
  emailHref: "mailto:mkgroup_15@mail.ru",
  address: "Холодный переулок, 2, Владикавказ, РСО-Алания",
  hours: "Пн–Пт, 9:00–18:00",
  whatsapp: "https://wa.me/79188222054",
  year: new Date().getFullYear(),
  // Tilda form submission — тот же endpoint, что и основной сайт mk-group15.ru
  tildaForm: {
    action: "https://forms.tildacdn.com/procces/",
    formid: "form611679654",
    service: "fb639f08a82aaff46ced138d0f0fddef",
    projectid: "5234806",
    formskey: "63eb28189c126c931d5f034a05234806",
  },
} as const;

export const nav = [
  { href: "/#models", label: "Модели" },
  { href: "/#technology", label: "Технологии" },
  { href: "/#gallery", label: "Галерея" },
  { href: "/#process", label: "Как мы работаем" },
  { href: "/about", label: "О компании" },
  { href: "/contacts", label: "Контакты" },
] as const;
