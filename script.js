const menuOpenBtn = document.querySelector(".menu-btn");
const menuCloseBtn = document.querySelector(".menu-close-btn");
const menuEl = document.querySelector(".nav");

const toggleMenu = () => {
  menuEl.classList.toggle("active");
};

menuOpenBtn.addEventListener("click", toggleMenu);
menuCloseBtn.addEventListener("click", toggleMenu);
