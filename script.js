/* Ein einziger Reveal-Observer, den ALLE Render-Funktionen mitbenutzen.
   Wichtig: auch dynamisch nachgerenderte Karten (Filter/Tab-Wechsel)
   werden observiert, sonst blieben sie unsichtbar (opacity:0). */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
);

function reveal(el) {
  revealObserver.observe(el);
}

document.addEventListener("DOMContentLoaded", () => {
  renderKunden();
  renderReferenzen();
  renderNetzwerk();
  initNav();
  initModals();
  initStaticReveal();
});

/* ---------- KUNDEN ---------- */
function renderKunden() {
  const grid = document.getElementById("kundenGrid");
  const filterBar = document.getElementById("filterBar");

  KUNDEN.forEach((group) => {
    const btn = document.createElement("button");
    btn.className = "filter-chip";
    btn.dataset.filter = group.cat;
    btn.textContent = group.cat;
    filterBar.appendChild(btn);
  });

  function draw(filter) {
    grid.innerHTML = "";
    const groups = filter === "all" ? KUNDEN : KUNDEN.filter((g) => g.cat === filter);
    groups.forEach((group, gi) => {
      const card = document.createElement("div");
      card.className = "kunden-card";
      card.style.setProperty("--i", gi % 8);
      card.innerHTML = `
        <h3>${group.cat}</h3>
        <ul>${group.names.map((n) => `<li>${n}</li>`).join("")}</ul>
      `;
      grid.appendChild(card);
      reveal(card);
    });
  }

  filterBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    filterBar.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    draw(btn.dataset.filter);
  });

  draw("all");
}

/* ---------- REFERENZEN ---------- */
function renderReferenzen() {
  const tabs = document.getElementById("refTabs");
  const grid = document.getElementById("refGrid");

  REFERENZEN.forEach((group, i) => {
    const btn = document.createElement("button");
    btn.className = "ref-tab" + (i === 0 ? " active" : "");
    btn.dataset.index = i;
    btn.textContent = group.cat;
    tabs.appendChild(btn);
  });

  function draw(index) {
    grid.innerHTML = "";
    const group = REFERENZEN[index];
    group.items.forEach((item, i) => {
      const card = document.createElement("button");
      card.className = "ref-card";
      card.type = "button";
      card.style.setProperty("--i", i);
      card.innerHTML = `
        <span class="ref-client">${item.client}</span>
        <span class="ref-title">${item.title}</span>
        <span class="ref-agency">${item.agency}</span>
        <span class="ref-more">Textprobe lesen →</span>
      `;
      card.addEventListener("click", () => openTextModal(item));
      grid.appendChild(card);
      reveal(card);
    });
  }

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".ref-tab");
    if (!btn) return;
    tabs.querySelectorAll(".ref-tab").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    draw(Number(btn.dataset.index));
  });

  draw(0);
}

function openTextModal(item) {
  document.getElementById("textModalClient").textContent = item.client;
  document.getElementById("textModalTitle").textContent = item.title;
  document.getElementById("textModalBody").textContent = item.body;
  document.getElementById("textModalAgency").textContent = "Auftraggeber: " + item.agency;
  openModal("textModal");
}

/* ---------- NETZWERK ---------- */
function renderNetzwerk() {
  const grid = document.getElementById("netzwerkGrid");
  NETZWERK.forEach((group, i) => {
    const card = document.createElement("div");
    card.className = "netz-card";
    card.style.setProperty("--i", i);
    card.innerHTML = `
      <span class="netz-icon">${group.icon}</span>
      <h3>${group.cat}</h3>
      <ul>
        ${group.partners
          .map((p) => `<li><a href="${p.url}" target="_blank" rel="noopener">${p.name} ↗</a></li>`)
          .join("")}
      </ul>
    `;
    grid.appendChild(card);
    reveal(card);
  });
}

/* ---------- NAV / BURGER ---------- */
function initNav() {
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  burger.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      burger.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    })
  );

  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  });
}

/* ---------- MODALS ---------- */
function initModals() {
  document.getElementById("impressumBtn").addEventListener("click", () => openModal("impressumModal"));

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.querySelectorAll("[data-close]").forEach((el) =>
      el.addEventListener("click", () => closeModal(modal.id))
    );
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach((m) => closeModal(m.id));
    }
  });
}

function openModal(id) {
  const modal = document.getElementById(id);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

/* ---------- STATISCHE ELEMENTE REVEALEN ---------- */
function initStaticReveal() {
  document
    .querySelectorAll(".section, .chip-card, .kontakt-card")
    .forEach((el) => reveal(el));
}
