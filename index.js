const burgerBtn = document.getElementById("burger");
const menu = document.getElementById("menu");
const navItems = document.querySelectorAll("header nav ul li");

//Burger
burgerBtn.addEventListener("click", () => {
  menu.classList.toggle("active");
  burgerBtn.classList.toggle("active");
  if (menu.classList.contains("active")) {
    document.body.style.overflowY = "hidden";
  } else {
    document.body.style.overflowY = "";
  }
});

//Click nav-item
navItems.forEach(item => {
  item.addEventListener("click", () => {
    burgerBtn.classList.remove("active");
    menu.classList.remove("active");
    document.body.style.overflowY = "";
  });
});

//SLIDER
const slider = document.querySelector(".slider");

let scrollInterval = null;
const scrollSpeed = 50;
const scrollDelay = 20;

function startScroll(direction) {
  stopScroll();
  scrollInterval = setInterval(() => {
    slider.scrollLeft += direction * scrollSpeed;
    if (slider.scrollLeft <= 0) {
      slider.scroll = 0;
      stopScroll();
    } else if (slider.scrollLeft >= scrollWidth - slider.offsetWidth) {
      slider.scrollLeft = scrollWidth - slider.offsetWidth;
      stopScroll();
      ``;
    }
  }, scrollDelay);
}

function stopScroll() {
  if (scrollInterval) {
    clearInterval(scrollInterval);
    scrollInterval = null;
  }
}

slider.addEventListener("mousemove", e => {
  const rect = slider.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const width = rect.width;

  const leftZone = width * 0.3;
  const rightZone = width * 0.7;

  if (x < leftZone) {
    startScroll(-1);
  } else if (x > rightZone) {
    startScroll(1);
  } else {
    stopScroll();
  }
});

slider.addEventListener("mouseleave", stopScroll);

// Центрируем слайдер
window.addEventListener("load", () => {
  slider.scrollLeft = (slider.scrollWidth - slider.clientWidth) / 2;
});

//FAQ
const faqItems = document.querySelectorAll(".faq-item");
let activeIndex = localStorage.getItem("faqActiveIndex");
activeIndex = 0;

if (activeIndex !== null) {
  activeIndex = parseInt(activeIndex, 10);
} else {
  activeIndex = 0;
}

function updateAccordion() {
  faqItems.forEach((item, index) => {
    const answer = item.querySelector(".faq-answer");
    const plus = item.querySelector(".faq-plus");
    const minus = item.querySelector(".faq-minus");

    if (index === activeIndex) {
      item.classList.add("active");
      answer.style.display = "block";
      if (plus) plus.style.display = "none";
      if (minus) minus.style.display = "block";
    } else {
      item.classList.remove("active");
      answer.style.display = "none";
      if (plus) plus.style.display = "block";
      if (minus) minus.style.display = "none";
    }
  });
}

updateAccordion();

faqItems.forEach((item, index) => {
  item.querySelector(".faq-question").addEventListener("click", () => {
    if (activeIndex === index) {
      activeIndex = -1;
    } else {
      activeIndex = index;
    }
    localStorage.setItem("faqActiveIndex", activeIndex);
    updateAccordion();
  });
});

//Modals
const bookingBtns = document.querySelectorAll(".card-button");
const modalOverlay = document.querySelector(".modal-overlay");
const modalClose = document.querySelector(".modal-close");

// Открытие модалки
bookingBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden"; // блокируем скролл
  });
});

// Закрытие модалки по кнопке закрытия
modalClose.addEventListener("click", () => {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = "auto"; // включаем скролл
});

// Закрытие модалки по клику на оверлей
modalOverlay.addEventListener("click", e => {
  if (e.target === modalOverlay) {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});
