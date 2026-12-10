(() => {
  const ORIGIN = "https://didaem.com";
  const LOGO = `${ORIGIN}/assets/images/logo.png`;
  const DEFAULT_IMAGE = `${ORIGIN}/assets/images/interior__project-img-6-min.jpg`;
  const FACEBOOK = "https://www.facebook.com/profile.php?id=100057073434895";

  const page = document.body?.dataset?.page || "home";

  const ensureMeta = (attr, key, content) => {
    if (!content) return;
    let el = document.head.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  };

  const ensureLink = (rel, href) => {
    if (!href) return;
    let el = document.head.querySelector(`link[rel="${rel}"]`);
    if (!el) {
      el = document.createElement("link");
      el.setAttribute("rel", rel);
      document.head.appendChild(el);
    }
    el.setAttribute("href", href);
  };

  const upsertJsonLd = (id, data) => {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
  };

  const absoluteUrl = (path = "") => {
    if (!path) return ORIGIN + "/";
    if (/^https?:\/\//i.test(path)) return path;
    return `${ORIGIN}/${path.replace(/^\//, "")}`;
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness", "Store"],
    "@id": `${ORIGIN}/#business`,
    name: "ДИДАЕМ",
    alternateName: ["Didaem", "Диадем", "Diadem Pazardzhik"],
    url: `${ORIGIN}/`,
    logo: LOGO,
    image: [LOGO, DEFAULT_IMAGE],
    telephone: "+359895962377",
    email: ["diadem@abv.bg", "info@didaem.com"],
    priceRange: "$$",
    currenciesAccepted: "BGN",
    paymentAccepted: "Cash, Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Генерал Гурко 26",
      addressLocality: "Пазарджик",
      postalCode: "4400",
      addressRegion: "Пазарджик",
      addressCountry: "BG"
    },
    location: [
      {
        "@type": "Place",
        name: "ДИДАЕМ — ул. Генерал Гурко 26",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ул. Генерал Гурко 26",
          addressLocality: "Пазарджик",
          postalCode: "4400",
          addressRegion: "Пазарджик",
          addressCountry: "BG"
        }
      },
      {
        "@type": "Place",
        name: "ДИДАЕМ — ул. Генерал Гурко 28–30",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ул. Генерал Гурко 28–30",
          addressLocality: "Пазарджик",
          postalCode: "4400",
          addressRegion: "Пазарджик",
          addressCountry: "BG"
        }
      }
    ],
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.1928,
      longitude: 24.3336
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "13:30"
      }
    ],
    areaServed: [
      { "@type": "City", name: "Пазарджик" },
      { "@type": "AdministrativeArea", name: "Област Пазарджик" }
    ],
    sameAs: [FACEBOOK],
    knowsAbout: [
      "врати Пазарджик",
      "блиндирани врати",
      "интериорни врати",
      "ламиниран паркет Пазарджик",
      "монтаж на паркет",
      "вътрешни ремонти",
      "външни ремонти",
      "плочки",
      "фасади"
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Услуги ДИДАЕМ Пазарджик",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Врати с доставка и монтаж",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Блиндирани врати Пазарджик" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Интериорни врати Пазарджик" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Монтаж на врати" } }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Паркет и ламинат",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ламиниран паркет Пазарджик" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Доставка и монтаж на паркет" } }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Ремонти",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Вътрешни ремонти Пазарджик" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Външни ремонти Пазарджик" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Плочки и фасади" } }
          ]
        }
      ]
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+359895962377",
      contactType: "customer service",
      areaServed: "BG",
      availableLanguage: ["Bulgarian"]
    }
  };

  const breadcrumbsByPage = {
    home: [{ name: "Начало", path: "/" }],
    catalog: [
      { name: "Начало", path: "/" },
      { name: "Каталог врати Пазарджик", path: "/catalog-blind-doors.html" }
    ],
    door: [
      { name: "Начало", path: "/" },
      { name: "Каталог врати", path: "/catalog-blind-doors.html" },
      { name: "Врата", path: "/page-door-detail.html" }
    ],
    laminate: [
      { name: "Начало", path: "/" },
      { name: "Паркет и ламинат Пазарджик", path: "/page-laminate.html" }
    ],
    repairs: [
      { name: "Начало", path: "/" },
      { name: "Ремонти Пазарджик", path: "/page-repairs.html" }
    ],
    about: [
      { name: "Начало", path: "/" },
      { name: "За нас", path: "/page-about.html" }
    ],
    contact: [
      { name: "Начало", path: "/" },
      { name: "Контакт", path: "/page-contact.html" }
    ]
  };

  const makeBreadcrumbs = (items) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  });

  const INDEX = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const NOINDEX = "noindex, follow";
  const initialTitle = document.title;
  const initialDescription = document.querySelector('meta[name="description"]')?.getAttribute("content") || "";

  const productionLabel = (value) => {
    if (value === "turkish") return "Турски";
    if (value === "china") return "Китайски";
    if (value === "bulgarian") return "Български";
    return "";
  };

  window.DIDAEM_SEO = {
    ORIGIN,
    LOGO,
    DEFAULT_IMAGE,
    absoluteUrl,
    ensureMeta,
    ensureLink,
    upsertJsonLd,
    setSocial({ title, description, url, image, type = "website" }) {
      const finalUrl = absoluteUrl(url);
      const finalImage = absoluteUrl(image || DEFAULT_IMAGE);
      ensureLink("canonical", finalUrl);
      ensureMeta("property", "og:locale", "bg_BG");
      ensureMeta("property", "og:type", type);
      ensureMeta("property", "og:site_name", "ДИДАЕМ");
      ensureMeta("property", "og:title", title);
      ensureMeta("property", "og:description", description);
      ensureMeta("property", "og:url", finalUrl);
      ensureMeta("property", "og:image", finalImage);
      ensureMeta("property", "og:image:alt", title);
      ensureMeta("name", "twitter:card", "summary_large_image");
      ensureMeta("name", "twitter:title", title);
      ensureMeta("name", "twitter:description", description);
      ensureMeta("name", "twitter:image", finalImage);
    },
    setProductSchema(door) {
      if (!door?.id) return;
      const title = [door.serie, door.model].filter(Boolean).join(" / ") || "Врата";
      const url = absoluteUrl(`page-door-detail.html?id=${encodeURIComponent(door.id)}`);
      const image = absoluteUrl(`assets/images/doors/${door.id}.png`);
      const description =
        door.lead ||
        `${title}${door.color ? ` — цвят ${door.color}` : ""}. Врата с доставка и монтаж в Пазарджик от ДИДАЕМ.`;

      const product = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: title,
        description,
        sku: door.id,
        url,
        image: [image],
        brand: { "@type": "Brand", name: "ДИДАЕМ" },
        color: door.color || undefined,
        category: "Врати",
        material: door.serie || undefined,
        areaServed: { "@type": "City", name: "Пазарджик" }
      };
      const price = Number(String(door.price || "").replace(/[^\d.]/g, ""));
      if (door.showPrice && price > 0) {
        product.offers = {
          "@type": "Offer",
          url,
          priceCurrency: "BGN",
          price: price.toFixed(2),
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${ORIGIN}/#business` }
        };
      }
      upsertJsonLd("seo-product", product);

      upsertJsonLd(
        "seo-breadcrumbs",
        makeBreadcrumbs([
          { name: "Начало", path: "/" },
          { name: "Каталог врати", path: "/catalog-blind-doors.html" },
          { name: title, path: `page-door-detail.html?id=${encodeURIComponent(door.id)}` }
        ])
      );

      window.DIDAEM_SEO.setSocial({
        title: `${title} — врата Пазарджик | ДИДАЕМ`,
        description,
        url: `page-door-detail.html?id=${encodeURIComponent(door.id)}`,
        image,
        type: "product"
      });
    },
    setCatalogItems(items, total, start = 0) {
      if (!Array.isArray(items) || !items.length) return;
      upsertJsonLd("seo-catalog-items", {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Каталог врати Пазарджик",
        numberOfItems: total || items.length,
        itemListElement: items.map((door, index) => ({
          "@type": "ListItem",
          position: start + index + 1,
          name: [door.serie, door.model, door.color].filter(Boolean).join(" "),
          url: absoluteUrl(`page-door-detail.html?id=${encodeURIComponent(door.id)}`)
        }))
      });
    },
    syncCatalogQuery(resultCount) {
      if (page !== "catalog") return;
      const params = new URLSearchParams(window.location.search);
      const production = params.get("production") || "";
      const serie = params.get("serie") || "";
      const category = params.get("category") || "";
      const thin = ["bath", "fire", "service"].includes(category);
      const noResults = typeof resultCount === "number" && resultCount === 0;
      if (thin || noResults) {
        ensureMeta("name", "robots", NOINDEX);
        ensureLink("canonical", absoluteUrl("catalog-blind-doors.html"));
        return;
      }
      ensureMeta("name", "robots", INDEX);
      if (!serie && production !== "turkish" && production !== "china" && production !== "bulgarian") {
        document.title = initialTitle;
        ensureMeta("name", "description", initialDescription);
        ensureLink("canonical", absoluteUrl("catalog-blind-doors.html"));
        return;
      }
      const bits = [serie, productionLabel(production)].filter(Boolean);
      const label = bits.join(" ");
      const title = `${label} врати Пазарджик | ДИДАЕМ`;
      const description = `${label} врати с доставка и монтаж в Пазарджик от ДИДАЕМ. Изберете модел и изпратете запитване.`;
      document.title = title;
      ensureMeta("name", "description", description);
      const query = new URLSearchParams();
      if (serie) query.set("serie", serie);
      if (production === "turkish" || production === "china" || production === "bulgarian") query.set("production", production);
      window.DIDAEM_SEO.setSocial({
        title,
        description,
        url: `catalog-blind-doors.html?${query.toString()}`,
        image: DEFAULT_IMAGE
      });
    }
  };

  upsertJsonLd("seo-local-business", localBusiness);

  const crumbs = breadcrumbsByPage[page];
  if (crumbs && page !== "door") {
    upsertJsonLd("seo-breadcrumbs", makeBreadcrumbs(crumbs));
  }

  ensureMeta("name", "geo.region", "BG-13");
  ensureMeta("name", "geo.placename", "Пазарджик");
  ensureMeta("name", "geo.position", "42.1928;24.3336");
  ensureMeta("name", "ICBM", "42.1928, 24.3336");
  ensureMeta("name", "robots", INDEX);

  const params = new URLSearchParams(window.location.search);
  if (page === "door" && !params.get("id")) {
    ensureMeta("name", "robots", NOINDEX);
    document.title = "Вратата не е намерена | ДИДАЕМ";
  }
  if (page === "contact" && params.toString()) {
    ensureMeta("name", "robots", NOINDEX);
    ensureLink("canonical", absoluteUrl("page-contact.html"));
  }
  if (page === "catalog") {
    window.DIDAEM_SEO.syncCatalogQuery();
  }
})();
