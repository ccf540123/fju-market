import { legalPages, CONTACT_EMAIL, TERMS_VERSION } from "./legal-content.js";

function brandEyesSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "brand-eyes");
  svg.setAttribute("viewBox", "131 326 762 372");
  svg.setAttribute("width", "30");
  svg.setAttribute("height", "15");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
  g.setAttribute("fill", "currentColor");

  const leftRing = document.createElementNS("http://www.w3.org/2000/svg", "path");
  leftRing.setAttribute("fill-rule", "evenodd");
  leftRing.setAttribute(
    "d",
    "M 317 326 a 186 186 0 1 0 0 372 a 186 186 0 1 0 0 -372 z M 317 387 a 125 125 0 1 0 0 250 a 125 125 0 1 0 0 -250 z"
  );
  const leftPupil = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  leftPupil.setAttribute("cx", "364.5");
  leftPupil.setAttribute("cy", "512");
  leftPupil.setAttribute("r", "51.5");

  const rightRing = document.createElementNS("http://www.w3.org/2000/svg", "path");
  rightRing.setAttribute("fill-rule", "evenodd");
  rightRing.setAttribute(
    "d",
    "M 707 326 a 186 186 0 1 0 0 372 a 186 186 0 1 0 0 -372 z M 707 387 a 125 125 0 1 0 0 250 a 125 125 0 1 0 0 -250 z"
  );
  const rightPupil = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  rightPupil.setAttribute("cx", "754.5");
  rightPupil.setAttribute("cy", "512");
  rightPupil.setAttribute("r", "51.5");

  g.appendChild(leftRing);
  g.appendChild(leftPupil);
  g.appendChild(rightRing);
  g.appendChild(rightPupil);
  svg.appendChild(g);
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
