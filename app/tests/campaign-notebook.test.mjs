import assert from "node:assert/strict";
import test from "node:test";

import {createNotebook} from "../../site/campagne/carnet.js";

function localStore() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, text) => values.set(key, text)
  };
}

const day = "J001";
const identity = "3.0.0:J001:J001:normal";

test("reprise sur le même navigateur et indépendance du journal officiel", () => {
  const storage = localStore();
  const notebook = createNotebook(storage);
  assert.equal(notebook.persistent, true);
  assert.equal(notebook.entry(day).stage, "briefing");
  assert.deepEqual(notebook.snapshot().entries, {});
  const first = {options: {query: "périmètre", excluded: ""}, prediction: "D2 devrait ressortir."};
  notebook.update(day, {identity, explored: true, stage: "trial2", first});
  notebook.setCurrent(day);
  first.options.query = "modification externe";
  const loaded = createNotebook(storage);
  assert.equal(loaded.snapshot().current, day);
  assert.equal(loaded.entry(day).first.options.query, "périmètre");
  assert.throws(() => loaded.update(day, {learnerStatus: "Validé"}));
});

test("l’export et l’import restaurent les essais, le cas autonome et les décisions locales", () => {
  const source = createNotebook(localStore());
  const first = {options: {threshold: 2, boundary: 0}, prediction: "Un vote ne suffira pas."};
  const last = {options: {threshold: 3, boundary: 1}, prediction: "Le relevé hésitant changera de classe."};
  source.update("J372", {
    identity: "3.0.0:J372:J004:reprise", first, last, choice: "examiner",
    options: last.options, stage: "debrief", draftPrediction: "Je compare deux lignes.",
    draftReason: "Les trois voisins votent ensemble.", solved: true, explored: true, technical: true
  });
  source.update("J390", {identity: "3.0.0:J390:J390:normal", rested: true});
  source.setCurrent("J372");
  const targetStorage = localStore();
  const target = createNotebook(targetStorage);
  target.setCurrent("intro");
  const restored = target.importText(source.exportText());
  assert.deepEqual(restored, source.snapshot());
  assert.deepEqual(createNotebook(targetStorage).snapshot(), source.snapshot());
  restored.entries.J372.last.options.threshold = 1;
  target.entry("J372").first.prediction = "";
  target.snapshot().entries.J372.technical = false;
  assert.deepEqual(target.snapshot(), source.snapshot());
});

test("un changement d’édition, de source ou de variante démarre une entrée vierge", () => {
  const book = createNotebook(localStore());
  book.update("J372", {identity: "3.0.0:J372:J004:reprise", explored: true, draftReason: "Ma première observation"});
  book.update("J372", {identity: "3.0.0:J372:J004:reprise"});
  assert.equal(book.entry("J372").explored, true);
  book.update("J372", {identity: "3.0.0:J372:J006:reprise"});
  assert.equal(book.entry("J372").explored, false);
  assert.equal(book.entry("J372").draftReason, "");
  book.update("J372", {identity: "2.1.0:J372:tech:normal", technical: true});
  assert.equal(book.entry("J372").stage, "briefing");
  assert.equal(book.entry("J372").technical, true);
});

test("l’introduction J007 et la journée J007 conservent des carnets distincts", () => {
  const book = createNotebook(localStore());
  const identity = "3.0.0:J007:J007:normal";
  book.update("intro", {identity, explored: true, draftPrediction: "Je relève le seuil."});
  book.update("J007", {identity, technical: true});
  const restored = createNotebook(localStore());
  restored.importText(book.exportText());
  assert.equal(restored.entry("intro").technical, false);
  assert.equal(restored.entry("J007").explored, false);
  assert.equal(restored.entry("J007").draftPrediction, "");
  assert.equal(restored.entry("intro").draftPrediction, "Je relève le seuil.");
});

test("un import erroné conserve le carnet en mémoire et sur disque", () => {
  const storage = localStore();
  const book = createNotebook(storage);
  book.update(day, {identity, explored: true});
  book.setCurrent(day);
  const original = book.exportText();
  const alterations = [
    data => { data.schemaVersion = 2; },
    data => { data.current = "J000"; },
    data => { data.entries.J391 = data.entries.J001; },
    data => { data.entries.J001.identity = "3.0.0:J010:J001:normal"; },
    data => { data.entries.J001.stage = "journee-conforme"; },
    data => { data.entries.J001.solved = 1; },
    data => { data.entries.J001.options = {threshold: "3"}; },
    data => { data.entries.J001.draftReason = "a".repeat(1001); },
    data => { data.entries.J001.options = {query: "a".repeat(301)}; },
    data => { data.entries.J001.first = {options: {}, prediction: ""}; },
    data => { data.entries.J001.first = {options: {}, prediction: "Prévision.", result: {answer: "examiner"}}; },
    data => { data.entries.J001.journal = "Contenu du journal officiel"; }
  ];
  for (const alter of alterations) {
    const data = JSON.parse(original);
    alter(data);
    assert.throws(() => book.importText(JSON.stringify(data)));
    assert.equal(book.exportText(), original);
    assert.equal(createNotebook(storage).exportText(), original);
  }
  assert.throws(() => book.importText("incomplet"));
  assert.throws(() => book.importText(" ".repeat(8 * 1024 * 1024 + 1)), /8 Mio/);
  assert.throws(() => book.importText('{"schemaVersion":1,"current":null,"entries":{"__proto__":{}}}'));
  assert.equal(book.exportText(), original);
});

test("le mode en mémoire conserve la progression si le navigateur refuse l’accès ou l’écriture", () => {
  for (const broken of [
    null,
    {getItem() { throw new Error("stockage désactivé"); }},
    {getItem() { return null; }, setItem() { throw new Error("quota atteint"); }}
  ]) {
    const notebook = createNotebook(broken);
    notebook.setCurrent("intro");
    notebook.update("intro", {explored: true});
    assert.equal(notebook.persistent, false);
    assert.match(notebook.notice, /Exporte/);
    const saved = JSON.parse(notebook.exportText());
    assert.equal(saved.current, "intro");
    assert.equal(saved.entries.intro.explored, true);
  }
});

test("un fichier de stockage endommagé reste intact", () => {
  const original = "{";
  const writes = [];
  const book = createNotebook({getItem: () => original, setItem: (...args) => writes.push(args)});
  assert.equal(book.persistent, false);
  assert.match(book.notice, /illisible/);
  book.setCurrent("intro");
  assert.equal(writes.length, 0);
});

test("une modification locale refusée préserve l’entrée précédente", () => {
  const book = createNotebook(localStore());
  book.update(day, {identity, explored: true});
  assert.throws(() => book.update(day, {identity: "2.1.0:J001:tech:normal", stage: "inconnue"}));
  assert.equal(book.entry(day).identity, identity);
  assert.equal(book.entry(day).explored, true);
  assert.throws(() => book.entry("__proto__"));
  assert.throws(() => book.setCurrent("J400"));
});

test("deux onglets conservent leurs mises à jour successives", () => {
  const storage = localStore();
  const first = createNotebook(storage);
  const second = createNotebook(storage);
  first.update(day, {identity, explored: true});
  second.update("J002", {identity: "3.0.0:J002:J002:normal", technical: true});
  second.update(day, {draftPrediction: "Je relis la source."});
  first.setCurrent(day);
  assert.equal(first.entry("J002").technical, true);
  assert.equal(first.entry(day).explored, true);
  assert.equal(first.entry(day).draftPrediction, "Je relis la source.");
  assert.deepEqual(first.snapshot(), second.snapshot());
});

test("les réglages importés correspondent à la famille d’atelier active", () => {
  const book = createNotebook(localStore());
  book.update(day, {
    identity, stage: "trial2", first: {prediction: "Je compare deux passages.", options: {query: "source"}}
  });
  const bad = JSON.parse(book.exportText());
  bad.entries[day].first.options = {threshold: 2, boundary: 0};
  const saved = globalThis.ATELIERS;
  try {
    globalThis.ATELIERS = {J001: {mode: "recherche"}};
    assert.throws(() => book.importText(JSON.stringify(bad)), /autre type/);
    assert.equal(book.entry(day).first.options.query, "source");
  } finally {
    if (saved === undefined) delete globalThis.ATELIERS;
    else globalThis.ATELIERS = saved;
  }
});
