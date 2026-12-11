import { family, familyStart, type FamilyPerson } from "./family-data";
import { orderedParents } from "./family-parent-layout";

import { birthKey, households, orderByBirth } from './family-households';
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

  const marriageRecord = /^(?:Philadelphia )?marriage record with\b/i;
  const orderedFacts = (person: FamilyPerson) => [...person.facts].sort((left, right) => {
    const rank = (fact: string) => fact.startsWith("Born") ? 0 : (fact.startsWith("Married") || marriageRecord.test(fact)) ? 1 : fact.startsWith("Died") ? 2 : 3;
    return rank(left) - rank(right);
  });

  const isVital = (fact: string) => marriageRecord.test(fact) || /^(born|birth|married|died|death|buried|baptized|baptised)\b|^\d{4}\s*[–—-]|^[A-Z][a-z]+ \d{1,2}, \d{4} (?:to|–)/i.test(fact);
  const entries = (person: FamilyPerson) => orderedFacts(person).flatMap(fact =>
    fact.split(/(?<=[.!?])(?<!\b[A-Z]\.)(?<!\bRev\.)(?<!\bSt\.)\s+(?=[A-Z][a-z]{2,}\b)/));
  const vitals = (person: FamilyPerson) => {
    const items = entries(person).filter(isVital);
    return items.length ? `<ul class="family-facts">${items.map(item => `<li>${escape(item)}</li>`).join("")}</ul>` : "";
  };

  const notes = (person: FamilyPerson) => {
    const sources = [...(person.source ? [person.source] : []), ...(person.sources ?? [])];
    const text = [...entries(person).filter(fact => !isVital(fact)), ...(person.notes ?? [])];
    const relatives = (person.relatives ?? []).map(({id, relationship}) =>
      `<li>${escape(relationship)} · <a href="#${escape(id)}">${escape(family[id].name)}</a></li>`
    ).join("");
    const portrait = person.portrait;
    const seen = new Set<string>();
    const links = sources.filter(source => !seen.has(source.url) && seen.add(source.url));
    if (!text.length && !links.length && !portrait && !relatives) return "";
    return `<div class="family-notes">${portrait ? `<figure><a href="${escape(portrait.url)}"><img src="${escape(portrait.url)}" alt="${escape(portrait.caption)}" loading="lazy"></a><figcaption>${escape(portrait.caption)}</figcaption></figure>` : ""}${text.map(item => `<p>${escape(item)}</p>`).join("")}${relatives ? `<h3>Family connections</h3><ul>${relatives}</ul>` : ""}${links.length ? `<h3>Sources</h3><ul>${links.map(source => `<li><a href="${escape(source.url)}">${escape(source.label)} ↗</a></li>`).join("")}</ul>` : ""}</div>`;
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
    return `<button type="button" class="family-person ${extraClass}" data-family-id="${id}"><span>${relation}</span><strong>${escape(person.name)}</strong>${vitals(person)}${summary ? `<em>${summary}</em>` : ""}</button>`;
  };

  const renderFamily = (id: string, updateHash = true) => {
    const node = family[id];
    if (!node) return;
    const groups = households(id, family);
    const keys = [...groups.keys()];
    const onlyPartner = keys.length === 1 && keys[0] && !keys[0].includes("|") ? keys[0] : "";
    const member = `<div class="family-member family-member--primary"><span>Selected</span><h2>${escape(node.name)}</h2>${vitals(node)}</div>`;
    const linkBar = '<div class="family-marriage" aria-hidden="true"><span></span></div>';
    const partnerLabel = (key: string) => node.spouses.includes(key) ? "Spouse" : "Partner";
    focus.innerHTML = `<div class="family-couple">${member}${onlyPartner ? linkBar + personCard(onlyPartner, partnerLabel(onlyPartner), "family-member family-member--spouse") : ""}</div>`;
    parents.innerHTML = orderedParents(node).map(parent => personCard(parent, "Parent", "family-person--parent")).join("");
    children.innerHTML = [...groups].map(([other, ids]) => {
      const partners = other.split("|").filter(Boolean);
      const title = `Children of ${[id, ...partners].map(key => escape(family[key].name)).join(" and ")}`;
      const couple = partners.length && !onlyPartner
        ? `<div class="family-union"><strong>${escape(node.name)}</strong>${linkBar}${partners.map(key => personCard(key, partnerLabel(key), "family-union-partner")).join("")}</div>` : "";
      const additional = (node.knownChildCounts?.[other] ?? 0) - ids.length;
      const partialOrder = ids.length > 1 && !ids.every(child => family[child].birthOrder !== undefined);
      const unknownDates = partialOrder && ids.some(child => !Number.isFinite(birthKey(family[child])));
      const orderNote = unknownDates ? "<p>Children with recorded birth dates appear first. The remaining birth order is unknown.</p>" : "";
      const countNote = additional > 0 ? `<p>${additional} additional ${additional === 1 ? 'child' : 'children'} documented. Names await confirmation.</p>` : "";
      if (!ids.length && !additional && !couple) return "";
      return `<section class="family-household">${couple}${ids.length || additional > 0 ? `<h3>${title}</h3>${orderNote}<div class="family-child-list">${ids.map(child => personCard(child, "Child")).join("")}</div>${countNote}` : ""}</section>`;
    }).join("");
    connector.hidden = !children.childElementCount;
    const details = familyExplorer.querySelector<HTMLElement>('[data-family-details]')!;
    const records = notes(node);
    details.hidden = !records;
    details.innerHTML = records ? `<h2>Records and notes for ${escape(node.name)}</h2>${records}` : "";
    const siblingSection = familyExplorer.querySelector<HTMLElement>('[data-family-siblings]')!;
    const siblings = new Set([...(node.siblings ?? []), ...node.parents.flatMap(parent => family[parent].children)]);
    siblings.delete(id);
    siblingSection.hidden = !siblings.size;
    siblingSection.innerHTML = siblings.size ? `<h2>Siblings</h2><ul class="family-sibling-list">${orderByBirth([...siblings], family).map(key => {
      const shared = node.parents.filter(parent => family[key].parents.includes(parent));
      const label = shared.length ? `Through ${shared.map(parent => escape(family[parent].name)).join(" and ")}` : "Family identification";
      return `<li><button type="button" data-family-id="${escape(key)}">${escape(family[key].name)}</button><small>${label}</small></li>`;
    }).join("")}</ul>` : "";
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
  const showFamilyFromHash = () => {
    const requested = location.hash.slice(1);
    const id = requested === "laura-sister-of-deborah" ? "laura-horne-cochran" : requested;
    renderFamily(family[id] ? id : familyStart, false);
  };
  window.addEventListener('popstate', showFamilyFromHash);
  window.addEventListener('hashchange', showFamilyFromHash);
  showFamilyFromHash();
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
