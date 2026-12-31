// Falling peach & light sage petals
for (let i = 0; i < 20; i++) {
  const e = document.createElement("i");
  e.className = "petal";
  e.style.left = Math.random() * 100 + "vw";
  e.style.animationDuration = 6 + Math.random() * 8 + "s";
  e.style.animationDelay = -Math.random() * 12 + "s";
  document.body.appendChild(e);
}

// Staggered scroll reveal animation (h2 excluded to prevent first-screen flicker)
if ("IntersectionObserver" in window) {
  const o = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        const t = entry.target;
        setTimeout(() => {
          t.classList.add("show");
          t.classList.remove("hide");
        }, idx * 80);
        o.unobserve(t);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".c, .pack, .side, form").forEach((el) => {
    el.classList.add("hide");
    o.observe(el);
  });
}

// Top scroll progress bar
addEventListener("scroll", () => {
  const h = document.documentElement;
  const bar = document.getElementById("bar");
  if (bar) {
    bar.style.transform =
      "scaleX(" + h.scrollTop / (h.scrollHeight - h.clientHeight || 1) + ")";
  }
});

// Floating makeup items & twinkling gold sparkles in each section
const MK = [
  "url(https://burst.shopifycdn.com/photos/lipstick-shade-of-red.jpg?width=373&format=pjpg)",
  "url(https://burst.shopifycdn.com/photos/makeup-brush-set.jpg?width=373&format=pjpg)",
  "url(https://burst.shopifycdn.com/photos/brushes-blossoms.jpg?width=373&format=pjpg)",
  "url(https://burst.shopifycdn.com/photos/makeup-powder-foundation-brushes.jpg?width=373&format=pjpg)"
];

document.querySelectorAll("section").forEach((s, i) => {
  for (let k = 0; k < 2; k++) {
    const e = document.createElement("i");
    e.className = "mk";
    e.style.backgroundImage = MK[(i * 2 + k) % MK.length];
    e.style[k ? "right" : "left"] = "2%";
    e.style[k ? "bottom" : "top"] = "24px";
    e.style.animationDelay = -(i + k * 2) + "s";
    s.appendChild(e);
  }
  for (let j = 0; j < 4; j++) {
    const sp = document.createElement("i");
    sp.className = "spark";
    sp.style.left = 8 + Math.random() * 84 + "%";
    sp.style.top = 10 + Math.random() * 80 + "%";
    sp.style.animationDelay = -Math.random() * 3 + "s";
    s.appendChild(sp);
  }
});

// Fast Mobile Side Drawer (mounted directly on body to avoid blur/stacking lag)
(function () {
  const header = document.querySelector("header");
  const nav = header && header.querySelector("nav");
  if (!header || !nav) return;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-btn";
  btn.setAttribute("aria-label", "Open menu");
  btn.setAttribute("aria-expanded", "false");
  btn.textContent = "☰";
  header.appendChild(btn);

  const backdrop = document.createElement("div");
  backdrop.className = "drawer-backdrop";

  const drawer = document.createElement("div");
  drawer.className = "mobile-drawer";

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "drawer-close";
  closeBtn.setAttribute("aria-label", "Close menu");
  closeBtn.textContent = "✕";
  drawer.appendChild(closeBtn);

  nav.querySelectorAll("a").forEach((link) => {
    drawer.appendChild(link.cloneNode(true));
  });

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  function setMenu(open) {
    drawer.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  btn.addEventListener("click", () => setMenu(true));
  closeBtn.addEventListener("click", () => setMenu(false));
  backdrop.addEventListener("click", () => setMenu(false));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
})();