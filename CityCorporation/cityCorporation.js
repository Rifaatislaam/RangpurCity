// ===== গ্যালারি স্লাইডার =====
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const slider = document.querySelector(".slider");
const images = document.querySelectorAll(".image");

let current = 0;

function showSlide(index) {
  current = (index + images.length) % images.length;
  slider.style.transform = `translateX(-${current * 100}%)`;
}

right.addEventListener("click", () => showSlide(current + 1));
left.addEventListener("click", () => showSlide(current - 1));

// ===== মোবাইল মেনু =====
const menuButton = document.getElementById("icon-menu");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.classList.toggle("bx-x", open);
  menuButton.classList.toggle("bx-menu", !open);
  menuButton.setAttribute("aria-expanded", open);
});
