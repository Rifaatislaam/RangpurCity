// ===== এখানে নিজের তথ্য বসান =====
const ACCESS_KEY = "6d65c28a-b1a0-42aa-ad75-5796057cde16"; // web3forms.com থেকে পাওয়া key
const LINKS = {
  github: "https://github.com/Rifaatislaam",
  email: "mdrifaatislaam@gmail.com", // যেমন: "mailto:name@example.com"
  whatsapp: "", // যেমন: "https://wa.me/8801XXXXXXXXX"
  messenger: "", // যেমন: "https://m.me/username"
};

// যেগুলোর লিংক নেই সেগুলো দেখাবে না
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) a.href = url;
  else a.remove();
});

const menu = document.querySelector("#icon-menu");
menu.addEventListener("click", () => {
  const open = document.querySelector(".navigation").classList.toggle("open");
  menu.classList.toggle("bx-x", open);
  menu.classList.toggle("bx-menu", !open);
  menu.setAttribute("aria-expanded", open);
});

const form = document.querySelector("#contact-form");
const statusText = document.querySelector("#status");
const button = form.querySelector(".send");

function show(text, type) {
  statusText.textContent = text;
  statusText.className = type;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!ACCESS_KEY) return show("ফর্মটি এখনো চালু হয়নি।", "error");

  button.disabled = true;
  button.classList.add("loading");
  show("পাঠানো হচ্ছে...", "");

  const data = new FormData(form);
  data.append("access_key", ACCESS_KEY);
  data.append("subject", "রংপুর সিটি: নতুন বার্তা");

  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: data,
    });
    const result = await res.json();
    if (!result.success) throw new Error(result.message);
    form.reset();
    show("ধন্যবাদ! আপনার বার্তা পাঠানো হয়েছে।", "ok");
  } catch {
    show("বার্তা পাঠানো যায়নি। একটু পরে আবার চেষ্টা করুন।", "error");
  } finally {
    button.disabled = false;
    button.classList.remove("loading");
  }
});
