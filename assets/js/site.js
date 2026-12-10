document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  const menuBtn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".site-nav");
  const setMenu = (open) => {
    if (!menuBtn || !nav) return;
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        window.setTimeout(() => setMenu(false), 0);
      });
    });
  }

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 761px)").matches) setMenu(false);
  });

  document.querySelectorAll(".nav-drop").forEach((drop) => {
    const button = drop.querySelector(".nav-drop__btn");
    if (!button) return;

    button.addEventListener("click", (event) => {
      event.preventDefault();
      event.stopPropagation();
      const open = !drop.classList.contains("is-open");
      document.querySelectorAll(".nav-drop.is-open").forEach((item) => {
        if (item !== drop) {
          item.classList.remove("is-open");
          item.querySelector(".nav-drop__btn")?.setAttribute("aria-expanded", "false");
        }
      });
      drop.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  const closeDrops = () => {
    document.querySelectorAll(".nav-drop.is-open").forEach((drop) => {
      drop.classList.remove("is-open");
      drop.querySelector(".nav-drop__btn")?.setAttribute("aria-expanded", "false");
    });
  };

  document.addEventListener("click", (event) => {
    if (event.target.closest(".nav-drop")) return;
    closeDrops();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeDrops();
    setMenu(false);
  });

  const heroImage = document.querySelector("[data-hero-image]");
  document.querySelectorAll("[data-hero-src]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!heroImage) return;
      heroImage.src = button.dataset.heroSrc;
      document.querySelectorAll("[data-hero-src]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
    });
  });

  const form = document.getElementById("contactForm");
  if (!form) return;

  const params = new URLSearchParams(window.location.search);
  const subjectEl = document.getElementById("subject");
  const messageEl = document.getElementById("message");
  const attachBox = document.getElementById("contactAttach");
  const attachImage = document.getElementById("attachImage");
  const attachTitle = document.getElementById("attachTitle");
  const attachMeta = document.getElementById("attachMeta");
  const attachLink = document.getElementById("attachLink");
  const attachClear = document.getElementById("attachClear");
  const productIdEl = document.getElementById("productId");
  const productUrlEl = document.getElementById("productUrl");
  const productLabelEl = document.getElementById("productLabel");

  const setValue = (el, value) => {
    if (el && !el.value) el.value = value;
  };

  const clearAttachedProduct = () => {
    if (attachBox) attachBox.hidden = true;
    if (attachImage) {
      attachImage.removeAttribute("src");
      attachImage.alt = "";
    }
    if (productIdEl) productIdEl.value = "";
    if (productUrlEl) productUrlEl.value = "";
    if (productLabelEl) productLabelEl.value = "";
    if (attachLink) attachLink.removeAttribute("href");
  };

  const attachProduct = ({ id, title, meta, image, url, subject, message }) => {
    if (productIdEl) productIdEl.value = id || "";
    if (productUrlEl) productUrlEl.value = url || "";
    if (productLabelEl) productLabelEl.value = title || "";

    if (attachBox && title) {
      attachBox.hidden = false;
      if (attachTitle) attachTitle.textContent = title;
      if (attachMeta) {
        attachMeta.textContent = meta || "";
        attachMeta.hidden = !meta;
      }
      if (attachImage) {
        if (image) {
          attachImage.src = image;
          attachImage.alt = title;
          attachImage.hidden = false;
        } else {
          attachImage.hidden = true;
        }
      }
      if (attachLink) {
        if (url) {
          attachLink.href = url;
          attachLink.hidden = false;
        } else {
          attachLink.hidden = true;
        }
      }
    }

    if (subject) setValue(subjectEl, subject);
    if (message) setValue(messageEl, message);
  };

  const topic = params.get("topic") || "";
  const model = params.get("model") || "";
  const serie = params.get("serie") || "";
  const color = params.get("color") || "";
  const size = params.get("size") || "";
  const id = params.get("id") || "";
  const look = params.get("look") || "";
  const service = params.get("service") || "";

  if (id || model || topic === "door") {
    const fullModel = [serie, model].filter(Boolean).join(" / ") || "Врата";
    const metaParts = [color, size].filter(Boolean);
    const relativeUrl = id ? `page-door-detail.html?id=${encodeURIComponent(id)}` : "";
    const absoluteUrl = relativeUrl
      ? `${window.location.origin}${window.location.pathname.replace(/[^/]*$/, "")}${relativeUrl}`
      : "";
    attachProduct({
      id,
      title: fullModel,
      meta: metaParts.join(" · "),
      image: id ? `assets/images/doors/${id}.png?v=2` : "",
      url: relativeUrl,
      subject: `Запитване за врата ${fullModel}`,
      message: [
        "Здравейте,",
        `Интересувам се от модел ${fullModel}.`,
        color ? `Цвят: ${color}.` : "",
        size ? `Размер: ${size}.` : "",
        absoluteUrl ? `Линк към продукта: ${absoluteUrl}` : "",
        "Моля за цена, наличност, срок за доставка и монтаж.",
        "Благодаря!"
      ].filter(Boolean).join("\n")
    });
  } else if (topic === "parquet") {
    const lookLabels = {
      "light-oak": "светъл дъб",
      honey: "медено кафяв",
      walnut: "тъмен орех",
      natural: "натурален мат",
      "wide-plank": "широка дъска",
      classic: "класически декор"
    };
    const lookLabel = lookLabels[look] || "";
    const imageMap = {
      "light-oak": "assets/images/parquet/parquet-light-oak.jpg",
      honey: "assets/images/parquet/parquet-honey.jpg",
      walnut: "assets/images/parquet/parquet-walnut.jpg",
      natural: "assets/images/parquet/parquet-natural.jpg",
      "wide-plank": "assets/images/parquet/parquet-wide.jpg",
      classic: "assets/images/parquet/parquet-classic.jpg"
    };
    const title = lookLabel ? `Паркет — ${lookLabel}` : "Ламиниран паркет";
    attachProduct({
      id: look || "parquet",
      title,
      meta: "Доставка и монтаж в Пазарджик",
      image: imageMap[look] || "assets/images/parquet/parquet-hero.jpg",
      url: "page-laminate.html",
      subject: lookLabel ? `Запитване за паркет — ${lookLabel}` : "Запитване за ламиниран паркет",
      message: lookLabel
        ? `Здравейте,\nИнтересувам се от ламиниран паркет в посока „${lookLabel}“.\nМоля за варианти, цена на м², доставка и монтаж в Пазарджик.\nБлагодаря!`
        : "Здравейте,\nИнтересувам се от ламиниран паркет.\nМоля за варианти по цвят и клас на износване, цена на м², доставка и монтаж в Пазарджик.\nБлагодаря!"
    });
  } else if (topic === "repairs") {
    const serviceLabels = {
      interior: "вътрешни ремонти",
      exterior: "външни ремонти",
      tiles: "плочки",
      facade: "фасади",
      bathroom: "ремонт на баня",
      drywall: "гипсокартон и шпакловка"
    };
    const imageMap = {
      interior: "assets/images/repairs/repair-interior.jpg",
      exterior: "assets/images/repairs/repair-exterior.jpg",
      tiles: "assets/images/repairs/repair-tiles.jpg",
      facade: "assets/images/repairs/repair-facade.jpg",
      bathroom: "assets/images/repairs/repair-bathroom.jpg",
      drywall: "assets/images/repairs/repair-drywall.jpg"
    };
    const serviceLabel = serviceLabels[service] || "";
    const title = serviceLabel ? `Ремонт — ${serviceLabel}` : "Ремонт";
    attachProduct({
      id: service || "repairs",
      title,
      meta: "Оглед и оферта в Пазарджик",
      image: imageMap[service] || "assets/images/interior__hero-img-3-min.jpg",
      url: "page-repairs.html",
      subject: serviceLabel ? `Запитване за ремонт — ${serviceLabel}` : "Запитване за ремонт",
      message: serviceLabel
        ? `Здравейте,\nИнтересувам се от ${serviceLabel}.\nМоля за оглед и оферта в Пазарджик.\nБлагодаря!`
        : "Здравейте,\nИнтересувам се от ремонт (вътрешен/външен/плочки/фасада).\nМоля за оглед и оферта в Пазарджик.\nБлагодаря!"
    });
  }

  attachClear?.addEventListener("click", () => {
    clearAttachedProduct();
    if (subjectEl) subjectEl.value = "";
    if (messageEl) messageEl.value = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const note = document.getElementById("formNote");
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const subject = String(data.get("subject") || "Запитване от сайта").trim();
    const message = String(data.get("message") || "").trim();
    const productLabel = String(data.get("productLabel") || "").trim();
    const productUrl = String(data.get("productUrl") || "").trim();
    const productId = String(data.get("productId") || "").trim();

    if (!name || !email || !message) {
      if (note) {
        note.className = "form-note is-bad";
        note.textContent = "Попълнете име, имейл и съобщение.";
      }
      return;
    }

    const absoluteProductUrl = productUrl
      ? (productUrl.startsWith("http")
        ? productUrl
        : `${window.location.origin}/${productUrl.replace(/^\//, "")}`)
      : "";

    const body = [
      `Име: ${name}`,
      `Имейл: ${email}`,
      phone ? `Телефон: ${phone}` : "",
      productLabel ? `Продукт: ${productLabel}` : "",
      productId ? `Код/ID: ${productId}` : "",
      absoluteProductUrl ? `Линк: ${absoluteProductUrl}` : "",
      "",
      message
    ].filter((line, index, list) => line !== "" || list[index - 1] !== "").join("\n");

    const href = `mailto:diadem@abv.bg?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;

    if (note) {
      note.className = "form-note is-ok";
      note.textContent = productLabel
        ? "Отваря се пощата ви със закачения продукт в съобщението. Ако не се появи, пишете на diadem@abv.bg."
        : "Отваря се пощата ви със съобщението. Ако не се появи, пишете на diadem@abv.bg.";
    }
  });
});
