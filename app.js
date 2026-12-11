const FILMS = [
  {
    id: "4A15pCiJDBc",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "He Invited His Barren Ex-Wife to His Wedding … She Arrived With a Billionaire and Triplets!",
    thumb: "assets/thumbnails/kaddarar_rayuwa_wedding_arrival_thumb.jpg",
    date: "Nov 2026",
    views: "1.5K+ views",
  },
  {
    id: "EpyuVkoJWOU",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "He Threw His Poor Wife Out in the Rain — He Never Knew She Was the Billionaire's Daughter",
    thumb: "https://i.ytimg.com/vi/EpyuVkoJWOU/hqdefault.jpg",
    date: "Jun 2026",
    views: "17K+ views",
  },
  {
    id: "lZQ-_bdqUxY",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "A Rich Man Married the Poor Maid to Humiliate His Family — Nobody Expected What She Would Become",
    thumb: "https://i.ytimg.com/vi/lZQ-_bdqUxY/hqdefault.jpg",
    date: "Jul 2026",
    views: "11.5K+ views",
  },
  {
    id: "4hLUhQq_Jng",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "She Married My Father to Steal Our Lekki House — The Little Girl Was Recording",
    thumb: "https://i.ytimg.com/vi/4hLUhQq_Jng/hqdefault.jpg",
    date: "Jul 2026",
    views: "7.1K+ views",
  },
  {
    id: "aLtZFtKZI_o",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "BILLIONAIRE'S SON Pretends to Be a Beggar — Only One Food Seller Helped Him!",
    thumb: "https://i.ytimg.com/vi/aLtZFtKZI_o/hqdefault.jpg",
    date: "Dec 2026",
    views: "1.7K+ views",
  },
  {
    id: "NlGdPIkdGI4",
    channel: "baobab",
    channelLabel: "The Talking Baoba",
    title: "The Poor Repair Woman Who Found ₦20 Million in Her Shop: What She Did Will Shock You.",
    thumb: "https://i.ytimg.com/vi/NlGdPIkdGI4/hqdefault.jpg",
    date: "Nov 2026",
    views: "Featured",
  },
  {
    id: "guzvH9nEfnU",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "Never Break a Promise at the Village Crossroads — Or the River Spirit Will Claim Your Voice",
    thumb: "https://i.ytimg.com/vi/guzvH9nEfnU/hqdefault.jpg",
    date: "Nov 2026",
    views: "Folklore",
  },
  {
    id: "L2iIlxI58Bk",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "A Billionaire Blinded Her Father and Stole His Land… He Never Knew Who His Daughter Would Become!",
    thumb: "https://i.ytimg.com/vi/L2iIlxI58Bk/hqdefault.jpg",
    date: "Nov 2026",
    views: "Drama",
  },
  {
    id: "Tdumqbcl1xk",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "SHE THOUGHT HER HUSBAND WAS CHEATING… BUT HIS SECRET CHANGED EVERYTHING!",
    thumb: "https://i.ytimg.com/vi/Tdumqbcl1xk/hqdefault.jpg",
    date: "Nov 2026",
    views: "Drama",
  },
  {
    id: "yodo4N0Kx3k",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "Technically Single 💛 Amara is tired of guessing what she means to Darian",
    thumb: "https://i.ytimg.com/vi/yodo4N0Kx3k/hqdefault.jpg",
    date: "Oct 2026",
    views: "1.2K+ views",
  },
  {
    id: "O6ct7MMi5RU",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "My Dog Defended Himself In Court 😹 Chops On Trial",
    thumb: "https://i.ytimg.com/vi/O6ct7MMi5RU/hqdefault.jpg",
    date: "Oct 2026",
    views: "1.2K+ views",
  },
  {
    id: "3gqXEbCt1AY",
    channel: "moonlight",
    channelLabel: "Moonlight Folktales",
    title: "Bad dog — Character Short",
    thumb: "https://i.ytimg.com/vi/3gqXEbCt1AY/hqdefault.jpg",
    date: "Nov 2026",
    views: "4.9K+ views",
  },
];

const filmsGrid = document.getElementById("filmsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const videoModal = document.getElementById("videoModal");
const videoFrame = document.getElementById("videoFrame");
const modalTitle = document.getElementById("modalTitle");
const modalYoutubeLink = document.getElementById("modalYoutubeLink");
const lightboxModal = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const toastEl = document.getElementById("toast");

function renderFilms(filter = "all") {
  const list = filter === "all" ? FILMS : FILMS.filter((f) => f.channel === filter);
  filmsGrid.innerHTML = "";
  for (const film of list) {
    const card = document.createElement("article");
    card.className = "film-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Play ${film.title}`);
    card.innerHTML = `
      <div class="film-thumb">
        <img src="${film.thumb}" alt="${film.title.replace(/"/g, "&quot;")}" loading="lazy" />
        <div class="film-play"><span>&#9654;</span></div>
        <span class="film-badge">${film.channelLabel}</span>
      </div>
      <div class="film-body">
        <h3 class="film-title">${film.title}</h3>
        <div class="film-meta">
          <span>${film.date}</span>
          <span>${film.views}</span>
        </div>
      </div>
    `;
    const open = () => openVideoModal(film.id, film.title);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
    filmsGrid.appendChild(card);
  }
}

function setFilter(filter) {
  filterButtons.forEach((btn) => {
    const active = btn.dataset.filter === filter;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  renderFilms(filter);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => setFilter(btn.dataset.filter));
});

document.querySelectorAll(".filter-jump").forEach((btn) => {
  btn.addEventListener("click", () => {
    setFilter(btn.dataset.filter);
    document.getElementById("films").scrollIntoView({ behavior: "smooth" });
  });
});

function openVideoModal(videoId, title) {
  modalTitle.textContent = title;
  videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  modalYoutubeLink.href = `https://www.youtube.com/watch?v=${videoId}`;
  videoModal.classList.add("open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeVideoModal() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  videoFrame.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-close-modal]").forEach((el) => {
  el.addEventListener("click", closeVideoModal);
});

document.querySelectorAll(".watch-kaddarar").forEach((btn) => {
  btn.addEventListener("click", () => {
    openVideoModal(btn.dataset.videoId, btn.dataset.title);
  });
});

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxImg.alt = caption || "";
  lightboxCaption.textContent = caption || "";
  lightboxModal.classList.add("open");
  lightboxModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightboxModal.classList.remove("open");
  lightboxModal.setAttribute("aria-hidden", "true");
  lightboxImg.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-lightbox]").forEach((el) => {
  el.addEventListener("click", () => openLightbox(el.dataset.lightbox, el.dataset.caption));
});

document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
  el.addEventListener("click", closeLightbox);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (videoModal.classList.contains("open")) closeVideoModal();
    if (lightboxModal.classList.contains("open")) closeLightbox();
  }
});

const copyBtn = document.getElementById("copyEmailBtn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  });
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
renderFilms("all");
