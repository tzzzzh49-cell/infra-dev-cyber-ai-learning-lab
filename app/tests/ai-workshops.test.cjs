const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { runInNewContext } = require("node:vm");

const root = path.resolve(__dirname, "../..");
const edition = path.join(root, "curriculum/v3.0.0");
const directory = path.join(edition, "ateliers");
const engine = require(path.join(directory, "moteur.js"));

// Use the very same classic scripts that a browser opens from disk.
function scenarios() {
  const all = {};
  for (const file of ["debut.js", "milieu.js", "fin.js"]) {
    const window = { ATELIERS: {} };
    runInNewContext(readFileSync(path.join(directory, file), "utf8"), { window });
    for (const [id, scenario] of Object.entries(window.ATELIERS)) {
      assert.ok(!Object.hasOwn(all, id), "Duplicate scenario: " + id);
      all[id] = scenario;
    }
  }
  return all;
}

test("the guide and the browser offer the same objective for every day", () => {
  const all = scenarios();
  const guideName = "Guide_370_jours_RNCP41996_Secure_AI_Ops_pas_a_pas.md";
  const guide = readFileSync(path.join(edition, guideName), "utf8");
  const objectives = Array.from(guide.matchAll(/^\*\*Objectif IA\s*:\*\* (.+)$/gm), m => m[1].trim());
  for (const name of ["debut", "milieu", "fin", "moteur"]) {
    const bytes = readFileSync(path.join(directory, name + ".js"));
    const digest = createHash("sha256").update(bytes).digest("hex");
    assert.ok(guide.includes(digest), name + " differs from the version pinned in the guide");
  }
  const ids = Array.from({ length: 390 }, (_, i) => "J" + String(i + 1).padStart(3, "0"));
  assert.deepEqual(Object.keys(all).sort(), ids);
  assert.equal(objectives.length, ids.length);
  for (const [i, id] of ids.entries()) {
    const scenario = all[id];
    assert.equal(scenario.objectif, objectives[i], id);
    for (const field of ["objectif", "contexte", "question", "indice"]) {
      assert.ok(scenario[field]?.trim(), id + " " + field);
    }
    assert.ok(["anomalie", "classement", "recherche"].includes(scenario.mode), id);
  }
});

test("all workshops support two useful trials and a separate transfer case", () => {
  const decisions = { classement: new Set(), anomalie: new Set() };
  for (const [id, scenario] of Object.entries(scenarios())) {
    const model = engine.prepare(id, scenario);
    const retry = engine.prepare(id, scenario, true);
    const options = engine.settings(model);
    const first = engine.evaluate(model, options);
    const solution = engine.solve(model, options);
    assert.ok(solution.evidence.length > 0, id);
    const retryAnswer = engine.solve(retry, engine.settings(retry));
    assert.ok(retryAnswer.evidence.length > 0, id + " reprise");
    if (model.mode === "recherche") {
      assert.equal(new Set(scenario.documents).size, 3, id);
      assert.ok(first.rows[0].score > 0, id);
      const second = engine.evaluate(model, { query: scenario.transfert });
      assert.ok(second.rows[0].score > 0, id);
      assert.notEqual(first.rows[0].id, second.rows[0].id, id + " transfer should change the best source");
      assert.equal(solution.answer, second.rows[0].id, id);
      assert.notEqual(retry.transferQuery, model.transferQuery, id);
      continue;
    }
    assert.ok(scenario.reference > 0 && scenario.mesure && scenario.unite, id);
    assert.notEqual(model.challenge.value, retry.challenge.value, id);
    for (const row of first.rows) {
      assert.ok(Number.isFinite(row.value), id);
      assert.ok(["habituel", "examiner"].includes(row.answer), id);
    }
    const relaxed = { ...options, threshold: model.mode === "classement" ? 1 : 5 };
    const strict = { ...options, threshold: model.mode === "classement" ? 3 : 40 };
    const a = engine.evaluate(model, relaxed);
    const b = engine.evaluate(model, strict);
    assert.ok(a.rows.some((row, i) => row.answer !== b.rows[i].answer), id);
    assert.ok(a.falseAlerts >= b.falseAlerts && a.missed <= b.missed, id);
    decisions[model.mode].add(solution.answer);
  }
  for (const answers of Object.values(decisions)) {
    assert.deepEqual(answers, new Set(["habituel", "examiner"]));
  }
});

test("a three-neighbour vote and a median deviation can be checked by hand", () => {
  const samples = [{ id: "T1", value: 19, truth: "examiner" }];
  const training = [10, 17, 20, 33].map((value, i) => ({
    id: "A" + i, value, truth: i === 1 || i === 2 ? "examiner" : "habituel",
  }));
  const model = { mode: "classement", training, samples };
  assert.equal(engine.evaluate(model, { threshold: 2 }).rows[0].answer, "examiner");
  assert.equal(engine.evaluate(model, { threshold: 3 }).missed, 1);
  const baseline = { mode: "anomalie", training: [8, 10, 15].map(value => ({ value })), samples };
  assert.equal(engine.evaluate(baseline, { threshold: 80 }).rows[0].answer, "examiner");
  assert.equal(engine.evaluate(baseline, { threshold: 95 }).rows[0].answer, "habituel");
});

test("retrieval signals both missing evidence and tied evidence", () => {
  const documents = ["latence réseau", "charge processeur", "latence réseau"];
  const scenario = { mode: "recherche", documents, requete: "latence", transfert: "banane" };
  const model = engine.prepare("J001", scenario);
  const ranked = engine.evaluate(model, { query: "latence" }).rows;
  assert.equal(engine.retrievalDecision(ranked).answer, "egalite");
  assert.equal(engine.solve(model, {}).answer, "aucun");
});
