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

// Intro: aim both spotlights at the logo, then close the iris once they land
const intro = document.querySelector(".intro");
const INTRO_LENGTH = 2900;

function aimSpotlights() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  // Angle from each bottom-corner pivot to the screen center, clockwise from straight up
  const left = (Math.atan2(width * 0.5 - width * 0.08, height * 0.5) * 180) / Math.PI;
  intro.style.setProperty("--end-left", `${left}deg`);
  intro.style.setProperty("--end-right", `${-left}deg`);
}

function endIntro() {
  document.body.classList.remove("is-loading");
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  endIntro();
} else {
  aimSpotlights();
  const start = performance.now();
  window.addEventListener("load", () => {
    setTimeout(endIntro, Math.max(0, INTRO_LENGTH - (performance.now() - start)));
  });
  // Safety net in case a slow asset holds up the load event
  setTimeout(endIntro, INTRO_LENGTH + 1500);
}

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

// Spotlight follows the cursor in the header (mouse only)
const header = document.querySelector("header");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  header.addEventListener("pointermove", (event) => {
    const box = header.getBoundingClientRect();
    header.style.setProperty("--x", `${event.clientX - box.left}px`);
    header.style.setProperty("--y", `${event.clientY - box.top}px`);
  });
}

// Twitch player loads only when asked, so the page stays fast
function loadStream() {
  const player = document.getElementById("stream-player");
  const parent = window.location.hostname || "localhost";
  player.innerHTML = `<iframe src="https://player.twitch.tv/?channel=vigi&parent=${parent}&autoplay=true" allowfullscreen title="Vigi live on Twitch"></iframe>`;
}

document.getElementById("year").textContent = new Date().getFullYear();
