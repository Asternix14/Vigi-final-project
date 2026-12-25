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
  const count = Math.min(80, Math.round(snow.width / 18));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * snow.width,
    y: Math.random() * snow.height,
    size: 1.5 + Math.random() * 2.5,
    speed: 14 + Math.random() * 22, // pixels per second
    sway: Math.random() * Math.PI * 2,
    alpha: 0.2 + Math.random() * 0.35,
  }));
}

// One soft-edged flake, drawn once and reused for all of them
const flakeImage = document.createElement("canvas");
flakeImage.width = flakeImage.height = 32;
const flakeContext = flakeImage.getContext("2d");
const softness = flakeContext.createRadialGradient(16, 16, 0, 16, 16, 16);
softness.addColorStop(0, "rgba(240, 248, 255, 1)");
softness.addColorStop(0.45, "rgba(240, 248, 255, 0.7)");
softness.addColorStop(1, "rgba(240, 248, 255, 0)");
flakeContext.fillStyle = softness;
flakeContext.fillRect(0, 0, 32, 32);

let lastTime = 0;

function drawSnow(time = 0) {
  // Seconds since the last frame, capped so flakes don't jump after a tab switch
  const step = lastTime && time ? Math.min((time - lastTime) / 1000, 0.05) : 0;
  lastTime = time;
  snowContext.clearRect(0, 0, snow.width, snow.height);
  flakes.forEach((flake) => {
    flake.y += flake.speed * step;
    if (flake.y > snow.height + 8) flake.y = -8;
    flake.sway += 0.5 * step;
    const x = flake.x + Math.sin(flake.sway) * 22;
    snowContext.globalAlpha = flake.alpha;
    snowContext.drawImage(flakeImage, x - flake.size, flake.y - flake.size, flake.size * 2, flake.size * 2);
  });
  // With reduced motion the flakes are drawn once and stay still
  snowFrame = calm.matches ? null : requestAnimationFrame(drawSnow);
}

function runSnow() {
  cancelAnimationFrame(snowFrame);
  if (!document.documentElement.classList.contains("holiday")) return;
  fillSnow();
  lastTime = 0;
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
