import { family, familyStart, type FamilyPerson } from "./family-data";
import { orderedParents } from "./family-parent-layout";

import { birthKey, households } from './family-households';
const root = document.documentElement;
const themeButton = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
const storedTheme = localStorage.getItem("theme");
const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
const themeLabel = document.querySelector<HTMLElement>("[data-theme-label]");
const themeIcon = document.querySelector<HTMLElement>("[data-theme-icon]");

if (storedTheme === "dark" || (!storedTheme && prefersDark)) root.classList.add("dark");

const updateThemeButton = () => {
  const dark = root.classList.contains("dark");
  if (themeButton) themeButton.ariaLabel = `Switch to ${dark ? "light" : "dark"} theme`;
  if (themeLabel) themeLabel.textContent = dark ? "Light" : "Dark";
  if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
};

updateThemeButton();

themeButton?.addEventListener("click", () => {
  root.classList.toggle("dark");
  localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
});

const search = document.querySelector<HTMLInputElement>("[data-post-search]");
const cards = [...document.querySelectorAll<HTMLElement>("[data-post-card]")];
const empty = document.querySelector<HTMLElement>("[data-search-empty]");

search?.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const match = !query || (card.dataset.search ?? "").includes(query);
    card.hidden = !match;
    if (match) visible++;
  });
  document.querySelectorAll<HTMLElement>("[data-year-group]").forEach((group) => {
    group.hidden = !group.querySelector("[data-post-card]:not([hidden])");
  });
  empty?.classList.toggle("hidden", visible !== 0);
});

const familyExplorer = document.querySelector<HTMLElement>("[data-family-explorer]");

if (familyExplorer) {
  const focus = familyExplorer.querySelector<HTMLElement>("[data-family-focus]")!;
  const children = familyExplorer.querySelector<HTMLElement>("[data-family-children]")!;
  const parents = familyExplorer.querySelector<HTMLElement>("[data-family-parents]")!;
  const connector = familyExplorer.querySelector<HTMLElement>(".family-connector")!;
  const parentConnector = familyExplorer.querySelector<HTMLElement>(".family-parent-connector")!;
  const escape = (value: string) => value.replace(/[&<>"']/g, (char) => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]!));

  const orderedFacts = (person: FamilyPerson) => [...person.facts].sort((left, right) => {
    const rank = (fact: string) => fact.startsWith("Born") ? 0 : fact.startsWith("Married") ? 1 : fact.startsWith("Died") ? 2 : 3;
    return rank(left) - rank(right);
  });

  const facts = (person: FamilyPerson) => person.facts.length
    ? `<ul class="family-facts">${orderedFacts(person).map((fact) => `<li>${escape(fact)}</li>`).join("")}</ul>`
    : "";

  const notes = (person: FamilyPerson) => {
    const sources = [...(person.source ? [person.source] : []), ...(person.sources ?? [])];
    if (!person.notes?.length && !sources.length) return "";
    return `<div class="family-notes">${(person.notes ?? []).map(note => `<p>${escape(note)}</p>`).join("")}${sources.map(source => `<a href="${escape(source.url)}">${escape(source.label)} ↗</a>`).join(" · ")}</div>`;
  };

  const familySummary = (node: FamilyPerson) => {
    const parts: string[] = [];
    if (node.spouses.length) parts.push(`${node.spouses.length} ${node.spouses.length === 1 ? "spouse" : "spouses"}`);
    if (node.children.length) parts.push(`${node.children.length} named ${node.children.length === 1 ? "child" : "children"}`);
    return parts.join(" / ");
  };

  const personCard = (id: string, relation: string, extraClass = "") => {
    const person = family[id];
    const summary = familySummary(person);
    return `<button type="button" class="family-person ${extraClass}" data-family-id="${id}"><span>${relation}</span><strong>${escape(person.name)}</strong>${person.facts.length ? `<ul class="family-card-facts">${orderedFacts(person).map((fact) => `<li>${escape(fact)}</li>`).join("")}</ul>` : ""}${summary ? `<em>${summary}</em>` : ""}</button>`;
  };

  const renderFamily = (id: string, updateHash = true) => {
    const node = family[id];
    if (!node) return;
    focus.innerHTML = `<div class="family-member family-member--primary"><span>Selected</span><h2>${escape(node.name)}</h2></div>`;
    parents.innerHTML = orderedParents(node).map(parent => personCard(parent, "Parent", "family-person--parent")).join("");
    const groups = households(id, family);
    children.innerHTML = [...groups].map(([other, ids]) => {
      const partner = other.split('|').filter(Boolean).map(key =>
        personCard(key, node.spouses.includes(key) ? "Spouse" : "Other parent")).join("");
      const title = other ? `Children of ${[id, ...other.split('|')].map(key => escape(family[key].name)).join(" and ")}`
        : `Children of ${escape(node.name)} · other parent unrecorded`;
      const additional = (node.knownChildCounts?.[other] ?? 0) - ids.length;
      const partialOrder = ids.length > 1 && !ids.every(child => family[child].birthOrder !== undefined);
      const unknownDates = partialOrder && ids.some(child => !Number.isFinite(birthKey(family[child])));
      const orderNote = unknownDates ? "<p>Children with recorded birth dates appear first. The remaining birth order is unknown.</p>" : "";
      const countNote = additional > 0 ? `<p>${additional} additional ${additional === 1 ? 'child' : 'children'} documented. Names await confirmation.</p>` : "";
      return `<section class="family-household">${partner}${ids.length || additional > 0 ? `<h3>${title}</h3>${orderNote}<div class="family-child-list">${ids.map(child => personCard(child, "Child")).join("")}</div>${countNote}` : ""}</section>`;
    }).join("");
    connector.hidden = groups.size === 0;
    const details = familyExplorer.querySelector<HTMLElement>('[data-family-details]')!;
    details.innerHTML = `<h2>About ${escape(node.name)}</h2>${facts(node)}${notes(node)}`;
    parentConnector.hidden = node.parents.length === 0;
    if (updateHash) {
      history.pushState(null, "", `#${id}`);
      focus.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  familyExplorer.addEventListener("click", (event) => {
    const target = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-family-id]");
    if (!target?.dataset.familyId) return;
    renderFamily(target.dataset.familyId);
  });

  const search = familyExplorer.querySelector<HTMLInputElement>("[data-family-search]")!;
  const options = familyExplorer.querySelector<HTMLDataListElement>("[data-family-options]")!;
  const names = new Map(Object.entries(family).map(([id, person]) => [
    `${person.name} — ${person.facts.find(f => f.startsWith('Born')) ?? 'birth unknown'} [${id}]`, id
  ]));
  for (const label of [...names.keys()].sort()) {
    const option = document.createElement('option');
    option.value = label;
    options.append(option);
  }
  const selectSearchResult = () => {
    const id = names.get(search.value);
    if (id) { renderFamily(id); search.value = ''; }
  };
  search.addEventListener('input', selectSearchResult);
  search.addEventListener('change', selectSearchResult);
  window.addEventListener('popstate', () => renderFamily(family[location.hash.slice(1)] ? location.hash.slice(1) : familyStart, false));
  window.addEventListener('hashchange', () => renderFamily(location.hash.slice(1), false));

  const initialID = location.hash.slice(1);
  renderFamily(family[initialID] ? initialID : familyStart, false);
}

const articleImages = [...document.querySelectorAll<HTMLImageElement>(".prose-custom img")];

if (articleImages.length) {
  const dialog = document.createElement("dialog");
  dialog.className = "image-lightbox";
  dialog.setAttribute("aria-label", "Expanded image viewer");
  dialog.innerHTML = `
    <div class="image-lightbox__bar">
      <span data-lightbox-count aria-live="polite"></span>
      <div class="flex items-center gap-2">
        <button class="image-lightbox__button" type="button" data-lightbox-previous aria-label="Previous image">←</button>
        <button class="image-lightbox__button" type="button" data-lightbox-zoom>Actual size</button>
        <button class="image-lightbox__button" type="button" data-lightbox-next aria-label="Next image">→</button>
        <button class="image-lightbox__button" type="button" data-lightbox-close>Close</button>
      </div>
    </div>
    <div class="image-lightbox__stage" data-lightbox-stage>
      <img class="image-lightbox__image" data-lightbox-image alt="">
    </div>`;
  document.body.append(dialog);

  const expanded = dialog.querySelector<HTMLImageElement>("[data-lightbox-image]")!;
  const count = dialog.querySelector<HTMLElement>("[data-lightbox-count]")!;
  const zoom = dialog.querySelector<HTMLButtonElement>("[data-lightbox-zoom]")!;
  let active = 0;

  const show = (index: number) => {
    active = (index + articleImages.length) % articleImages.length;
    const source = articleImages[active];
    expanded.src = source.currentSrc || source.src;
    expanded.alt = source.alt;
    expanded.dataset.zoomed = "false";
    zoom.textContent = "Actual size";
    count.textContent = `${active + 1} / ${articleImages.length}${source.alt ? ` · ${source.alt}` : ""}`;
  };

  articleImages.forEach((image, index) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `${image.alt || "Article image"}. Open larger view.`);
    const open = (event: Event) => {
      event.preventDefault();
      show(index);
      dialog.showModal();
    };
    image.addEventListener("click", open);
    image.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") open(event);
    });
  });

  dialog.querySelector("[data-lightbox-close]")?.addEventListener("click", () => dialog.close());
  dialog.querySelector("[data-lightbox-previous]")?.addEventListener("click", () => show(active - 1));
  dialog.querySelector("[data-lightbox-next]")?.addEventListener("click", () => show(active + 1));
  dialog.querySelector("[data-lightbox-stage]")?.addEventListener("click", (event) => {
    if (event.target !== expanded) dialog.close();
  });
  expanded.addEventListener("click", () => {
    const zoomed = expanded.dataset.zoomed === "true";
    expanded.dataset.zoomed = String(!zoomed);
    zoom.textContent = zoomed ? "Actual size" : "Fit screen";
  });
  zoom.addEventListener("click", () => expanded.click());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
    if (event.key === "ArrowLeft") show(active - 1);
    if (event.key === "ArrowRight") show(active + 1);
  });
}

const robinsLine = document.querySelector<HTMLOListElement>("[data-robins-line]");
if (robinsLine) {
  const generations = [
    ["james-robins-baker", "elizabeth-wale", "South Petherton · baker and confectioner"],
    ["john-robins-dock-clerk", "margaret-perkins", "Penarth · dock clerk"],
    ["samuel-john-robins", "louisa-martha-attwood", "Wales, Yorkshire and Ontario · Baptist minister"],
    ["gwendolyn-louise-robins", "herbert-layton-mainguy", "Ottawa · civil service sorter"],
  ];
  const profileLink = (id: string) => {
    const link = document.createElement("a");
    link.href = "/family/#" + id;
    link.textContent = family[id].name;
    return link;
  };
  generations.forEach(([id, spouse, detail], index) => {
    const row = document.createElement("li");
    const couple = document.createElement("strong");
    couple.append(profileLink(id), " and ", profileLink(spouse));
    const place = document.createElement("p");
    place.textContent = detail;
    const children = document.createElement("ul");
    for (const child of family[id].children) {
      if (!family[child].parents.includes(spouse)) continue;
      const item = document.createElement("li");
      const link = profileLink(child);
      if (child === generations[index + 1]?.[0]) {
        const direct = document.createElement("strong");
        direct.append(link);
        item.append(direct);
      } else {
        item.append(link);
      }
      children.append(item);
    }
    row.append(couple, place, children);
    robinsLine.append(row);
  });
}
