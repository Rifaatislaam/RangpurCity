// মোবাইল মেনু খোলা ও বন্ধ করা
const menuButton = document.getElementById("icon-menu");
const navigation = document.querySelector(".navigation");

function setMenu(open) {
  navigation.classList.toggle("open", open);
  menuButton.classList.toggle("bx-x", open);
  menuButton.classList.toggle("bx-menu", !open);
  menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => {
  setMenu(!navigation.classList.contains("open"));
});

// লিংকে ক্লিক করলে মেনু বন্ধ হবে
navigation.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
