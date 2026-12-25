// Mobile menu
function openMenu() {
  document.body.classList.add("menu--open");
}

function closeMenu() {
  document.body.classList.remove("menu--open");
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

// Holiday theme on/off, remembered for the next visit
const holidayButton = document.querySelector(".btn__holiday");

function syncHoliday() {
  const on = document.documentElement.classList.contains("holiday");
  holidayButton.setAttribute("aria-pressed", String(on));
}

function toggleHoliday() {
  const on = document.documentElement.classList.toggle("holiday");
  try {
    localStorage.setItem("holiday", on ? "on" : "off");
  } catch (error) {}
  syncHoliday();
}

syncHoliday();

// Scroll reveal
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Nav background and scroll progress bar
const progressBar = document.querySelector(".progress__bar");

function onScroll() {
  const scrolled = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  document.body.classList.toggle("is-scrolled", scrolled > 24);
  progressBar.style.transform = `scaleX(${height > 0 ? scrolled / height : 0})`;
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Spotlight follows the cursor in the header (mouse only), easing behind it for a smooth glide
const header = document.querySelector("header");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const target = { x: 0, y: 0 };
  const light = { x: 0, y: 0 };
  const litLogo = document.querySelector(".emblem__img--lit");
  let frame = null;

  function glide() {
    light.x += (target.x - light.x) * 0.18;
    light.y += (target.y - light.y) * 0.18;
    header.style.setProperty("--x", `${light.x}px`);
    header.style.setProperty("--y", `${light.y}px`);
    // Same spot, measured from the logo's corner, so only that part of it lights up
    const box = header.getBoundingClientRect();
    const logo = litLogo.getBoundingClientRect();
    litLogo.style.setProperty("--lx", `${light.x + box.left - logo.left}px`);
    litLogo.style.setProperty("--ly", `${light.y + box.top - logo.top}px`);
    // Keep running while lit: the logo floats and the page can scroll under a still cursor
    frame = header.classList.contains("is-lit") ? requestAnimationFrame(glide) : null;
  }

  header.addEventListener("pointerenter", (event) => {
    const box = header.getBoundingClientRect();
    light.x = target.x = event.clientX - box.left;
    light.y = target.y = event.clientY - box.top;
    header.classList.add("is-lit");
    if (!frame) glide();
  });

  header.addEventListener("pointermove", (event) => {
    const box = header.getBoundingClientRect();
    target.x = event.clientX - box.left;
    target.y = event.clientY - box.top;
    if (!frame) frame = requestAnimationFrame(glide);
  });

  header.addEventListener("pointerleave", () => header.classList.remove("is-lit"));
}

// Twitch player loads only when asked, so the page stays fast
function loadStream() {
  const player = document.getElementById("stream-player");
  const parent = window.location.hostname || "localhost";
  player.innerHTML = `<iframe src="https://player.twitch.tv/?channel=vigi&parent=${parent}&autoplay=true" allowfullscreen title="Vigi live on Twitch"></iframe>`;
}

document.getElementById("year").textContent = new Date().getFullYear();
