const positions = [
  [15, 70], [26, 52], [16, 29], [32, 18], [45, 28],
  [36, 44], [48, 57], [36, 74], [54, 80], [64, 64],
  [76, 80], [84, 55], [72, 39], [85, 23], [62, 16],
];

const pageSize = 8;

function create(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(className, label, action) {
  const node = create("button", className, label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function folded(value) {
  return String(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr").trim();
}

function findMissions(missions, query) {
  const normalized = folded(query);
  const number = /^(?:jour\s*|j\s*)?(\d{1,3})$/.exec(normalized);
  if (number) {
    const prefix = "J" + number[1];
    const exact = "J" + number[1].padStart(3, "0");
    const found = missions.filter(mission => mission.id === exact || mission.id.startsWith(prefix));
    return found.sort((a, b) => Number(b.id === exact) - Number(a.id === exact));
  }
  const terms = normalized.split(/\s+/);
  return missions.filter(mission => {
    const text = folded(mission.id + " " + mission.title);
    return terms.every(term => text.includes(term));
  });
}

function chapterMark(id) {
  return Number(id) === 14 ? "C" : String(Number(id) + 1).padStart(2, "0");
}

function countMissions(count) {
  return count + (count === 1 ? " mission" : " missions");
}

export function renderMap(container, { catalog, progressFor, navigate, initialChapter }) {
  const { chapters, missions } = catalog;
  const selectedAtStart = chapters.find(chapter => String(chapter.id) === String(initialChapter));
  let selected = selectedAtStart || chapters[0];
  let page = 0;

  const screen = create("section", "campaign-map");
  const header = create("div", "campaign-map__header");
  const title = create("h1", "campaign-map__title", "Carte des lieux");
  const searchLabel = create("label", "campaign-map__search");
  searchLabel.append(create("span", "", "Rechercher une mission"));
  const search = create("input");
  search.type = "search";
  search.placeholder = "Jour ou titre, ex. J007";
  searchLabel.append(search);
  header.append(title, searchLabel);

  const top = create("div", "campaign-map__layout");
  const figure = create("figure", "campaign-map__figure");
  const terrain = create("div", "campaign-map__terrain");
  terrain.setAttribute("role", "group");
  terrain.setAttribute("aria-label", "Plan du campus. Utiliser les flèches pour changer de lieu.");
  const itinerary = create("canvas", "campaign-map__itinerary");
  itinerary.width = 1200;
  itinerary.height = 720;
  itinerary.setAttribute("aria-hidden", "true");
  const pen = itinerary.getContext("2d");
  if (pen) {
    pen.beginPath();
    for (const [i, [x, y]] of positions.slice(0, chapters.length).entries()) {
      if (i === 0) pen.moveTo(x * 12, y * 7.2);
      else pen.lineTo(x * 12, y * 7.2);
    }
    pen.lineWidth = 6;
    pen.strokeStyle = "#0e1e21ae";
    pen.stroke();
    pen.setLineDash([6, 8]);
    pen.lineWidth = 2;
    pen.strokeStyle = "#d9ecbccc";
    pen.stroke();
  }
  terrain.append(itinerary);
  const caption = create("figcaption", "campaign-map__caption");
  const scene = create("div", "location-scene campaign-map__scene");
  scene.setAttribute("aria-hidden", "true");
  const description = create("div", "campaign-map__description");
  const captionHeading = create("h2");
  const brief = create("p");
  const focusMissions = button("campaign-map__jump", "Voir les missions ↓", () => resultTitle.focus());
  description.append(captionHeading, brief);
  caption.append(scene, description, focusMissions);
  figure.append(terrain, caption);

  const places = create("nav", "campaign-map__places");
  places.setAttribute("aria-label", "Liste des lieux de la campagne");
  places.append(create("h2", "", "Lieux du campus"));
  const placeList = create("ul");
  places.append(placeList);
  top.append(figure, places);

  const resultSection = create("section", "campaign-map__results");
  const resultHead = create("div", "campaign-map__result-head");
  const resultTitle = create("h2");
  resultTitle.tabIndex = -1;
  const resultCount = create("span", "campaign-map__count");
  resultCount.setAttribute("role", "status");
  resultHead.append(resultTitle, resultCount);
  const cards = create("ul", "campaign-map__cards");
  const pager = create("div", "campaign-map__pager");
  const currentPage = create("span");
  const previous = button("", "← Précédentes", () => changePage(-1));
  const next = button("", "Suivantes →", () => changePage(1));
  pager.append(previous, currentPage, next);
  resultSection.append(resultHead, cards, pager);
  screen.append(header, top, resultSection);
  container.replaceChildren(screen);

  const points = [];
  const entries = [];
  for (const [index, chapter] of chapters.entries()) {
    const [x, y] = positions[index] || [50, 50];
    const point = button("campaign-map__pin", chapterMark(chapter.id), () => choose(chapter));
    point.style.left = x + "%";
    point.style.top = y + "%";
    point.setAttribute("aria-label", chapter.place);
    point.title = chapter.place;
    point.addEventListener("keydown", event => {
      const shifts = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (!Object.hasOwn(shifts, event.key)) return;
      event.preventDefault();
      const neighbor = (index + shifts[event.key] + chapters.length) % chapters.length;
      choose(chapters[neighbor]);
      points[neighbor].focus();
    });
    points.push(point);
    terrain.append(point);
    const item = create("li");
    const entry = button("campaign-map__entry", undefined, () => choose(chapter));
    const mark = create("span", "campaign-map__mark", chapterMark(chapter.id));
    mark.setAttribute("aria-hidden", "true");
    entry.append(mark, create("span", "", chapter.place));
    item.append(entry);
    entries.push(entry);
    placeList.append(item);
  }

  function choose(chapter) {
    selected = chapter;
    page = 0;
    search.value = "";
    for (const [index, place] of chapters.entries()) {
      const active = place.id === selected.id;
      for (const control of [points[index], entries[index]]) {
        control.setAttribute("aria-pressed", String(active));
      }
      points[index].tabIndex = active ? 0 : -1;
    }
    scene.dataset.place = selected.id;
    captionHeading.textContent = selected.place;
    brief.textContent = selected.brief;
    showResults();
  }

  function changePage(step) {
    page += step;
    showResults();
    // Keep keyboard focus usable when the button just pressed becomes disabled.
    if (step > 0 && next.disabled) previous.focus();
    if (step < 0 && previous.disabled) next.focus();
  }

  function showResults() {
    const query = search.value.trim();
    const found = query
      ? findMissions(missions, query)
      : missions.filter(mission => mission.chapter === selected.id);
    top.hidden = Boolean(query);
    const pages = Math.ceil(found.length / pageSize);
    page = Math.max(0, Math.min(page, pages - 1));
    resultTitle.textContent = query ? "Résultats de recherche" : selected.title;
    resultCount.textContent = countMissions(found.length);
    cards.replaceChildren();
    for (const mission of found.slice(page * pageSize, (page + 1) * pageSize)) {
      const card = create("li", "campaign-map__card");
      const heading = create("h3");
      const open = button("campaign-map__mission", undefined, () => navigate("mission/" + mission.id));
      open.setAttribute("aria-label", "Ouvrir " + mission.id + " — " + mission.title);
      const arrow = create("span", "campaign-map__arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      open.append(create("span", "campaign-map__day", mission.id), create("span", "", mission.title), arrow);
      heading.append(open);
      card.append(heading);
      if (mission.objective && mission.objective !== mission.title) {
        card.append(create("p", "", mission.objective));
      }
      const entry = progressFor(mission.id);
      if (entry && (entry.explored || entry.solved || entry.rested)) {
        const status = entry.rested ? "Repos noté" : entry.solved ? "Cas autonome résolu" : "Déjà explorée";
        card.append(create("span", "campaign-map__status", status));
      }
      cards.append(card);
    }
    if (!found.length) {
      cards.append(create("li", "campaign-map__empty", "Aucune mission trouvée. Essaie un numéro de jour ou un mot du titre."));
    }
    pager.hidden = pages < 2;
    currentPage.textContent = "Page " + (page + 1) + " sur " + pages;
    previous.disabled = page === 0;
    next.disabled = page + 1 >= pages;
  }

  search.addEventListener("input", () => {
    page = 0;
    showResults();
  });
  choose(selected);
}
