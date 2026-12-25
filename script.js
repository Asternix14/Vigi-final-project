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

// Falling snow, drawn only while the holiday theme is on
const snow = document.querySelector(".snow");
const snowContext = snow.getContext("2d");
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let flakes = [];
let snowFrame = null;

function fillSnow() {
  snow.width = window.innerWidth;
  snow.height = window.innerHeight;
  const count = Math.min(140, Math.round(snow.width / 10));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * snow.width,
    y: Math.random() * snow.height,
    size: 1 + Math.random() * 2.5,
    speed: 0.4 + Math.random() * 0.9,
    sway: Math.random() * Math.PI * 2,
  }));
}

function drawSnow() {
  snowContext.clearRect(0, 0, snow.width, snow.height);
  snowContext.fillStyle = "rgba(235, 245, 255, 0.8)";
  flakes.forEach((flake) => {
    flake.y = (flake.y + flake.speed) % snow.height;
    flake.sway += 0.01;
    snowContext.beginPath();
    snowContext.arc(flake.x + Math.sin(flake.sway) * 16, flake.y, flake.size, 0, Math.PI * 2);
    snowContext.fill();
  });
  // With reduced motion the flakes are drawn once and stay still
  snowFrame = calm.matches ? null : requestAnimationFrame(drawSnow);
}

function runSnow() {
  cancelAnimationFrame(snowFrame);
  if (!document.documentElement.classList.contains("holiday")) return;
  fillSnow();
  drawSnow();
}

window.addEventListener("resize", runSnow);

const lights = document.querySelector(".lights");
for (let i = 0; i < 120; i++) lights.appendChild(document.createElement("span"));

function toggleHoliday() {
  const on = document.documentElement.classList.toggle("holiday");
  try {
    localStorage.setItem("holiday", on ? "on" : "off");
  } catch (error) {}
  syncHoliday();
  runSnow();
}

syncHoliday();
runSnow();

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
