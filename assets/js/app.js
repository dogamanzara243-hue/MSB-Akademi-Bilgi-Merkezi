(() => {
"use strict";
const resources = Array.isArray(window.MSB_RESOURCES) ? window.MSB_RESOURCES : [];
const categories = Array.isArray(window.MSB_CATEGORIES) ? window.MSB_CATEGORIES : ["Tümü"];
const grid = document.getElementById("resource-grid");
const filters = document.getElementById("category-filters");
const search = document.getElementById("search-input");
const sort = document.getElementById("sort-select");
const count = document.getElementById("result-count");
const empty = document.getElementById("empty-state");
const dialog = document.getElementById("resource-dialog");
const dialogContent = document.getElementById("dialog-content");
const reset = document.getElementById("reset-filters");
if (!grid || !filters || !search || !sort || !count || !empty || !dialog || !dialogContent) return;
let activeCategory = "Tümü";

function renderFilters() {
  filters.replaceChildren();
  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(activeCategory === category));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderResources();
    });
    filters.appendChild(button);
  });
}

function getResults() {
  const query = search.value.trim().toLocaleLowerCase("tr-TR");
  const result = resources.filter(item => {
    const categoryMatch = activeCategory === "Tümü" || item.category === activeCategory;
    const text = [item.title, item.category, item.summary, ...(item.tags || [])].join(" ").toLocaleLowerCase("tr-TR");
    return categoryMatch && (!query || text.includes(query));
  });
  if (sort.value === "title") result.sort((a,b) => a.title.localeCompare(b.title,"tr"));
  if (sort.value === "category") result.sort((a,b) => a.category.localeCompare(b.category,"tr") || a.title.localeCompare(b.title,"tr"));
  return result;
}

function showDetails(item) {
  dialogContent.replaceChildren();
  const category = document.createElement("p");
  category.className = "dialog-category";
  category.textContent = item.category;
  const title = document.createElement("h2");
  title.id = "dialog-title";
  title.textContent = item.title;
  const summary = document.createElement("p");
  summary.className = "dialog-summary";
  summary.textContent = item.summary;
  const body = document.createElement("p");
  body.className = "dialog-body";
  body.textContent = item.body;
  const source = document.createElement("div");
  source.className = "source-box";
  const sourceTitle = document.createElement("strong");
  sourceTitle.textContent = "Kaynak bilgisi";
  source.append(sourceTitle, document.createTextNode((item.source || "Kaynak bilgisi henüz eklenmedi.") + " | Yayın / sürüm: " + (item.date || "Belirtilmedi")));
  dialogContent.append(category, title, summary, body, source);
  if (typeof item.sourceUrl === "string" && /^https:\/\//i.test(item.sourceUrl)) {
    const link = document.createElement("a");
    link.className = "source-link";
    link.href = item.sourceUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Kaynağı aç ↗";
    dialogContent.appendChild(link);
  }
  const note = document.createElement("p");
  note.className = "notice";
  note.textContent = "Bu alan örnek içeriklerle hazırlanmıştır. Resmî veya operasyonel talimat niteliğinde değildir. Kurumsal kullanım öncesinde yetkili birim tarafından doğrulanmalıdır.";
  dialogContent.appendChild(note);
  if (typeof dialog.showModal === "function") dialog.showModal();
}

function renderResources() {
  const result = getResults();
  grid.replaceChildren();
  result.forEach(item => {
    const card = document.createElement("article");
    card.className = "resource-card";
    const icon = document.createElement("span");
    icon.className = "resource-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = item.icon || "▤";
    const category = document.createElement("p");
    category.className = "resource-category";
    category.textContent = item.category;
    const title = document.createElement("h3");
    title.textContent = item.title;
    const summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = item.summary;
    const meta = document.createElement("div");
    meta.className = "resource-meta";
    const date = document.createElement("span");
    date.textContent = item.date || "Kaynak kaydı";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "resource-open";
    button.textContent = "İçeriği görüntüle →";
    button.addEventListener("click", () => showDetails(item));
    meta.append(date, button);
    card.append(icon, category, title, summary, meta);
    grid.appendChild(card);
  });
  count.textContent = result.length + " kaynak gösteriliyor";
  empty.hidden = result.length !== 0;
  grid.hidden = result.length === 0;
}

search.addEventListener("input", renderResources);
sort.addEventListener("change", renderResources);
reset.addEventListener("click", () => {
  search.value = "";
  activeCategory = "Tümü";
  sort.value = "featured";
  renderFilters();
  renderResources();
  search.focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === "Escape" && dialog.open) dialog.close();
});
renderFilters();
renderResources();
})();