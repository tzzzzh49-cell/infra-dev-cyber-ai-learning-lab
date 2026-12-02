import { createNotebook } from "./carnet.js";
import { renderMap } from "./carte.js";
import { renderMission } from "./mission.js";

const paths = {
  dashboard: ["M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"],
  layers: ["m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5"],
  map: ["m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2z M8 3v15 M16 6v15"],
  notebook: ["M5 3h14a1 1 0 0 1 1 1v16H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3 M3 17a3 3 0 0 1 3-3h14 M8 7h7"],
  flag: ["M5 21V4 M5 4c5-4 9 4 15 0v10c-6 4-10-4-15 0"],
  clock: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M12 7v5l3 2"],
  arrow: ["M4 12h15m-6-6 6 6-6 6"],
  compass: ["M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0 M16 8l-3 5-5 3 3-5z"],
  pin: ["M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0"],
  terminal: ["M3 4h18v16H3z M7 9l3 3-3 3 M13 15h4"],
  check: ["m4 12 5 5L20 6"],
  download: ["M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4"],
  upload: ["M12 16V4m-5 5 5-5 5 5 M4 16v4h16v-4"],
};
function icon(name) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
    "stroke-width": "1.7", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" })) {
    svg.setAttribute(k, v);
  }
  for (const d of paths[name]) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    svg.append(path);
  }
  svg.classList.add("icon");
  return svg;
}
function el(tag, cls, text) {
  const item = document.createElement(tag);
  if (cls) item.className = cls;
  if (text !== undefined) item.textContent = text;
  return item;
}
function link(route, cls, text) {
  const a = el("a", cls, text);
  a.href = "#" + route;
  return a;
}
function navigate(route) { location.hash = route; }

const labels = {
  briefing: "Lire le briefing", trial1: "Faire le premier essai", trial2: "Comparer les essais",
  transfer: "Résoudre le cas autonome", debrief: "Relire le débrief", technique: "Vérifier le travail technique",
};
const notebook = createNotebook();
const main = document.querySelector("main");
let catalog;
let days;
let initiation;

function identity(mission) {
  return [mission.edition, mission.id, mission.scenario || "tech", mission.reprise ? "reprise" : "normal"].join(":");
}
function getMission(key) { return key === "intro" ? initiation : days.get(key); }
function missionRoute(key) { return key === "intro" ? "initiation" : "mission/" + key; }
function progressFor(key) {
  const record = notebook.entry(key);
  return record.identity === identity(getMission(key)) ? record : null;
}
function nextMission() {
  const key = notebook.snapshot().current;
  if (!key || key === "intro") {
    const intro = progressFor("intro");
    return intro?.solved && intro.stage === "debrief" ? "J001" : "intro";
  }
  const done = id => {
    const progress = progressFor(id);
    return progress?.rested || (progress?.technical && (progress.solved || !getMission(id).scenario));
  };
  if (!done(key)) return key;
  // Continuer dans l’ordre du guide, y compris si certains jours ont déjà été explorés librement.
  const next = catalog.missions.slice(Number(key.slice(1))).find(m => !done(m.id));
  return next?.id || key;
}
function activeEntries() {
  return Object.entries(notebook.snapshot().entries).filter(([key, record]) => {
    return key !== "intro" && record.identity === identity(getMission(key));
  });
}
function refreshStatus() {
  const explored = activeEntries().filter(([, e]) => e.explored).length;
  const meter = document.querySelector("#journeys");
  meter.max = days.size;
  meter.value = explored;
  meter.setAttribute("aria-label", "Missions du guide explorées");
  document.querySelector("#side-count").textContent = explored + " / " + days.size + " missions explorées";
  const notice = document.querySelector("#storage-notice");
  notice.textContent = notebook.notice;
  notice.hidden = !notebook.notice;
}

function heading(title, lead) {
  const intro = el("header", "view-heading");
  intro.append(el("h1", "", title), el("p", "", lead));
  return intro;
}
function sectionHead(title, action) {
  const header = el("div", "section-head");
  header.append(el("h2", "", title));
  if (action) header.append(action);
  return header;
}
function dashboard() {
  const key = nextMission();
  const mission = getMission(key);
  const entry = progressFor(key);
  const intro = key === "intro";
  const title = intro ? "Première alerte" : mission.title;
  const place = catalog.chapters.find(ch => ch.id === mission.chapter);
  const resumed = entry && (entry.explored || entry.rested || entry.stage !== "briefing");
  const hero = el("article", "hero" + (intro ? "" : " hero-day"));
  const textBox = el("div", "hero-copy");
  const eyebrow = el("div", "hero-label");
  eyebrow.append(icon("flag"), document.createTextNode(intro ? "Mission d’initiation" : "Mission du parcours"));
  const detail = el("div", "hero-meta");
  detail.append(el("span", "day-tag", mission.id), el("span", "meta-rule"));
  if (intro) detail.append(icon("clock"), document.createTextNode("10 min"));
  else detail.append(icon("pin"), document.createTextNode(place.place));
  const lead = intro
    ? "Le catalogue devient lent. À toi de régler l’alerte pour que l’équipe repère les incidents à temps."
    : mission.objective;
  const cta = link(missionRoute(key), "primary-link", resumed ? "Reprendre ma mission" : intro ? "Jouer ma première mission" : "Commencer " + key);
  cta.append(icon("arrow"));
  textBox.append(eyebrow, el("h2", "", title), el("p", "", lead), detail, cta);
  if (resumed) textBox.append(el("p", "next-step", "Prochaine étape · " + labels[entry.stage]));
  hero.append(textBox);

  const allPlaces = link("carte", "text-link", "Voir la carte");
  allPlaces.append(icon("arrow"));
  const places = el("section", "locations");
  places.append(sectionHead("Lieux à explorer", allPlaces));
  const cards = el("div", "place-cards");
  for (const [i, chapter] of catalog.chapters.slice(0, 3).entries()) {
    const card = link("carte/" + chapter.id, "place-card");
    const art = el("div", "place-art location-scene");
    art.dataset.place = chapter.id;
    const id = el("span", "place-id", "Chapitre " + String(i + 1).padStart(2, "0"));
    art.append(id);
    const body = el("div", "place-info");
    body.append(el("h3", "", chapter.place));
    const count = catalog.missions.filter(m => m.chapter === chapter.id).length;
    const small = el("span", "place-count");
    small.append(icon("layers"), document.createTextNode(count + " missions"));
    body.append(small, icon("arrow"));
    card.append(art, body);
    cards.append(card);
  }
  places.append(cards);
  main.replaceChildren(heading("Poste de commandement", "Tu veilles sur le système informatique d’une PME de 80 personnes réparties sur deux sites."), hero, places);
}
function showNotebook() {
  const entries = activeEntries();
  const panel = el("section", "book");
  const counters = el("div", "book-counts");
  for (const [label, flag, glyph] of [["Missions explorées", "explored", "compass"], ["Cas IA résolus en autonomie", "solved", "check"], ["Travaux techniques déclarés", "technical", "terminal"]]) {
    const count = el("div", "book-count");
    count.append(icon(glyph), el("strong", "", String(entries.filter(([, e]) => e[flag]).length)), el("span", "", label));
    counters.append(count);
  }
  const transfer = el("div", "book-tools");
  const exp = el("button", "small-btn", "Exporter mon carnet");
  exp.prepend(icon("download"));
  const imp = el("label", "small-btn file-button", "Importer un carnet");
  const file = el("input");
  file.type = "file";
  file.accept = ".json,application/json";
  imp.prepend(icon("upload"));
  imp.append(file);
  const status = el("p", "book-message");
  status.setAttribute("role", "status");
  exp.onclick = () => {
    const url = URL.createObjectURL(new Blob([notebook.exportText()], { type: "application/json" }));
    const anchor = el("a");
    anchor.href = url;
    anchor.download = "aegisops-carnet.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  file.onchange = async () => {
    if (!file.files.length) return;
    try {
      if (file.files[0].size > 8 * 1024 * 1024) throw new Error("Le fichier dépasse 8 Mio.");
      notebook.importText(await file.files[0].text());
      showNotebook();
      refreshStatus();
      main.querySelector(".book-message").textContent = "Carnet importé. Ta progression est disponible.";
    } catch (error) {
      status.textContent = "Import impossible. " + error.message;
      file.value = "";
    }
  };
  transfer.append(exp, imp);
  panel.append(counters, el("p", "book-note", "L’initiation se suit à part. Ton carnet est enregistré dans ce navigateur. Un import remplace son contenu. Tu peux conserver une copie avec l’export JSON."), transfer, status);
  const journal = el("section", "book-section");
  journal.append(sectionHead("Mes séances"));
  const records = Object.entries(notebook.snapshot().entries);
  if (!records.length) {
    const start = link(missionRoute("intro"), "text-link", "Jouer la mission d’initiation");
    start.append(icon("arrow"));
    journal.append(el("p", "", "Ta première séance apparaîtra ici dès son ouverture."), start);
  }
  for (const [key, record] of records) {
    const mission = getMission(key);
    const row = link(missionRoute(key), "journal-row");
    const name = key === "intro" ? "Initiation · Première alerte" : key + " · " + mission.title;
    const info = el("div");
    info.append(el("strong", "", name));
    const tags = [];
    if (record.identity === identity(mission)) {
      if (record.rested) tags.push("Repos planifié");
      if (record.explored) tags.push("Explorée");
      if (record.solved) {
        tags.push("Cas IA résolu");
        const capability = window.ATELIERS[mission.scenario]?.objectif;
        if (capability) info.append(el("p", "capability", capability));
      }
      if (record.technical) tags.push("Technique déclarée");
      tags.push(labels[record.stage]);
    } else tags.push("Fiche d’une édition précédente");
    info.append(el("small", "", tags.join(" · ")));
    row.append(info, icon("arrow"));
    journal.append(row);
  }
  const official = el("section", "book-section official");
  official.append(sectionHead("Parcours officiel"));
  const { completed, active } = catalog.official;
  official.append(el("p", "", completed === null
    ? "Le suivi officiel est indisponible sur ce poste."
    : completed + " journée(s) validée(s) par le cockpit" + (active ? " · Séance active " + active : "") + "."));
  const command = el("p");
  command.append("Pour constituer une preuve ou vérifier ta séance dans le dépôt, utilise ", el("code", "", "make learn"), ".");
  official.append(command);
  main.replaceChildren(heading("Mon carnet", "Retrouve tes essais, tes décisions et le travail technique que tu as déclaré."), panel, journal, official);
}

function showMission(key) {
  const mission = getMission(key);
  notebook.setCurrent(key);
  const previous = notebook.entry(key);
  const progress = previous.identity === identity(mission) ? previous : notebook.update(key, { identity: identity(mission) });
  renderMission(main, {
    mission, chapter: catalog.chapters.find(ch => ch.id === mission.chapter),
    intro: key === "intro", progress, navigate,
    save(patch) {
      const updated = notebook.update(key, patch);
      if (patch.explored !== undefined || patch.rested !== undefined || notebook.notice) refreshStatus();
      return updated;
    },
  });
}

function render(focus = true) {
  const route = location.hash.slice(1) || "accueil";
  const [page, param] = route.split("/");
  let section = page;
  let crumb;
  if (page === "accueil") { dashboard(); crumb = "Accueil"; }
  else if (page === "carte") {
    renderMap(main, { catalog, progressFor, navigate, initialChapter: param });
    crumb = "Carte des lieux";
  } else if (page === "carnet") { showNotebook(); crumb = "Mon carnet"; }
  else if (page === "initiation" || (page === "mission" && days.has(param))) {
    showMission(page === "initiation" ? "intro" : param);
    section = page === "initiation" ? "accueil" : "carte";
    crumb = page === "initiation" ? "Initiation" : param;
  } else {
    main.replaceChildren(heading("Mission introuvable", "Recherche son numéro ou son titre sur la carte."), link("carte", "primary-link", "Ouvrir la carte"));
    crumb = "Page introuvable";
  }
  document.querySelector("#crumb").textContent = crumb;
  for (const a of document.querySelectorAll(".navigation a")) {
    if (a.dataset.page === section) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  refreshStatus();
  document.title = main.querySelector("h1").textContent + " · AegisOps";
  if (focus) { main.focus({ preventScroll: true }); window.scrollTo(0, 0); }
}

for (const slot of document.querySelectorAll("[data-icon]")) slot.replaceWith(icon(slot.dataset.icon));
document.querySelector(".skip").addEventListener("click", event => { event.preventDefault(); main.focus(); });
try {
  const response = await fetch("/api/campagne");
  if (!response.ok) throw new Error();
  catalog = await response.json();
  days = new Map(catalog.missions.map(m => [m.id, m]));
  // L’initiation libre utilise le scénario v3, même si la journée officielle J007 est épinglée à une édition antérieure.
  initiation = { ...days.get("J007"), edition: "3.0.0", scenario: "J007", reprise: false };
  document.querySelector("#edition").textContent = "Guide du parcours · v" + catalog.edition;
  render(false);
  window.addEventListener("hashchange", () => render());
} catch {
  main.replaceChildren(heading("Campagne indisponible", "Relance make campagne et ouvre le lien de session affiché dans ton terminal."));
}
