// ===== গানের ভিডিও =====
// video: "" এর ভিতরে YouTube link অথবা নিজের ফাইলের path দিন, যেমন "../Video/gan1.mp4"
const songs = [
  {
    name: "ওকি গাড়িয়াল ভাই",
    video: "https://youtu.be/KLBNjKRG_H0?si=h09LkHiatoG7lNZ6",
  },
  {
    name: "কি ও কাজল ভোমরা",
    video: "https://youtu.be/X_l4mjQT9BY?si=rKNXIyIjVSsXHBJw",
  },
  {
    name: "তোরসা নদীর ধারে ধারে",
    video: "https://youtu.be/dZGhlimhqpA?si=DmOctsWm_wcZ20uC",
  },
  {
    name: "নাইওর ছাড়িয়া যেও মোর বন্ধু",
    video: "https://youtu.be/AMGmwI1wXhA?si=GQt6hn4knVUUTaHn",
  },
  {
    name: "নদী না যাই ওরে বৈদ",
    video: "https://youtu.be/uaXIre3yAnY?si=d2-7-CH3rZ52RS8X",
  },
  {
    name: "ফাঁন্দে পড়িয়া বগা কান্দে রে",
    video: "https://youtu.be/9Artw7Vk8ts?si=XZTfi-kuu4tEe7vU",
  },
];

const player = document.querySelector("#player");
const songList = document.querySelector("#songs");
const videoId = (url) =>
  (url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/) || [])[1];

songs.forEach((song) => {
  const button = document.createElement("button");
  button.type = "button";
  button.innerHTML = `<i class="fa-solid fa-circle-play"></i> ${song.name}`;
  button.addEventListener("click", () => {
    [...songList.children].forEach((b) =>
      b.classList.toggle("playing", b === button),
    );
    const id = videoId(song.video);
    player.innerHTML = /\.(mp4|webm|mp3|m4a)$/i.test(song.video)
      ? `<video src="${song.video}" controls autoplay playsinline></video>`
      : id
        ? `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1" title="${song.name}" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`
        : `<p>এই গানের ভিডিও এখনো যোগ করা হয়নি।<br><a target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(song.name + " ভাওয়াইয়া")}">YouTube এ খুঁজে দেখুন</a></p>`;
    player.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  songList.append(button);
});

// ===== scroll করলে অংশগুলো ভেসে উঠবে =====
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("show");
      observer.unobserve(e.target);
    });
  });
  document
    .querySelectorAll(".hisHeading, .context, .context1")
    .forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
}
