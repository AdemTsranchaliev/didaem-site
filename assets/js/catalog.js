const state = {
  baseDoors: [],
  filteredDoors: [],
  seriesData: [],
  currentPage: 1,
  perPage: 9,
  sortBy: "",
  query: ""
};

const PRODUCTION_OPTIONS = [
  { value: "bulgarian", label: "Българско" },
  { value: "turkish", label: "Турско" },
  { value: "china", label: "Китайско" }
];

const CATEGORY_OPTIONS = [
  { value: "fire", label: "Пожароустойчиви" },
  { value: "bath", label: "За баня" },
  { value: "service", label: "Сервизни" }
];

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));

const normalizeDoor = (item) => ({
  id: item.id || item["-id"] || "",
  model: item.model || item["-model"] || "",
  color: item.color || item["-color"] || "",
  size: item.size || item["-size"] || "",
  description: item.description || item["-description"] || "",
  serie: item.serie || item["-serie"] || "",
  category: item.category || item["-category"] || ""
});

const uniqueValues = (items, key) =>
  Array.from(new Set(items.map((item) => item[key]).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, "bg")
  );

const getQueryParam = (name) => new URLSearchParams(window.location.search).get(name);

const selectedValue = (name) => {
  const input = document.querySelector(`input[name="${name}"]:checked`);
  return input ? input.value : "";
};

const selectedChecks = (rootId) =>
  Array.from(document.querySelectorAll(`#${rootId} input:checked`)).map((input) => input.value);

const matchesProduction = (door, production) => {
  if (!production) return true;
  const value = (door.category || "").toLowerCase();
  if (production === "turkish") return value.includes("turkish");
  if (production === "china") return value.includes("china");
  if (production === "bulgarian") return value.includes("bulgarian") || value.includes("bg");
  return true;
};

const matchesCategory = (door, category) => {
  const value = (door.category || "").toLowerCase();
  if (category === "fire") return value.includes("fire") || value.includes("pojar");
  if (category === "bath") return value.includes("bath") || value.includes("banya");
  if (category === "service") return value.includes("service") || value.includes("serviz");
  return false;
};

const countMatching = (predicate) => state.baseDoors.filter(predicate).length;

const renderFilters = () => {
  const seriesContainer = document.getElementById("seriesFilters");
  const productionContainer = document.getElementById("productionFilters");
  const categoryContainer = document.getElementById("categoryFilters");
  const serieParam = getQueryParam("serie") || "";
  const productionParam = getQueryParam("production") || "";
  const categoryParam = getQueryParam("category") || "";

  seriesContainer.innerHTML = "";
  productionContainer.innerHTML = "";
  categoryContainer.innerHTML = "";

  const allSerieId = "serie-all";
  seriesContainer.insertAdjacentHTML(
    "beforeend",
    `<label class="filter-option" for="${allSerieId}">
      <input type="radio" name="serieFilter" id="${allSerieId}" value="" ${serieParam ? "" : "checked"}>
      <span class="filter-option__text">Всички серии</span>
      <span class="filter-option__count">${state.baseDoors.length}</span>
    </label>`
  );

  uniqueValues(state.baseDoors, "serie").forEach((serie, index) => {
    const id = `serie-${index}`;
    const count = countMatching((door) => door.serie === serie);
    seriesContainer.insertAdjacentHTML(
      "beforeend",
      `<label class="filter-option" for="${id}">
        <input type="radio" name="serieFilter" id="${id}" value="${esc(serie)}" ${serieParam === serie ? "checked" : ""}>
        <span class="filter-option__text">${esc(serie)}</span>
        <span class="filter-option__count">${count}</span>
      </label>`
    );
  });

  const allProdId = "production-all";
  productionContainer.insertAdjacentHTML(
    "beforeend",
    `<label class="filter-chip" for="${allProdId}">
      <input type="radio" name="productionFilter" id="${allProdId}" value="" ${productionParam ? "" : "checked"}>
      <span>Всички</span>
    </label>`
  );

  let productionShown = 0;
  PRODUCTION_OPTIONS.forEach((option, index) => {
    const id = `production-${index}`;
    const count = countMatching((door) => matchesProduction(door, option.value));
    if (!count && productionParam !== option.value) return;
    productionShown += 1;
    productionContainer.insertAdjacentHTML(
      "beforeend",
      `<label class="filter-chip" for="${id}">
        <input type="radio" name="productionFilter" id="${id}" value="${option.value}" ${productionParam === option.value ? "checked" : ""}>
        <span>${option.label}</span>
        <em>${count}</em>
      </label>`
    );
  });
  if (!productionShown) {
    productionContainer.closest(".filter-group")?.setAttribute("hidden", "");
  }

  let categoryShown = 0;
  CATEGORY_OPTIONS.forEach((option, index) => {
    const id = `category-${index}`;
    const count = countMatching((door) => matchesCategory(door, option.value));
    if (!count && categoryParam !== option.value) return;
    categoryShown += 1;
    categoryContainer.insertAdjacentHTML(
      "beforeend",
      `<label class="filter-chip filter-chip--check" for="${id}">
        <input type="checkbox" id="${id}" value="${option.value}" ${categoryParam === option.value ? "checked" : ""}>
        <span>${option.label}</span>
        <em>${count}</em>
      </label>`
    );
  });
  if (!categoryShown) {
    categoryContainer.closest(".filter-group")?.setAttribute("hidden", "");
  }

  updateFilterSummaries();
};

const visibleFilterGroups = () =>
  Array.from(document.querySelectorAll(".filter-group")).filter((group) => !group.hasAttribute("hidden"));

const openFilterGroup = (name) => {
  visibleFilterGroups().forEach((group) => {
    const open = group.dataset.filterGroup === name;
    group.classList.toggle("is-open", open);
    const toggle = group.querySelector(".filter-group__toggle");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
};

const toggleFilterGroup = (name) => {
  const group = document.querySelector(`.filter-group[data-filter-group="${name}"]`);
  if (!group || group.hasAttribute("hidden")) return;
  const willOpen = !group.classList.contains("is-open");
  visibleFilterGroups().forEach((item) => {
    const open = willOpen && item.dataset.filterGroup === name;
    item.classList.toggle("is-open", open);
    const toggle = item.querySelector(".filter-group__toggle");
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
};

const updateFilterSummaries = () => {
  const serie = selectedValue("serieFilter");
  const production = selectedValue("productionFilter");
  const categories = selectedChecks("categoryFilters");

  const serieSummary = document.querySelector('[data-summary="serie"]');
  const productionSummary = document.querySelector('[data-summary="production"]');
  const categorySummary = document.querySelector('[data-summary="category"]');

  if (serieSummary) {
    serieSummary.textContent = serie || "Всички";
    serieSummary.classList.toggle("is-set", Boolean(serie));
  }
  if (productionSummary) {
    productionSummary.textContent = production
      ? (PRODUCTION_OPTIONS.find((item) => item.value === production)?.label || production)
      : "Всички";
    productionSummary.classList.toggle("is-set", Boolean(production));
  }
  if (categorySummary) {
    if (!categories.length) categorySummary.textContent = "Всички";
    else {
      categorySummary.textContent = categories
        .map((category) => CATEGORY_OPTIONS.find((item) => item.value === category)?.label || category)
        .join(", ");
    }
    categorySummary.classList.toggle("is-set", categories.length > 0);
  }
};

const advanceFilterAccordion = (changedName) => {
  const order = visibleFilterGroups().map((group) => group.dataset.filterGroup);
  const index = order.indexOf(changedName);
  if (index === -1) return;
  const next = order[index + 1];
  if (next) openFilterGroup(next);
  else openFilterGroup(changedName);
};

const syncUrl = () => {
  const params = new URLSearchParams();
  const serie = selectedValue("serieFilter");
  const production = selectedValue("productionFilter");
  const categories = selectedChecks("categoryFilters");
  if (serie) params.set("serie", serie);
  if (production) params.set("production", production);
  if (categories.length === 1) params.set("category", categories[0]);
  const query = params.toString();
  const next = query ? `${window.location.pathname}?${query}` : window.location.pathname;
  window.history.replaceState({}, "", next);
  window.DIDAEM_SEO?.syncCatalogQuery?.(state.filteredDoors.length);
};

const activeFilterCount = () => {
  let count = 0;
  if (selectedValue("serieFilter")) count += 1;
  if (selectedValue("productionFilter")) count += 1;
  count += selectedChecks("categoryFilters").length;
  if (state.query.trim()) count += 1;
  return count;
};

const renderActiveFilters = () => {
  const box = document.getElementById("activeFilters");
  const badge = document.getElementById("filterBadge");
  if (!box) return;

  const chips = [];
  const serie = selectedValue("serieFilter");
  const production = selectedValue("productionFilter");
  const categories = selectedChecks("categoryFilters");
  const query = state.query.trim();

  if (serie) {
    chips.push(`<button type="button" class="active-chip" data-clear="serie">${esc(serie)} <span aria-hidden="true">×</span></button>`);
  }
  if (production) {
    const label = PRODUCTION_OPTIONS.find((item) => item.value === production)?.label || production;
    chips.push(`<button type="button" class="active-chip" data-clear="production">${esc(label)} <span aria-hidden="true">×</span></button>`);
  }
  categories.forEach((category) => {
    const label = CATEGORY_OPTIONS.find((item) => item.value === category)?.label || category;
    chips.push(`<button type="button" class="active-chip" data-clear="category" data-value="${esc(category)}">${esc(label)} <span aria-hidden="true">×</span></button>`);
  });
  if (query) {
    chips.push(`<button type="button" class="active-chip" data-clear="query">„${esc(query)}“ <span aria-hidden="true">×</span></button>`);
  }

  const totalActive = activeFilterCount();
  if (badge) {
    badge.hidden = totalActive === 0;
    badge.textContent = String(totalActive);
  }

  if (!chips.length) {
    box.hidden = true;
    box.innerHTML = "";
    return;
  }

  box.hidden = false;
  box.innerHTML = `${chips.join("")}<button type="button" class="active-chip active-chip--reset" data-clear="all">Изчисти всички</button>`;
};

const clearFilter = (type, value = "") => {
  if (type === "all") {
    document.querySelectorAll(".filters input").forEach((input) => {
      if (input.type === "radio" && input.value === "") input.checked = true;
      else input.checked = false;
    });
    const search = document.getElementById("catalogSearch");
    if (search) search.value = "";
    state.query = "";
    const sort = document.getElementById("sortSelect");
    if (sort) sort.value = "";
    state.sortBy = "";
  }

  if (type === "serie") {
    const all = document.getElementById("serie-all");
    if (all) all.checked = true;
  }

  if (type === "production") {
    const all = document.getElementById("production-all");
    if (all) all.checked = true;
  }

  if (type === "category" && value) {
    const input = document.querySelector(`#categoryFilters input[value="${CSS.escape(value)}"]`);
    if (input) input.checked = false;
  }

  if (type === "query") {
    const search = document.getElementById("catalogSearch");
    if (search) search.value = "";
    state.query = "";
  }

  applyFilters();
};

const renderSerieInfo = (serieName) => {
  const info = document.getElementById("serieInfo");
  const titleEl = document.getElementById("serieTitle");
  const taglineEl = document.getElementById("serieTagline");
  const descEl = document.getElementById("serieDescription");
  const highlightsEl = document.getElementById("serieHighlights");

  if (!serieName) {
    info.hidden = true;
    return;
  }

  const serie = state.seriesData.find((item) => item.serie === serieName);
  if (!serie) {
    info.hidden = true;
    return;
  }

  titleEl.textContent = serie.serie;
  if (taglineEl) {
    taglineEl.textContent = serie.tagline || "";
    taglineEl.hidden = !serie.tagline;
  }
  descEl.textContent = serie.description || "";

  const highlights = Array.isArray(serie.highlights) ? serie.highlights.filter(Boolean) : [];
  if (highlightsEl) {
    if (highlights.length) {
      highlightsEl.innerHTML = highlights
        .map((item) => `<li>${esc(item)}</li>`)
        .join("");
      highlightsEl.hidden = false;
    } else {
      highlightsEl.innerHTML = "";
      highlightsEl.hidden = true;
    }
  }

  info.hidden = false;
};

const renderProducts = () => {
  const grid = document.getElementById("productsGrid");
  const count = document.getElementById("resultCount");
  const total = state.filteredDoors.length;
  if (count) count.textContent = total === 1 ? "1 модел" : `${total} модела`;

  if (!total) {
    grid.innerHTML = `<p class="empty">Няма намерени врати за тези филтри. <button type="button" class="text-link" data-clear="all">Изчисти филтрите</button></p>`;
    document.getElementById("seo-catalog-items")?.remove();
    window.DIDAEM_SEO?.syncCatalogQuery?.(0);
    return;
  }

  const start = (state.currentPage - 1) * state.perPage;
  const pageItems = state.filteredDoors.slice(start, start + state.perPage);
  grid.innerHTML = pageItems.map((door) => {
    const detailUrl = `page-door-detail.html?id=${encodeURIComponent(door.id)}`;
    const imageUrl = `assets/images/doors/${door.id}.png?v=2`;
    return `<a class="product" href="${detailUrl}">
      <div class="product__media"><img src="${esc(imageUrl)}" alt="${esc(door.serie)} ${esc(door.model)}${door.color ? ` — ${esc(door.color)}` : ""} | врата Пазарджик" loading="lazy"></div>
      <div class="product__body">
        <div class="product__serie">${esc(door.serie || "Серия")}</div>
        <h3>${esc(door.model || "Модел")}</h3>
        <p>${esc(door.color || "Цвят по избор")}</p>
      </div>
    </a>`;
  }).join("");
  window.DIDAEM_SEO?.setCatalogItems?.(pageItems, total, start);
};

const renderPagination = () => {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  const totalPages = Math.max(1, Math.ceil(state.filteredDoors.length / state.perPage));
  if (totalPages <= 1) return;

  const add = (label, page, disabled, active) => {
    pagination.insertAdjacentHTML(
      "beforeend",
      `<button type="button" data-page="${page}" ${disabled ? "disabled" : ""} class="${active ? "is-active" : ""}">${label}</button>`
    );
  };

  add("‹", state.currentPage - 1, state.currentPage === 1, false);
  for (let i = 1; i <= totalPages; i += 1) {
    if (totalPages > 7 && Math.abs(i - state.currentPage) > 2 && i !== 1 && i !== totalPages) {
      if (i === 2 || i === totalPages - 1) pagination.insertAdjacentHTML("beforeend", `<span>…</span>`);
      continue;
    }
    add(i, i, false, state.currentPage === i);
  }
  add("›", state.currentPage + 1, state.currentPage === totalPages, false);
};

const applyFilters = () => {
  const serie = selectedValue("serieFilter");
  const production = selectedValue("productionFilter");
  const categories = selectedChecks("categoryFilters");
  const query = state.query.trim().toLowerCase();

  let data = state.baseDoors.filter((door) => {
    if (serie && door.serie !== serie) return false;
    if (production && !matchesProduction(door, production)) return false;
    if (categories.length && !categories.some((category) => matchesCategory(door, category))) return false;
    if (query) {
      const haystack = `${door.serie} ${door.model} ${door.color} ${door.description}`.toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  if (state.sortBy) {
    data.sort((a, b) => (a[state.sortBy] || "").localeCompare(b[state.sortBy] || "", "bg"));
  }

  state.filteredDoors = data;
  state.currentPage = 1;
  renderSerieInfo(serie);
  updateFilterSummaries();
  renderActiveFilters();
  renderProducts();
  renderPagination();
  syncUrl();
};

const fetchJson = async (paths) => {
  let lastError;
  for (const path of paths) {
    try {
      const response = await fetch(path, { cache: "no-store" });
      if (!response.ok) {
        lastError = new Error(`${path}: ${response.status}`);
        continue;
      }
      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Failed to load JSON");
};

const initCatalog = async () => {
  const grid = document.getElementById("productsGrid");
  try {
    const [doorsData, seriesData] = await Promise.all([
      fetchJson(["doors.json", "./doors.json", "../doors.json"]),
      fetchJson(["series.json", "./series.json", "../series.json"])
    ]);
    state.baseDoors = doorsData.map(normalizeDoor).filter((door) => door.id && door.model);
    state.seriesData = seriesData;
    renderFilters();
    applyFilters();

    document.getElementById("resetFilters").addEventListener("click", () => clearFilter("all"));

    document.getElementById("sortSelect").addEventListener("change", (event) => {
      state.sortBy = event.target.value;
      applyFilters();
    });

    document.getElementById("catalogSearch").addEventListener("input", (event) => {
      state.query = event.target.value;
      applyFilters();
    });

    document.querySelector(".filters").addEventListener("change", (event) => {
      const input = event.target.closest("input");
      applyFilters();
      if (!input) return;
      if (input.name === "serieFilter") advanceFilterAccordion("serie");
      else if (input.name === "productionFilter") advanceFilterAccordion("production");
      else if (input.closest("#categoryFilters")) advanceFilterAccordion("category");
    });

    document.querySelector(".filters").addEventListener("click", (event) => {
      const toggle = event.target.closest(".filter-group__toggle");
      if (!toggle) return;
      const group = toggle.closest(".filter-group");
      if (!group) return;
      toggleFilterGroup(group.dataset.filterGroup);
    });

    // Open the first available group by default
    const firstGroup = visibleFilterGroups()[0];
    if (firstGroup) openFilterGroup(firstGroup.dataset.filterGroup);

    document.getElementById("activeFilters").addEventListener("click", (event) => {
      const button = event.target.closest("[data-clear]");
      if (!button) return;
      clearFilter(button.dataset.clear, button.dataset.value || "");
      if (button.dataset.clear === "serie") openFilterGroup("serie");
      else if (button.dataset.clear === "production") openFilterGroup("production");
      else if (button.dataset.clear === "category") openFilterGroup("category");
      else if (button.dataset.clear === "all") openFilterGroup("serie");
    });

    document.getElementById("productsGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-clear]");
      if (!button) return;
      event.preventDefault();
      clearFilter(button.dataset.clear, button.dataset.value || "");
    });

    document.getElementById("pagination").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-page]");
      if (!button || button.disabled) return;
      const page = Number(button.dataset.page);
      const totalPages = Math.max(1, Math.ceil(state.filteredDoors.length / state.perPage));
      if (page < 1 || page > totalPages) return;
      state.currentPage = page;
      renderProducts();
      renderPagination();
      document.querySelector(".catalog-tools").scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const toggle = document.getElementById("toggleFilters");
    const panel = document.querySelector(".filters");
    if (toggle && panel) {
      toggle.addEventListener("click", () => {
        const open = panel.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        const badge = document.getElementById("filterBadge");
        const badgeHtml = badge && !badge.hidden ? ` <span class="filter-badge">${badge.textContent}</span>` : "";
        toggle.innerHTML = `${open ? "Скрий филтрите" : "Филтри"}${open ? "" : badgeHtml}`;
        if (!open) renderActiveFilters();
      });
    }
  } catch (error) {
    console.error(error);
    grid.innerHTML = `<p class="empty">Каталогът не се зареди. Отворете сайта през локален сървър.</p>`;
  }
};

document.addEventListener("DOMContentLoaded", initCatalog);
