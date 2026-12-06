const pages = [...document.querySelectorAll(".page")];
const dots = [...document.querySelectorAll(".dot")];
const progress = document.getElementById("progressFill");
const counter = document.getElementById("pageCounter");
let current = 0;
let busy = false;

function showPage(index) {
  if (busy || index < 0 || index >= pages.length || index === current) return;
  busy = true;
  const oldPage = pages[current];
  const newPage = pages[index];
  oldPage.classList.remove("active");
  oldPage.classList.add("leaving");
  newPage.classList.add("active");
  current = index;
  dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  progress.style.width = `${((current + 1) / pages.length) * 100}%`;
  counter.textContent = `${String(current + 1).padStart(2,"0")} / ${String(pages.length).padStart(2,"0")}`;
  burstHearts();
  setTimeout(() => {
    oldPage.classList.remove("leaving");
    busy = false;
  }, 620);
}

document.querySelectorAll(".next-btn").forEach(btn => btn.addEventListener("click", () => showPage(current + 1)));
document.querySelectorAll(".prev-btn").forEach(btn => btn.addEventListener("click", () => showPage(current - 1)));
dots.forEach(dot => dot.addEventListener("click", () => showPage(Number(dot.dataset.go))));
document.getElementById("restartBtn").addEventListener("click", () => showPage(0));

// Floating hearts, sparkles and petals in the background.
const layer = document.getElementById("floatingLayer");
const symbols = ["♡","♥","✦","✧","✿","·"];
function makeFloat() {
  const el = document.createElement("span");
  el.className = "float";
  el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  el.style.left = `${Math.random() * 100}%`;
  el.style.fontSize = `${10 + Math.random() * 20}px`;
  el.style.setProperty("--drift", `${-70 + Math.random() * 140}px`);
  const duration = 8 + Math.random() * 9;
  el.style.animationDuration = `${duration}s`;
  layer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}
for (let i=0;i<18;i++) setTimeout(makeFloat, i * 350);
setInterval(makeFloat, 650);

function burstHearts() {
  const active = pages[current];
  for (let i=0;i<9;i++) {
    const heart = document.createElement("span");
    heart.className = "burst";
    heart.textContent = ["♡","♥","✦"][i % 3];
    heart.style.cssText = `position:absolute;z-index:5;left:${15+Math.random()*70}%;top:${30+Math.random()*45}%;color:#e58daa;font-size:${14+Math.random()*18}px;pointer-events:none;animation:burst 1s ease-out forwards`;
    active.appendChild(heart);
    setTimeout(() => heart.remove(), 1000);
  }
}
const burstStyle = document.createElement("style");
burstStyle.textContent = "@keyframes burst{0%{opacity:0;transform:translateY(15px) scale(.3)}25%{opacity:1}100%{opacity:0;transform:translateY(-75px) scale(1.5) rotate(25deg)}}";
document.head.appendChild(burstStyle);

// Keyboard navigation for desktop.
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") showPage(current + 1);
  if (e.key === "ArrowLeft") showPage(current - 1);
});
