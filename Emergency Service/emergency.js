// ===== ডেটা: নতুন নম্বর যোগ করতে শুধু এখানে একটি লাইন দিন =====
// [নাম, নম্বর, বিভাগ, বিবরণ, ছবি]
const P = "../Photo/";
const contacts = [
  [
    "জাতীয় জরুরি সেবা",
    "999",
    "জরুরি",
    "পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স",
    "999.png",
  ],
  [
    "ফায়ার সার্ভিস ও সিভিল ডিফেন্স",
    "102",
    "জরুরি",
    "আগুন ও উদ্ধার",
    "102.jpeg",
  ],
  [
    "ফায়ার সার্ভিস (রংপুর সদর)",
    "0521-65224",
    "জরুরি",
    "স্থানীয় স্টেশন",
    "Fire Service.png",
  ],
  [
    "রংপুর মেট্রোপলিটন পুলিশ",
    "0521-61639",
    "জরুরি",
    "কন্ট্রোল রুম",
    "Rangpur Metropolitan Police.png",
  ],
  ["দুর্যোগের আগাম বার্তা", "1090", "জরুরি", "বন্যা ও আবহাওয়া সতর্কতা"],
  [
    "রংপুর মেডিকেল কলেজ হাসপাতাল",
    "+880 1701-248120",
    "স্বাস্থ্য",
    "হাসপাতাল",
    "Ambulance.png",
  ],
  [
    "স্বাস্থ্য বাতায়ন",
    "16263",
    "স্বাস্থ্য",
    "ডাক্তারের পরামর্শ ও অ্যাম্বুলেন্স তথ্য",
  ],
  [
    "নারী ও শিশু নির্যাতন প্রতিরোধ",
    "109",
    "সুরক্ষা",
    "আইনি পরামর্শ ও সহায়তা",
    "109.png",
  ],
  [
    "চাইল্ড হেল্পলাইন",
    "1098",
    "সুরক্ষা",
    "শিশু সহিংসতা বা শোষণের শিকার হলে",
    "1098.png",
  ],
  ["সরকারি আইন সহায়তা", "16430", "সুরক্ষা", "বিনামূল্যে আইনি পরামর্শ"],
  ["দুর্নীতি দমন কমিশন", "106", "সুরক্ষা", "দুর্নীতির তথ্য জানান", "106.png"],
  [
    "মাদকদ্রব্য নিয়ন্ত্রণ অধিদপ্তর",
    "01908-888888",
    "সুরক্ষা",
    "মাদক সংক্রান্ত তথ্য",
    "Department of Narcotics Control.svg",
  ],
  ["সরকারি তথ্য ও সেবা", "333", "সরকারি সেবা", "নাগরিক তথ্য সেবা", "333.png"],
  [
    "রংপুর সিটি কর্পোরেশন",
    "0521-65186",
    "সরকারি সেবা",
    "তথ্য সেবা (অফিস)",
    "Rangpur_City_Corporation.svg",
  ],
  [
    "ভোক্তা অধিকার অধিদপ্তর",
    "16121",
    "সরকারি সেবা",
    "ভোক্তা অভিযোগ",
    "Directorate of National Consumers' Right Protection.jpg",
  ],
  [
    "ভোক্তা অধিকার (রংপুর)",
    "01318-396988",
    "সরকারি সেবা",
    "হটলাইন",
    "Directorate of National Consumers' Right Protection.jpg",
  ],
  ["জাতীয় পরিচয়পত্র", "105", "সরকারি সেবা", "NID তথ্য"],
  ["ভূমি সেবা", "16122", "সরকারি সেবা", "জমি সংক্রান্ত সেবা"],
  [
    "কৃষি কল সেন্টার",
    "16123",
    "সরকারি সেবা",
    "কৃষি, মৎস্য ও প্রাণিসম্পদ পরামর্শ",
  ],
  ["নেসকো (বিদ্যুৎ)", "16603", "নাগরিক সেবা", "বিদ্যুৎ অভিযোগ", "NESCO.png"],
  [
    "রংপুর রেলওয়ে স্টেশন",
    "0521-63006",
    "নাগরিক সেবা",
    "ট্রেনের তথ্য",
    "Bangladesh_Railway.svg.png",
  ],
  ["রেলওয়ে কল সেন্টার", "131", "নাগরিক সেবা", "ট্রেন ও টিকিট"],
  [
    "প্রধান ডাকঘর",
    "0521-63058",
    "নাগরিক সেবা",
    "পোস্ট অফিস",
    "Post-office-logo.png",
  ],
  [
    "আবহাওয়া অফিস",
    "0521-63415",
    "নাগরিক সেবা",
    "আবহাওয়ার তথ্য",
    "Bangladesh Meteorological Department.jpg",
  ],
  [
    "বিটিভি রংপুর",
    "0521-63094",
    "নাগরিক সেবা",
    "টেলিভিশন কেন্দ্র",
    "BTV Rangpur.png",
  ],
  [
    "রংপুর বেতার",
    "0521-63647",
    "নাগরিক সেবা",
    "বেতার কেন্দ্র",
    "Rangpur Radio.png",
  ],
];

const $ = (s) => document.querySelector(s);
const list = $("#list"),
  search = $("#search"),
  chips = $("#chips");
let category = "সব";

// বাংলা অঙ্ক লিখেও যেন খোঁজা যায়
const normalize = (t) =>
  t
    .toLowerCase()
    .replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/-/g, "");

function render() {
  const q = normalize(search.value.trim());
  const found = contacts.filter(
    ([name, num, cat, info]) =>
      (category === "সব" || cat === category) &&
      normalize(`${name} ${num} ${cat} ${info}`).includes(q),
  );

  list.innerHTML = found
    .map(
      ([name, num, , info, img]) => `
    <li class="card">
      <span class="pic"><i class="fa-solid fa-phone-volume"></i>
        ${img ? `<img src="${P + img}" alt="" onerror="this.remove()">` : ""}</span>
      <div class="info"><h3>${name}</h3><p>${info}</p><strong>${num}</strong></div>
      <div class="actions">
        <a href="tel:${num.replace(/[^+\d]/g, "")}" aria-label="${name} এ কল করুন"><i class="fa-solid fa-phone"></i></a>
        <button type="button" data-copy="${num}" aria-label="নম্বর কপি করুন"><i class="fa-regular fa-copy"></i></button>
      </div>
    </li>`,
    )
    .join("");
  $("#empty").hidden = found.length > 0;
}

["সব", ...new Set(contacts.map((c) => c[2]))].forEach((c) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = c;
  b.setAttribute("aria-pressed", c === category);
  b.onclick = () => {
    category = c;
    [...chips.children].forEach((x) => x.setAttribute("aria-pressed", x === b));
    render();
  };
  chips.append(b);
});

search.addEventListener("input", render);

list.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  try {
    await navigator.clipboard.writeText(b.dataset.copy);
    b.innerHTML = '<i class="fa-solid fa-check"></i>';
  } catch {
    b.innerHTML = '<i class="fa-solid fa-xmark"></i>';
  }
  setTimeout(() => (b.innerHTML = '<i class="fa-regular fa-copy"></i>'), 1500);
});

$("#icon-menu").addEventListener("click", (e) => {
  const open = $(".navigation").classList.toggle("open");
  e.currentTarget.classList.toggle("bx-x", open);
  e.currentTarget.classList.toggle("bx-menu", !open);
});

render();
