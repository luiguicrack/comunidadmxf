const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

const next = document.querySelector(".next");
const prev = document.querySelector(".prev");

let index = 0;

function showSlide(i) {
  slides.forEach((slide) => slide.classList.remove("active"));

  dots.forEach((dot) => dot.classList.remove("active"));

  slides[i].classList.add("active");

  dots[i].classList.add("active");
}

function nextSlide() {
  index++;

  if (index >= slides.length) {
    index = 0;
  }

  showSlide(index);
}

function prevSlide() {
  index--;

  if (index < 0) {
    index = slides.length - 1;
  }

  showSlide(index);
}

next.addEventListener("click", nextSlide);

prev.addEventListener("click", prevSlide);

dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    index = i;

    showSlide(index);
  });
});

setInterval(nextSlide, 5000);

const buttons = document.querySelectorAll(".tab-btn");
const contents = document.querySelectorAll(".tab-content");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((btn) => btn.classList.remove("active"));
    contents.forEach((content) => content.classList.remove("active"));

    button.classList.add("active");

    document.getElementById(button.dataset.tab).classList.add("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const years = document.querySelectorAll(".year");
  const contents = document.querySelectorAll(".timeline-content");

  const previousButton = document.querySelector(".prev-year");
  const nextButton = document.querySelector(".next-year");

  const selectedYear = document.getElementById("selectedYear");

  let currentIndex = 3;

  function showYear(index) {
    if (index < 0) {
      index = years.length - 1;
    }

    if (index >= years.length) {
      index = 0;
    }

    currentIndex = index;

    const yearValue = years[index].dataset.year;

    /* ACTUALIZAR AÑO */

    selectedYear.textContent = yearValue;

    /* ACTUALIZAR PUNTO */

    years.forEach((year) => {
      year.classList.remove("active");
    });

    years[index].classList.add("active");

    /* ACTUALIZAR CONTENIDO */

    contents.forEach((content) => {
      content.classList.remove("active");
    });

    const activeContent = document.querySelector(
      `.timeline-content[data-content="${yearValue}"]`,
    );

    if (activeContent) {
      activeContent.classList.add("active");
    }

    /* CENTRAR EL AÑO EN CELULAR */

    years[index].scrollIntoView({
      behavior: "smooth",

      block: "nearest",

      inline: "center",
    });
  }

  /*====================================
            CLICK EN AÑO
    ====================================*/

  years.forEach((year, index) => {
    year.addEventListener("click", () => {
      showYear(index);
    });
  });

  /*====================================
            BOTON ANTERIOR
    ====================================*/

  previousButton.addEventListener("click", () => {
    showYear(currentIndex - 1);
  });

  /*====================================
            BOTON SIGUIENTE
    ====================================*/

  nextButton.addEventListener("click", () => {
    showYear(currentIndex + 1);
  });

  /*====================================
            TECLADO
    ====================================*/

  document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      showYear(currentIndex - 1);
    }

    if (event.key === "ArrowRight") {
      showYear(currentIndex + 1);
    }
  });

  /*====================================
            INICIAR EN 2022
    ====================================*/

  showYear(currentIndex);
});

/*====================================
        RECONOCIMIENTOS
=====================================*/

document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("recTrack");

  if (!track) return;

  const prev = document.getElementById("recPrev");
  const next = document.getElementById("recNext");

  const originals = [...track.children];

  function visibleCards() {
    if (window.innerWidth <= 768) return 1;

    if (window.innerWidth <= 992) return 2;

    return 3;
  }

  let visibles = visibleCards();

  originals.slice(-visibles).forEach((card) => {
    track.prepend(card.cloneNode(true));
  });

  originals.slice(0, visibles).forEach((card) => {
    track.append(card.cloneNode(true));
  });

  let current = visibles;

  function move(animation = true) {
    const card = track.children[0];

    const style = getComputedStyle(track);

    const gap = parseFloat(style.columnGap || style.gap) || 0;

    const width = card.getBoundingClientRect().width;

    track.style.transition = animation ? "transform .5s ease" : "none";

    track.style.transform = `translateX(-${current * (width + gap)}px)`;
  }

  move(false);

  next.onclick = () => {
    current++;

    move();
  };

  prev.onclick = () => {
    current--;

    move();
  };

  track.addEventListener("transitionend", () => {
    const total = originals.length;

    if (current >= total + visibles) {
      current = visibles;

      move(false);
    }

    if (current < visibles) {
      current = total + visibles - 1;

      move(false);
    }
  });

  window.addEventListener("resize", () => {
    visibles = visibleCards();

    move(false);
  });

  let auto = setInterval(() => {
    next.click();
  }, 4000);

  const slider = document.querySelector(".reconocimientos-slider");

  slider.addEventListener("mouseenter", () => clearInterval(auto));

  slider.addEventListener("mouseleave", () => {
    auto = setInterval(() => next.click(), 4000);
  });
});
