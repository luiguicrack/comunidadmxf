/*==============================
    HERO ANIMATION
==============================*/

document.addEventListener("DOMContentLoaded", () => {
  const heroContent = document.querySelector(".hero-content");
  const heroImage = document.querySelector(".hero-image");
  const buttons = document.querySelectorAll(".btn");

  heroContent.style.opacity = "0";
  heroContent.style.transform = "translateX(-70px)";

  heroImage.style.opacity = "0";
  heroImage.style.transform = "translateX(70px)";

  setTimeout(() => {
    heroContent.style.transition = "1s";
    heroContent.style.opacity = "1";
    heroContent.style.transform = "translateX(0)";
  }, 200);

  setTimeout(() => {
    heroImage.style.transition = "1.2s";
    heroImage.style.opacity = "1";
    heroImage.style.transform = "translateX(0)";
  }, 500);

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      button.style.transform = "translateY(-5px) scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "translateY(0) scale(1)";
    });
  });
});
