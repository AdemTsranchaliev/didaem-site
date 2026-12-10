const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]
  ));

const ICONS = {
  model: '<path d="M8 5.5h8v13H8V5.5Z" stroke="currentColor" stroke-width="1.8"/><path d="M14.2 12.2h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  factory: '<path d="M4.5 19.5h15M5.5 19.5V10l5 3V10l5 3V6.5h3.5v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  color: '<path d="M12 4.5a7.5 7.5 0 1 0 0 15 3.2 3.2 0 0 0 0-6.4 2.2 2.2 0 1 1 0-4.4Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.2 9.2h.01M7.5 12.5h.01M9 15.5h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
  size: '<path d="M5 8.5h14M5 15.5h14M7.5 8.5v7M16.5 8.5v7M5 8.5 7 6.5M19 8.5l-2-2M5 15.5 7 17.5M19 15.5l-2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<path d="M8.5 11h7v7.5h-7V11Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9.8 11V8.8a2.2 2.2 0 0 1 4.4 0V11" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 13.8v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  shield: '<path d="M12 4.5 18.5 7v4.8c0 4-2.8 6.8-6.5 7.7-3.7-.9-6.5-3.7-6.5-7.7V7L12 4.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  warm: '<path d="M12 18.5a4 4 0 0 0 4-4c0-2.4-4-6.5-4-6.5S8 12.1 8 14.5a4 4 0 0 0 4 4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  coat: '<path d="M7 7.5h10l1.5 11H5.5L7 7.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 7.5V6a2.5 2.5 0 0 1 5 0v1.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  box: '<path d="M4.5 8.5 12 4.5l7.5 4v8L12 20.5l-7.5-4v-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M4.5 8.5 12 12.5l7.5-4M12 12.5V20.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  check: '<path d="M6.5 12.2 10 15.7 17.5 8.3" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  door: '<path d="M8 4.5h8v15H8V4.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M14.2 12h.01" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  frame: '<path d="M6.5 5.5h11v13H6.5V5.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 8.5h6v7H9v-7Z" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  handle: '<path d="M8 8.5h4.5a2.5 2.5 0 0 1 0 5H10V18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  eye: '<path d="M3.8 12s3.2-5 8.2-5 8.2 5 8.2 5-3.2 5-8.2 5-8.2-5-8.2-5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
  hinge: '<path d="M7 6.5h5v11H7V6.5Z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8.5h5M12 12h5M12 15.5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  seal: '<path d="M6.5 12h11M8 8.5c2.2 1.4 5.8 1.4 8 0M8 15.5c2.2-1.4 5.8-1.4 8 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  threshold: '<path d="M4.5 16.5h15M6.5 16.5V9.5h11v7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  star: '<path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 16.7l.9-5L4.8 8.2l5-.7L12 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'
};

const iconSvg = (name) =>
  `<span class="door-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none">${ICONS[name] || ICONS.check}</svg></span>`;

const normalizeDoor = (item) => ({
  id: item.id || item["-id"] || "",
  model: item.model || item["-model"] || "",
  color: item.color || item["-color"] || "",
  size: item.size || item["-size"] || "",
  price: item.price || "",
  showPrice: item.showPrice === true,
  description: item.description || item["-description"] || "",
  serie: item.serie || item["-serie"] || "",
  category: item.category || item["-category"] || ""
});

const KIT_MARKERS = [
  "В комплекта са включени:",
  "В комплекта са включени :",
  "Комплектът включва:",
  "В комплекта:"
];

const splitSentences = (text, max = 8) => {
  if (!text) return [];
  return text
    .split(/(?<=[.!?])\s+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .slice(0, max);
};

const splitDescription = (text) => {
  const raw = String(text || "").replace(/\s+/g, " ").trim();
  if (!raw) return { body: "", included: [] };

  let body = raw;
  let kitChunk = "";

  for (const marker of KIT_MARKERS) {
    const index = raw.indexOf(marker);
    if (index !== -1) {
      body = raw.slice(0, index).trim();
      kitChunk = raw.slice(index + marker.length).trim();
      break;
    }
  }

  if (kitChunk) {
    const endIndex = kitChunk.search(/[.!?]\s+[A-ZА-Я]/);
    if (endIndex !== -1) {
      const rest = kitChunk.slice(endIndex + 1).trim();
      kitChunk = kitChunk.slice(0, endIndex + 1).trim();
      if (rest) body = [body, rest].filter(Boolean).join(" ");
    }
  }

  return { body, included: kitChunk ? splitKitItems(kitChunk) : [] };
};

const splitKitItems = (text) => {
  const source = String(text || "")
    .replace(/[.!?]+$/, "")
    .replace(/[()\[\]„“"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!source) return [];

  return source
    .split(/[;,]/)
    .map(tidyKitItem)
    .filter(Boolean)
    .filter((item, index, list) => (
      item.length > 2 &&
      !list.slice(0, index).some((prev) => prev.toLowerCase() === item.toLowerCase())
    ));
};

const tidyKitItem = (value) => {
  const clean = String(value || "")
    .replace(/^[\s\-–—]+/, "")
    .replace(/\s+/g, " ")
    .replace(/опоционално/gi, "опционално")
    .replace(/четирите цветове в четирите цвята/gi, "четирите цвята")
    .replace(/дръжки една/i, "дръжки — една")
    .trim();

  if (/^(върху който|върху|както и|със|с |и |или )/i.test(`${clean} `)) return "";
  if (clean.length < 3) return "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
};

const cleanCopy = (text) =>
  String(text || "")
    .replace(/опоционално/gi, "опционално")
    .replace(/четирите цветове в четирите цвята/gi, "четирите цвята")
    .replace(/\s+/g, " ")
    .trim();

const shortenSentence = (text, max = 140) => {
  const clean = cleanCopy(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 60 ? cut.slice(0, lastSpace) : cut).trim()}…`;
};

const buildHighlights = (body, included) => {
  const points = [];
  const text = cleanCopy(body);

  const push = (icon, value) => {
    if (!value) return;
    const label = shortenSentence(value, 88);
    if (!points.some((item) => item.label.toLowerCase() === label.toLowerCase())) {
      points.push({ icon, label });
    }
  };

  if (/шипа|заключ|ключал|брава|daf/i.test(text)) {
    if (/три.*ключал|трета.*ключал|резе/i.test(text)) {
      push("lock", "Три заключващи системи + скрито резе");
    } else if (/две независими|двойн/i.test(text)) {
      push("lock", "Две независими заключващи системи");
    } else if (/активн.*шипа|пасивн.*шипа/i.test(text)) {
      push("shield", "Активни и пасивни шипове в касата");
    } else {
      push("lock", "Подсилено заключване");
    }
  }

  if (/минерална вата|полистирен|уплътн|изолац/i.test(text)) {
    push("warm", "По-добра шумо- и топлоизолация");
  }

  if (/mdf.*каса|обличане на металната каса|mdf плоскост/i.test(text)) {
    push("coat", "Опция за MDF облицовка на касата");
  } else if (/pvc фолио/i.test(text)) {
    push("coat", "Покритие от PVC фолио");
  } else if (/прахова боя|ламинат|боя|покритие/i.test(text)) {
    push("coat", "Избор на покритие и цвят");
  }

  if (included.some((item) => /каса/i.test(item))) {
    push("box", "Готов комплект с каса и обков");
  }

  if (!points.length) {
    splitSentences(text, 2).forEach((item) => push("star", item));
  }
  if (!points.length && included.length) {
    push("box", "Пълен комплект за монтаж");
  }
  if (!points.length) {
    push("star", "Детайли и окомплектовка по запитване");
  }

  return points.slice(0, 3);
};

const kitIcon = (text) => {
  const value = text.toLowerCase();
  if (/крило/.test(value)) return "door";
  if (/каса|перваз/.test(value)) return "frame";
  if (/брава|ключал|патрон|резе|daf|брониров/.test(value)) return "lock";
  if (/дръжк/.test(value)) return "handle";
  if (/шпион/.test(value)) return "eye";
  if (/пант/.test(value)) return "hinge";
  if (/уплътн/.test(value)) return "seal";
  if (/праг/.test(value)) return "threshold";
  if (/обков|дюбел|комплект/.test(value)) return "box";
  return "check";
};

const originLabel = (category) => {
  const value = (category || "").toLowerCase();
  if (value.includes("turkish")) return "Турско";
  if (value.includes("china")) return "Китайско";
  if (value.includes("bulgarian") || value.includes("bg")) return "Българско";
  return "По заявка";
};

const originChip = (category) => {
  const value = (category || "").toLowerCase();
  if (value.includes("turkish")) return "Турско производство";
  if (value.includes("china")) return "Китайско производство";
  if (value.includes("bulgarian") || value.includes("bg")) return "Българско производство";
  return "Производство по заявка";
};

const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element) element.textContent = value ?? "";
};

const showMissing = () => {
  const missing = document.getElementById("doorMissing");
  if (missing) missing.hidden = false;
  document.getElementById("doorLayout")?.setAttribute("hidden", "");
  document.title = "Вратата не е намерена | ДИДАЕМ";
  document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex, follow");
};

const catalogSerieUrl = (serie) => {
  if (!serie) return "catalog-blind-doors.html";
  return `catalog-blind-doors.html?serie=${encodeURIComponent(serie)}`;
};

const renderSerieBlock = (serieName, seriesData) => {
  const info = document.getElementById("serieInfo");
  if (!info) return;

  const serie = seriesData.find((item) => item.serie === serieName);
  if (!serie) {
    info.hidden = true;
    return;
  }

  setText("serieTitle", serie.serie);
  const tagline = document.getElementById("serieTagline");
  if (tagline) {
    tagline.textContent = serie.tagline || "";
    tagline.hidden = !serie.tagline;
  }
  setText("serieDescription", serie.description || "");

  const highlightsEl = document.getElementById("serieHighlights");
  const highlights = Array.isArray(serie.highlights) ? serie.highlights.filter(Boolean) : [];
  if (highlightsEl) {
    if (highlights.length) {
      highlightsEl.innerHTML = highlights.map((item) => `<li>${esc(item)}</li>`).join("");
      highlightsEl.hidden = false;
    } else {
      highlightsEl.innerHTML = "";
      highlightsEl.hidden = true;
    }
  }

  const link = document.getElementById("serieCatalogLink");
  if (link) link.href = catalogSerieUrl(serie.serie);

  info.hidden = false;
};

const renderDoor = (door, seriesData = []) => {
  const title = [door.serie, door.model].filter(Boolean).join(" / ");
  const { body, included } = splitDescription(door.description);
  const lead = shortenSentence(splitSentences(body, 1)[0] || "", 120);
  const highlights = buildHighlights(body, included);
  const serieUrl = catalogSerieUrl(door.serie);
  const model = door.model || "—";
  const origin = originChip(door.category);
  const color = door.color || "По избор";
  const size = door.size || "По заявка";

  setText("doorKicker", door.serie ? `Серия ${door.serie}` : "Модел");
  setText("doorTitle", door.model || "Врата");
  setText("doorLead", lead || "Избран модел от каталога на ДИДАЕМ.");
  setText("doorPrice", door.showPrice && door.price ? door.price : "По запитване");
  setText("doorCrumbModel", door.model || "Модел");

  const back = document.getElementById("doorBackLink");
  if (back) back.href = serieUrl;

  const serieLink = document.getElementById("doorSerieLink");
  if (serieLink) {
    serieLink.textContent = door.serie || "Каталог";
    serieLink.href = serieUrl;
  }

  const chips = document.getElementById("doorChips");
  if (chips) {
    const chipItems = [
      door.serie ? { icon: "star", label: door.serie } : null,
      { icon: "factory", label: originLabel(door.category) },
      door.color ? { icon: "color", label: door.color } : null,
      door.size ? { icon: "size", label: door.size } : null
    ].filter(Boolean);
    chips.innerHTML = chipItems
      .map((item) => `<span>${iconSvg(item.icon)} ${esc(item.label)}</span>`)
      .join("");
  }

  const specs = document.getElementById("doorSpecs");
  if (specs) {
    const rows = [
      { icon: "model", label: "Модел", value: model },
      { icon: "factory", label: "Производство", value: origin },
      { icon: "color", label: "Цвят", value: color },
      { icon: "size", label: "Размер", value: size }
    ];
    specs.innerHTML = rows.map((row) => `
      <div class="door-spec">
        ${iconSvg(row.icon)}
        <div>
          <span>${esc(row.label)}</span>
          <strong>${esc(row.value)}</strong>
        </div>
      </div>
    `).join("");
  }

  const image = document.getElementById("doorImage");
  if (image && door.id) {
    image.src = `assets/images/doors/${door.id}.png?v=2`;
    image.alt = title;
  }

  const highlightsEl = document.getElementById("doorHighlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = highlights.map((item) => `
      <li>
        ${iconSvg(item.icon)}
        <span>${esc(item.label)}</span>
      </li>
    `).join("");
  }

  const description = document.getElementById("doorDescription");
  const descriptionBlock = document.getElementById("doorDescriptionBlock");
  const paragraphs = splitSentences(body, 5).map(cleanCopy).filter(Boolean);
  if (description && descriptionBlock) {
    if (!paragraphs.length) {
      descriptionBlock.hidden = true;
    } else {
      descriptionBlock.hidden = false;
      description.innerHTML = paragraphs.map((item) => `<p>${esc(item)}</p>`).join("");
    }
  }

  const includedList = document.getElementById("doorIncludedList");
  const includedBlock = document.getElementById("doorIncludedBlock");
  if (includedList && includedBlock) {
    if (!included.length) {
      includedBlock.hidden = true;
    } else {
      includedBlock.hidden = false;
      includedList.innerHTML = included.map((item) => `
        <li>
          ${iconSvg(kitIcon(item))}
          <span>${esc(item)}</span>
        </li>
      `).join("");
    }
  }

  renderSerieBlock(door.serie, seriesData);

  const inquiry = document.getElementById("doorInquiryLink");
  if (inquiry) {
    const params = new URLSearchParams();
    params.set("topic", "door");
    if (door.id) params.set("id", door.id);
    if (door.model) params.set("model", door.model);
    if (door.serie) params.set("serie", door.serie);
    if (door.color) params.set("color", door.color);
    if (door.size) params.set("size", door.size);
    const label = inquiry.childNodes[inquiry.childNodes.length - 1];
    inquiry.href = `page-contact.html?${params.toString()}`;
    if (label && label.nodeType === Node.TEXT_NODE) {
      label.textContent = " Запитване";
    }
  }

  const seoTitle = title
    ? `${title} — врата Пазарджик | ДИДАЕМ`
    : "Врата Пазарджик | ДИДАЕМ";
  const seoDescription = lead
    ? `${title}. ${lead} Доставка и монтаж на врати в Пазарджик.`
    : `${title}${door.color ? ` — цвят ${door.color}` : ""}. Купете врата с доставка и монтаж в Пазарджик от ДИДАЕМ.`;

  document.title = seoTitle;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) {
    const clean = seoDescription.replace(/\s+/g, " ").trim();
    meta.content = clean.length > 158 ? `${clean.slice(0, 157).replace(/\s+\S*$/, "")}…` : clean;
  }

  if (window.DIDAEM_SEO?.setProductSchema) {
    window.DIDAEM_SEO.setProductSchema({
      id: door.id,
      serie: door.serie,
      model: door.model,
      color: door.color,
      lead: lead || door.description || ""
    });
  }

  const doorImage = document.getElementById("doorImage");
  if (doorImage && title) {
    doorImage.alt = `${title}${door.color ? ` — ${door.color}` : ""} | врата Пазарджик`;
  }

  document.getElementById("doorLayout")?.removeAttribute("hidden");
};

const fetchJson = async (paths) => {
  let lastError;
  for (const path of paths) {
    try {
      const response = await fetch(path, { cache: "no-store" });
      if (!response.ok) continue;
      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("Failed to load JSON");
};

document.addEventListener("DOMContentLoaded", async () => {
  const doorId = new URLSearchParams(window.location.search).get("id");
  if (!doorId) {
    showMissing();
    return;
  }

  try {
    const [doorsData, seriesData] = await Promise.all([
      fetchJson(["doors.json", "./doors.json", "../doors.json"]),
      fetchJson(["series.json", "./series.json", "../series.json"]).catch(() => [])
    ]);
    const door = doorsData.map(normalizeDoor).find((item) => item.id === doorId);
    if (!door) {
      showMissing();
      return;
    }
    renderDoor(door, Array.isArray(seriesData) ? seriesData : []);
  } catch (error) {
    console.error(error);
    showMissing();
  }
});
