import { legalPages, CONTACT_EMAIL, TERMS_VERSION } from "./legal-content.js";

function brandEyesSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "brand-eyes");
  svg.setAttribute("viewBox", "0 0 56 28");
  svg.setAttribute("width", "30");
  svg.setAttribute("height", "15");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  const parts = [
    ["circle", { cx: "13", cy: "14", r: "10", fill: "none", stroke: "currentColor", "stroke-width": "4.2" }],
    ["circle", { cx: "13", cy: "14", r: "3.6", fill: "currentColor" }],
    ["circle", { cx: "43", cy: "14", r: "10", fill: "none", stroke: "currentColor", "stroke-width": "4.2" }],
    ["circle", { cx: "43", cy: "14", r: "3.6", fill: "currentColor" }],
  ];

  parts.forEach(function (part) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", part[0]);
    Object.keys(part[1]).forEach(function (key) {
      el.setAttribute(key, part[1][key]);
    });
    svg.appendChild(el);
  });

  return svg;
}

function mountSiteHeader(homeHref) {
  if (document.querySelector(".site-header")) {
    return;
  }

  const header = document.createElement("header");
  header.className = "site-header";

  const inner = document.createElement("div");
  inner.className = "header-inner";

  const logo = document.createElement("a");
  logo.className = "logo";
  logo.href = homeHref;
  logo.setAttribute("aria-label", "WAYFLOO 首頁");

  const text = document.createElement("span");
  text.className = "brand-text";
  text.textContent = "WAYFL";
  logo.appendChild(text);
  logo.appendChild(brandEyesSvg());

  const home = document.createElement("a");
  home.className = "header-home";
  home.href = homeHref;
  home.textContent = "回首頁";

  inner.appendChild(logo);
  inner.appendChild(home);
  header.appendChild(inner);
  document.body.insertBefore(header, document.body.firstChild);
}

export function renderPage(slug) {
  const page = legalPages[slug];
  const root = document.querySelector("#app");
  root.textContent = "";

  mountSiteHeader("/");

  const wrap = document.createElement("div");
  wrap.className = "wrap";

  const brand = document.createElement("div");
  brand.className = "brand";
  brand.textContent = "WAYFLOO";
  wrap.appendChild(brand);

  if (!page) {
    const missing = document.createElement("h1");
    missing.textContent = "找不到這個頁面";
    wrap.appendChild(missing);
    root.appendChild(wrap);
    return;
  }

  document.title = page.title + "｜WAYFLOO";

  const title = document.createElement("h1");
  title.textContent = page.documentTitle || page.title;
  wrap.appendChild(title);

  const meta = document.createElement("p");
  meta.className = "muted";
  let metaText = "";
  if (page.updatedAt) {
    metaText = "最後更新日期：" + page.updatedAt;
  }
  if (page.version) {
    metaText = metaText
      ? metaText + "｜版本 " + page.version
      : "版本 " + page.version;
  }
  if (!metaText) {
    metaText = "條款版本 " + TERMS_VERSION;
  }
  meta.textContent = metaText;
  wrap.appendChild(meta);

  page.sections.forEach(function (section) {
    if (section.todo) return;
    const block = document.createElement(section.todo ? "div" : "section");
    if (section.todo) {
      block.className = "todo";
    }
    const heading = document.createElement("h2");
    heading.textContent = section.title;
    block.appendChild(heading);

    (section.paragraphs || []).forEach(function (paragraph) {
      const p = document.createElement("p");
      p.textContent = paragraph;
      block.appendChild(p);
    });

    if (section.items && section.items.length > 0) {
      const list = document.createElement("ul");
      section.items.forEach(function (item) {
        const li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
      });
      block.appendChild(list);
    }

    wrap.appendChild(block);
  });

  if (slug === "contact" && CONTACT_EMAIL) {
    const mail = document.createElement("p");
    const link = document.createElement("a");
    link.href = "mailto:" + CONTACT_EMAIL;
    link.textContent = CONTACT_EMAIL;
    mail.appendChild(link);
    wrap.appendChild(mail);
  }

  const nav = document.createElement("nav");
  const links = [
    ["/", "首頁"],
    ["/terms/", "使用條款"],
    ["/privacy/", "隱私權政策"],
    ["/community/", "社群規範"],
    ["/contact/", "聯絡我們"],
    ["/deletion/", "刪除帳號說明"],
    ["/account-deletion.html", "刪除帳號"],
  ];
  links.forEach(function (item) {
    const a = document.createElement("a");
    a.className = "secondary";
    a.href = item[0];
    a.textContent = item[1];
    nav.appendChild(a);
  });
  wrap.appendChild(nav);
  root.appendChild(wrap);
}
