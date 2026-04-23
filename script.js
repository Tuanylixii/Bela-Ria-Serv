const translations = {
  pt: {
    navConcept: "Conceito",
    navMenu: "Menu",
    navReservations: "Reservas",
    navContact: "Contacto",
    ctaCallShort: "Ligar",
    newBadge: "Novo restaurante em Olhão",
    tagline: "Refined All You Can Eat",
    heroText: "Sushi, ramen e bar num ambiente cuidado em Olhão.",
    ctaReserve: "Reservar agora",
    addressShort: "Av. D. João VI 177, Olhão",
    hoursShort: "Almoço 12:00–14:30 · Jantar 19:00–22:30",
    conceptKicker: "Conceito",
    conceptTitle: "Sushi e ramen com serviço pensado para um banquete sem pressa.",
    conceptText:
      "Uma experiência Refined All You Can Eat para casais, famílias, visitantes e clientes locais. O bar acompanha a mesa com bebidas asiáticas, nacionais e internacionais.",
    orderKicker: "Peça do seu jeito",
    orderTitle:
      "Acesse o menu pelo QR Code ou peça através dos nossos tablets — um sistema moderno que garante agilidade, autonomia e uma experiência sem interrupções.",
    linkLocation: "Ver localização",
    menuKicker: "Destaques",
    menuTitle: "Sushi, ramen e muito mais.",
    sushiTitle: "Peças preparadas na hora",
    sushiText: "Combinações frescas, textura e apresentação cuidada.",
    ramenTitle: "Ramen com variados toppings",
    ramenText: "Ramen para almoço ou jantar, com uma mesa completa.",
    experienceKicker: "Experiência",
    experienceTitle: "Desfrute do nosso espaço aconchegante.",
    experienceText:
      "Decorado à maneira, com menu totalmente interativo e variado, sem precisar sair da mesa para nada. Não é apenas para quem come sushi: é para quem gosta de ter uma refeição digna de aplausos.",
    galleryKicker: "Ambiente",
    galleryTitle: "Detalhes do espaço",
    galleryText: "Sala, bar e detalhes do restaurante em movimento.",
    sliderCaption: "Ambiente acolhedor, mesa completa e serviço atento.",
    bullet1: "Almoço: 12:00–14:30",
    bullet2: "Jantar: 19:00–22:30",
    bullet3: "Encerrado à terça-feira",
    reservationKicker: "Reservas",
    reservationTitle: "A forma mais rápida é ligar.",
    reservationText:
      "Para reservar mesa, contacte diretamente o restaurante. Também pode enviar um pedido por email através do formulário.",
    reservationFormCta: "Preencher pedido",
    formName: "Nome",
    formPhone: "Telefone",
    formGuests: "Nº de pessoas",
    formDate: "Data",
    formTime: "Hora",
    formNotes: "Observações",
    formSubmit: "Enviar pedido",
    contactKicker: "Contacto",
    contactTitle: "Bela Ria Sushi e Ramen",
    labelAddress: "Endereço",
    labelPhone: "Telefone",
    ctaMap: "Ver localização",
    ctaReview: "Avaliar no Google",
    reviewKicker: "Avaliações",
    reviewTitle: "Gostou da experiência?",
    reviewText: "A sua opinião ajuda outras pessoas a descobrir o Bela Ria.",
    footerTag: "Refined All You Can Eat",
    mobileCall: "Ligue e Reserve: 964 000 000"
  },
  en: {
    navConcept: "Concept",
    navMenu: "Menu",
    navReservations: "Reservations",
    navContact: "Contact",
    ctaCallShort: "Call",
    newBadge: "New restaurant in Olhão",
    tagline: "Refined All You Can Eat",
    heroText: "Sushi, ramen and bar in a refined setting in Olhão.",
    ctaReserve: "Reserve now",
    addressShort: "Av. D. João VI 177, Olhão",
    hoursShort: "Lunch 12:00–14:30 · Dinner 19:00–22:30",
    conceptKicker: "Concept",
    conceptTitle: "Sushi and ramen service designed for an unhurried banquet.",
    conceptText:
      "A Refined All You Can Eat experience for couples, families, visitors and locals. The bar serves Asian, Portuguese and international drinks to pair with the table.",
    orderKicker: "Order your way",
    orderTitle:
      "Access the menu by QR Code or order through our tablets — a modern system that keeps service fast, autonomous and uninterrupted.",
    linkLocation: "View location",
    menuKicker: "Highlights",
    menuTitle: "Sushi, ramen and many more.",
    sushiTitle: "Freshly prepared pieces",
    sushiText: "Fresh combinations, texture and refined presentation.",
    ramenTitle: "Ramen with varied toppings",
    ramenText: "Ramen for lunch or dinner, served as part of a complete table.",
    experienceKicker: "Experience",
    experienceTitle: "Enjoy our warm and welcoming space.",
    experienceText:
      "Designed with care, with a fully interactive and varied menu, so you do not need to leave the table. It is not only for sushi lovers: it is for anyone who enjoys a meal worthy of applause.",
    galleryKicker: "Atmosphere",
    galleryTitle: "Details of the space",
    galleryText: "Dining room, bar and restaurant details in motion.",
    sliderCaption: "A welcoming atmosphere, complete table service and attentive detail.",
    bullet1: "Lunch: 12:00–14:30",
    bullet2: "Dinner: 19:00–22:30",
    bullet3: "Closed on Tuesdays",
    reservationKicker: "Reservations",
    reservationTitle: "The fastest way is to call.",
    reservationText:
      "To reserve a table, contact the restaurant directly. You can also send a request by email using the form.",
    reservationFormCta: "Fill request",
    formName: "Name",
    formPhone: "Phone",
    formGuests: "Number of guests",
    formDate: "Date",
    formTime: "Time",
    formNotes: "Notes",
    formSubmit: "Send request",
    contactKicker: "Contact",
    contactTitle: "Bela Ria Sushi e Ramen",
    labelAddress: "Address",
    labelPhone: "Phone",
    ctaMap: "View location",
    ctaReview: "Review on Google",
    reviewKicker: "Reviews",
    reviewTitle: "Enjoyed the experience?",
    reviewText: "Your review helps other people discover Bela Ria.",
    footerTag: "Refined All You Can Eat",
    mobileCall: "Call and reserve: 964 000 000"
  }
};

const html = document.documentElement;
const languageButtons = document.querySelectorAll(".lang-btn");
const translatable = document.querySelectorAll("[data-i18n]");
const form = document.querySelector("#booking-form");
const revealItems = document.querySelectorAll(".reveal");
const hero = document.querySelector(".hero");
const mobileCta = document.querySelector(".mobile-cta");
const landscapeSlides = document.querySelectorAll(".landscape-slide");
const conceptSlides = document.querySelectorAll(".concept-slide");
const conceptSideSlides = document.querySelectorAll(".concept-side-slide");

function setLanguage(lang) {
  html.lang = lang;

  translatable.forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[lang][key]) {
      element.textContent = translations[lang][key];
    }
  });

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const subject = encodeURIComponent("Pedido de reserva - Bela Ria Sushi e Ramen");
    const body = encodeURIComponent(
      [
        `Nome: ${data.get("name")}`,
        `Telefone: ${data.get("phone")}`,
        `Nº de pessoas: ${data.get("guests")}`,
        `Data: ${data.get("date")}`,
        `Hora: ${data.get("time")}`,
        `Observações: ${data.get("notes") || ""}`
      ].join("\n")
    );

    window.location.href = `mailto:reservas.belaria@gmail.com?subject=${subject}&body=${body}`;

    // Backend futuro:
    // fetch("/api/reservas", { method: "POST", body: JSON.stringify(Object.fromEntries(data)) })
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  },
  { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
);

revealItems.forEach((item) => observer.observe(item));

if (hero && mobileCta) {
  const mobileCtaObserver = new IntersectionObserver(
    ([entry]) => {
      mobileCta.classList.toggle("is-visible", !entry.isIntersecting);
    },
    {
      threshold: 0.02
    }
  );

  mobileCtaObserver.observe(hero);
}

if (landscapeSlides.length) {
  let currentSlide = 0;

  setInterval(() => {
    landscapeSlides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % landscapeSlides.length;
    landscapeSlides[currentSlide].classList.add("is-active");
  }, 4000);
}

if (conceptSlides.length) {
  let currentConceptSlide = 0;

  setInterval(() => {
    conceptSlides[currentConceptSlide].classList.remove("is-active");
    currentConceptSlide = (currentConceptSlide + 1) % conceptSlides.length;
    conceptSlides[currentConceptSlide].classList.add("is-active");
  }, 6000);
}

if (conceptSideSlides.length) {
  let currentConceptSideSlide = 0;

  setInterval(() => {
    conceptSideSlides[currentConceptSideSlide].classList.remove("is-active");
    currentConceptSideSlide = (currentConceptSideSlide + 1) % conceptSideSlides.length;
    conceptSideSlides[currentConceptSideSlide].classList.add("is-active");
  }, 6000);
}
