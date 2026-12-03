/* =========================
   NAJWA PORTFOLIO — SCRIPTS
   ========================= */
document.documentElement.classList.remove("no-js");

// for smooth scrolling and scroll animations
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis;
if (!reduceMotion && window.Lenis) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
}

// for GSAP scroll reveal and parallax
if (!reduceMotion && window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  if (lenis) lenis.on("scroll", ScrollTrigger.update);
  gsap.utils.toArray(".reveal").forEach((item) => {
    gsap.to(item, { opacity: 1, y: 0, duration: 0.85, ease: "power2.out",
      scrollTrigger: { trigger: item, start: "top 88%", once: true } });
  });
  gsap.utils.toArray(".parallax-img").forEach((img) => {
    gsap.to(img, { yPercent: 10, ease: "none",
      scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
  });
  // for horizontal scrolling project cards
  const track = document.querySelector(".horizontal-track");
  if (track && window.innerWidth > 700) {
    gsap.to(track, { x: () => -(track.scrollWidth - window.innerWidth + 40), ease: "none",
      scrollTrigger: { trigger: ".horizontal-section", start: "top top+=82", end: () => "+=" + track.scrollWidth,
        pin: true, scrub: 1, invalidateOnRefresh: true } });
  }
}

// for typing animation on homepage
const typingTarget = document.getElementById("typing-text");
if (typingTarget) {
  const words = ["Software Engineering Student", "Creative Problem Solver", "UTeM Undergraduate"];
  let word = 0, letter = 0, deleting = false;
  function typeLoop() {
    const current = words[word];
    typingTarget.textContent = current.substring(0, letter);
    if (!deleting && letter < current.length) { letter++; setTimeout(typeLoop, 75); }
    else if (!deleting) { deleting = true; setTimeout(typeLoop, 1200); }
    else if (letter > 0) { letter--; setTimeout(typeLoop, 35); }
    else { deleting = false; word = (word + 1) % words.length; setTimeout(typeLoop, 250); }
  }
  typeLoop();
}

// for mobile navigation menu
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuButton && nav) menuButton.addEventListener("click", () => nav.classList.toggle("open"));

// for back to top button
const backTop = document.querySelector(".back-top");
function updateBackTop() {
  if (backTop) backTop.classList.toggle("visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateBackTop, { passive: true });
updateBackTop();
if (backTop) backTop.addEventListener("click", () => {
  if (lenis) lenis.scrollTo(0, { duration: 1.1 });
  else window.scrollTo({ top: 0, behavior: "smooth" });
});

// for page wipe transition
document.querySelectorAll('a[href$=".html"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (!target || target.startsWith("#") || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const wipe = document.querySelector(".page-wipe");
    if (wipe && window.gsap && !reduceMotion) {
      gsap.to(wipe, { scaleY: 1, transformOrigin: "bottom", duration: .45, ease: "power3.inOut",
        onComplete: () => window.location.href = target });
    } else window.location.href = target;
  });
});

// for rough notation highlights (if library is loaded)
if (window.RoughNotation) {
  document.querySelectorAll("[data-rough]").forEach((element) => {
    const annotation = RoughNotation.annotate(element, { type: "underline", color: "#e8a4ba", strokeWidth: 2, animationDuration: 900 });
    annotation.show();
  });
}

// for Vanta background on hero (optional, only when THREE and VANTA are loaded)
const hero = document.querySelector("#hero");
if (hero && window.VANTA && window.THREE && !reduceMotion) {
  try {
    VANTA.NET({ el: hero, THREE, color: 0xe8a4ba, backgroundColor: 0x111012,
      points: 5, maxDistance: 18, spacing: 20, showDots: false });
  } catch (error) { console.info("Vanta background skipped:", error); }
}

// for optional Lottie animation: add an element with id="lottie-mark" and set its path in HTML

// for dark and light mode
const themeToggle = document.getElementById("themeToggle");

// for saved theme
const savedTheme = localStorage.getItem("najwa-theme");

// for default theme
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// for toggle button
function updateThemeButton() {
    if (!themeToggle) return;

    themeToggle.textContent =
        document.body.classList.contains("light-mode")
        ? "☾"
        : "☀";
}

// for switching theme
if (themeToggle) {
    updateThemeButton();

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-mode");

        // for saving selected theme
        const currentTheme =
            document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

        localStorage.setItem("najwa-theme", currentTheme);

        updateThemeButton();
    });
}


