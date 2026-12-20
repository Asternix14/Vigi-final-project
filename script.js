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

// Intro flash: lift it as soon as the page is ready
window.addEventListener("load", () => {
  setTimeout(() => document.body.classList.remove("is-loading"), 350);
});
// Safety net in case a slow asset holds up the load event
setTimeout(() => document.body.classList.remove("is-loading"), 2000);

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
