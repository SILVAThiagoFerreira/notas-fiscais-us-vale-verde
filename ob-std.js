/* Link de volta ao hub e barra lateral de filtros padrão */
(() => {
  "use strict";
  const HUB = "https://silvathiagoferreira.github.io/dashboards-us-vale-verde/";
  const topbar = document.querySelector(".topbar");
  if (topbar) {
    if (getComputedStyle(topbar).position === "static") topbar.style.position = "relative";
    const a = document.createElement("a");
    a.className = "ob-hub"; a.href = HUB; a.textContent = "‹ Hub";
    a.setAttribute("aria-label", "Voltar ao hub de dashboards");
    topbar.appendChild(a);
  }
  if (document.querySelector(".sidebar, .side-nav")) return;
  const filters = document.querySelector(".page-head .filters, #global-filters");
  if (!filters) return;
  const reset = document.querySelector("#filter-reset, #clear-filters");

  const rail = document.createElement("nav");
  rail.className = "ob-rail"; rail.setAttribute("aria-label", "Filtros e ações");
  rail.innerHTML =
    '<button type="button" id="ob-toggle" title="Filtros" aria-label="Filtros" aria-expanded="false"><svg viewBox="0 0 24 24"><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></svg></button>' +
    '<button type="button" id="ob-clear" title="Limpar filtros" aria-label="Limpar filtros"><svg viewBox="0 0 24 24"><path d="M13 3H2l8 9.46V19l4 2v-8.54l1-1.05M22 3l-5 5M17 3l5 5"/></svg></button>';
  const panel = document.createElement("aside");
  panel.className = "ob-panel"; panel.hidden = true;
  panel.innerHTML = "<h2>Filtros</h2>";
  panel.appendChild(filters);
  document.body.append(rail, panel);
  document.body.classList.add("ob-has-rail");

  const toggle = rail.querySelector("#ob-toggle");
  const open = (on) => { panel.hidden = !on; toggle.setAttribute("aria-expanded", String(on)); };
  toggle.addEventListener("click", () => open(panel.hidden));
  rail.querySelector("#ob-clear").addEventListener("click", () => reset && reset.click());
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") open(false); });
  document.addEventListener("click", (e) => { if (!panel.hidden && !panel.contains(e.target) && !rail.contains(e.target)) open(false); });
})();
