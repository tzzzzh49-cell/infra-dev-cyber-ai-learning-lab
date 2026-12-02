/* Le scénario et les calculs utilisés ici sont ceux de l’édition du guide. */
const methods = {
  classement: "Vote des trois voisins",
  anomalie: "Écart à la médiane",
  recherche: "Recherche documentaire"
};
const answers = {
  habituel: "Habituel",
  examiner: "À examiner",
  aucun: "Aucun terme pertinent",
  egalite: "Égalité en tête"
};
const number = new Intl.NumberFormat("fr", { maximumSignificantDigits: 5 });

function node(tag, className = "", text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}

function control(text, action, secondary = false) {
  const button = node("button", secondary ? "ms-action ms-secondary" : "ms-action", text);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

let fieldId = 0;
function caption(text, child) {
  const field = node("div", "ms-field");
  const label = node("label", "", text);
  child.id = "mission-field-" + (++fieldId);
  label.htmlFor = child.id;
  field.append(label, child);
  return field;
}

function dropdown(options, current) {
  const select = node("select");
  for (const [value, label] of options) select.add(new Option(label, value));
  select.value = String(current);
  return select;
}

function disclosure(title, content, open = false) {
  const details = node("details", "ms-disclosure");
  details.append(node("summary", "", title), content);
  details.open = open;
  return details;
}

function rowsTable(captionText, columns, rows) {
  const wrap = node("div", "ms-table-wrap");
  const table = node("table", "ms-table");
  table.append(node("caption", "", captionText));
  const tr = table.createTHead().insertRow();
  for (const column of columns) {
    const th = node("th", "", column);
    th.scope = "col";
    tr.append(th);
  }
  const body = table.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    for (const value of values) row.insertCell().textContent = value;
  }
  wrap.append(table);
  return wrap;
}

function sources(documents) {
  const list = node("dl", "ms-sources");
  for (const doc of documents) list.append(node("dt", "", doc.id), node("dd", "", doc.text));
  return list;
}

function observations(model, scenario) {
  if (model.mode === "recherche") return disclosure("Consulter les trois passages", sources(model.documents), true);
  const classification = model.mode === "classement";
  const measure = value => number.format(value) + " " + scenario.unite;
  const samples = rowsTable("Lot à tester · moyennes sur six fenêtres fictives",
    ["Relevé", scenario.mesure, "Observation humaine"],
    model.samples.map(row => [row.id, measure(row.value), answers[row.truth]]));
  const training = rowsTable("Référence du modèle",
    classification ? ["Voisin", scenario.mesure, "Étiquette initiale"] : ["Fenêtre", scenario.mesure],
    model.training.map(row => classification
      ? [row.id, measure(row.value), answers[row.truth]]
      : [row.id, measure(row.value)]));
  const content = node("div");
  content.append(samples, disclosure("Voir les exemples d’apprentissage", training));
  return content;
}

function settingsText(mode, options) {
  if (mode === "recherche") return "« " + options.query + " »" + (options.excluded ? ", sans " + options.excluded : ", tous les passages");
  if (mode === "anomalie") return "Tolérance de " + options.threshold + " %";
  return options.threshold + " vote(s) sur 3, A5 " + (options.boundary ? "à examiner" : "habituel");
}

function settingsControls(model, state) {
  const group = node("div", "ms-settings");
  if (model.mode === "recherche") {
    const query = node("input");
    query.required = true;
    query.maxLength = 300;
    query.value = state.query;
    const excluded = dropdown([["", "Tous les passages"], ...model.documents.map(doc => [doc.id, "Sans " + doc.id])], state.excluded || "");
    group.append(caption("Requête", query), caption("Sources disponibles", excluded));
    return {element: group, read: () => ({ query: query.value.trim(), excluded: excluded.value })};
  }
  if (model.mode === "anomalie") {
    const threshold = dropdown([5, 10, 15, 20, 25, 30, 40].map(n => [n, n + " %"]), state.threshold);
    group.append(caption("Tolérance autour de la médiane", threshold));
    return {element: group, read: () => ({ threshold: Number(threshold.value) })};
  }
  const threshold = dropdown([1, 2, 3].map(n => [n, n + " sur 3"]), state.threshold);
  const boundary = dropdown([[0, "Habituel"], [1, "À examiner"]], state.boundary);
  group.append(caption("Votes nécessaires pour signaler un relevé", threshold), caption("Étiquette de l’exemple A5", boundary));
  return {element: group, read: () => ({ threshold: Number(threshold.value), boundary: Number(boundary.value) })};
}

function balance(model, result) {
  if (model.mode === "recherche") return MoteurAteliers.retrievalDecision(result.rows).evidence;
  return result.falseAlerts + " fausse(s) alerte(s) · " + result.missed + " incident(s) manqué(s)";
}

function describeChange(model, first, last) {
  if (model.mode === "recherche") {
    const before = MoteurAteliers.retrievalDecision(first.rows);
    const after = MoteurAteliers.retrievalDecision(last.rows);
    const changed = last.rows.find(row => {
      const initial = first.rows.find(source => source.id === row.id);
      return !initial || Math.abs(initial.score - row.score) > 1e-10;
    }) || first.rows.find(row => !last.rows.some(source => row.id === source.id));
    const scoreText = (result, id) => {
      const row = result.rows.find(source => source.id === id);
      return row ? number.format(row.score) : "source retirée";
    };
    const effect = changed ? " Pour " + changed.id + ", la similarité passe de " +
      scoreText(first, changed.id) + " à " + scoreText(last, changed.id) + "." :
      " Les sources ont obtenu les mêmes scores sur ces deux essais.";
    return "Premier choix : " + (answers[before.answer] || before.answer) + " → " +
      (answers[after.answer] || after.answer) + "." + effect + " " + after.evidence;
  }
  const changed = last.rows.find((row, i) => row.answer !== first.rows[i].answer);
  if (!changed) return "Les " + last.rows.length +
    " relevés gardent la même décision avec ces deux réglages. Essaie une valeur plus éloignée pour explorer la frontière.";
  const before = first.rows.find(row => row.id === changed.id);
  const outcome = changed.truth === "examiner"
    ? (changed.answer === "examiner" ? "Le nouvel essai repère cet incident." : "Cet incident échappe désormais au signalement.")
    : (changed.answer === "examiner" ? "Ce relevé habituel déclenche désormais une fausse alerte." : "Le nouvel essai évite cette fausse alerte.");
  return changed.id + " passe de « " + answers[before.answer] + " » à « " + answers[changed.answer] +
    " ». " + outcome + " " + changed.evidence;
}

function decisionRows(model, result) {
  if (model.mode === "recherche") {
    return result.rows.map(row => [row.id, number.format(row.score), row.shared.join(", ") || "Aucun terme commun"]);
  }
  return result.rows.map(row => [row.id, answers[row.answer], row.evidence]);
}

function scoresView(model, trials) {
  const container = node("div", "ms-scores");
  const computed = trials.map(trial => MoteurAteliers.evaluate(model, trial.options));
  for (const [i, trial] of trials.entries()) {
    const card = node("div", "ms-score");
    card.append(node("strong", "", i === 0 ? "Premier essai" : "Dernier essai"),
      node("p", "", settingsText(model.mode, trial.options)),
      node("p", "", "Ta prévision · " + trial.prediction));
    const result = computed[i];
    const search = model.mode === "recherche";
    const metrics = search ? result.rows.map(row => [row.id, row.score]) :
      [["Fausses alertes", result.falseAlerts], ["Incidents manqués", result.missed]];
    for (const [label, value] of metrics) {
      const row = node("div", "ms-metric");
      const limit = search ? 1 : result.rows.length;
      const reading = node("span", "", label + " · " + number.format(value) + " / " + limit);
      const meter = node("meter");
      meter.min = 0;
      meter.max = limit;
      meter.value = value;
      meter.setAttribute("aria-hidden", "true");
      row.append(reading, meter);
      card.append(row);
    }
    if (search) card.append(node("p", "ms-emphasis", balance(model, result)));
    container.append(card);
  }
  const block = node("div");
  block.append(container);
  if (computed.length === 2) {
    block.append(node("p", "ms-effect", describeChange(model, computed[0], computed[1])));
  }
  const latest = computed.at(-1);
  block.append(disclosure("Examiner le calcul de chaque résultat", rowsTable(
    model.mode === "recherche" ? "Scores des sources · de 0 à 1" : "Relevés du dernier essai",
    model.mode === "recherche" ? ["Source", "Similarité", "Mots communs"] : ["Relevé", "Décision", "Calcul"],
    decisionRows(model, latest))));
  return block;
}

export function renderMission(container, { mission, chapter, intro, progress, save, navigate }) {
  // Recalculer chaque résultat avec le modèle lié à la fiche, y compris à la reprise.
  const scenario = window.ATELIERS[mission.scenario];
  const model = scenario ? MoteurAteliers.prepare(mission.scenario, scenario, mission.reprise) : null;
  let state = progress || {};
  function remember(patch) {
    state = save(patch) || { ...state, ...patch };
  }
  function stage(name, patch = {}) {
    remember({ ...patch, stage: name });
    draw(true);
  }

  function currentOptions() {
    return { ...MoteurAteliers.settings(model), ...state.options };
  }

  function briefing(body) {
    if (chapter && !intro) body.append(node("p", "ms-chapter", chapter.brief));
    if (model) {
      body.append(node("h2", "", intro ? "Le catalogue devient lent" : "Ta mission IA"),
        node("p", "ms-lead", scenario.contexte), node("p", "", scenario.objectif));
      const sequence = node("ol", "ms-sequence");
      for (const action of ["Prévoir une décision", "Comparer deux essais", "Résoudre un cas seul"]) {
        sequence.append(node("li", "", action));
      }
      body.append(sequence);
    }
    if (!intro) {
      body.append(node("h2", "", "Travail technique"), node("p", "", mission.task));
      if (state.technical) body.append(node("p", "ms-feedback", "Tu as déjà déclaré la vérification technique."));
    }
    if (mission.rest && !intro) {
      if (state.rested) body.append(node("p", "ms-feedback", "Repos planifié enregistré dans ton carnet."));
      else body.append(control("Consigner le repos planifié", () => {
        remember({ rested: true }); draw(true);
      }, true));
    }
    const actions = node("div", "ms-actions");
    if (model) actions.append(control(state.solved ? "Revoir le débrief" : "Lancer le premier essai", () =>
      stage(state.solved && state.first && state.last ? "debrief" : "trial1", { explored: true, rested: false })));
    if (!intro) actions.append(control("Ouvrir le travail technique", () => stage("technique", { explored: true, rested: false }), Boolean(model)));
    body.append(actions);
  }

  function experiment(body, second) {
    body.append(node("h2", "", second ? "Modifier un réglage" : "Prévoir le résultat"),
      node("p", "", {
        classement: "Les trois exemples d’apprentissage les plus proches votent. Le modèle signale un relevé si le nombre de votes « À examiner » atteint le seuil choisi.",
        anomalie: "La médiane est la valeur du milieu des mesures habituelles triées. Une alerte apparaît si l’écart à cette référence dépasse la tolérance.",
        recherche: "Le modèle classe les passages selon les mots partagés avec la requête. Un mot rare dans le corpus pèse davantage dans le calcul."
      }[model.mode]));
    if (intro) {
      const tip = second
        ? "Garde l’étiquette de l’exemple A5 et change le seuil de vote. Prévois quel relevé pourrait changer."
        : "Pour ton premier essai, garde le seuil de 2 votes sur 3. Regarde les six relevés, puis écris ce que tu penses observer.";
      body.append(node("p", "ms-tutor", second && state.first?.options.threshold === 2
        ? "Pour comparer, passe de 2 à 3 votes et conserve l’étiquette de l’exemple A5. Prévois quel relevé pourrait changer."
        : tip));
    }
    if (second && state.first) {
      body.append(scoresView(model, [state.first]));
      body.append(node("p", "ms-tutor", "Question du guide · " + scenario.question), codexExchange([state.first]));
    }
    body.append(observations(model, scenario));
    const form = node("form", "ms-form");
    const settings = settingsControls(model, currentOptions());
    const prediction = node("textarea");
    prediction.rows = 2;
    prediction.maxLength = 1000;
    prediction.required = true;
    prediction.value = state.draftPrediction || "";
    const submit = node("button", "ms-action", second ? "Comparer les deux essais" : "Calculer mon premier essai");
    submit.type = "submit";
    const error = node("p", "ms-feedback");
    error.setAttribute("role", "status");
    form.append(settings.element, caption(second ? "Quel résultat devrait changer, et pourquoi ?" : "Que prévois-tu avant le calcul ?", prediction), submit, error);
    form.addEventListener("input", () => remember({ options: settings.read(), draftPrediction: prediction.value }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const options = settings.read();
      if (!prediction.value.trim() || (model.mode === "recherche" && !options.query)) {
        error.textContent = "Complète la prévision et les réglages avant le calcul.";
        return;
      }
      if (second && state.first && settingsText(model.mode, state.first.options) === settingsText(model.mode, options)) {
        error.textContent = model.mode === "recherche" ? "Change la requête ou retire une source pour comparer." : "Choisis un autre réglage que celui du premier essai.";
        return;
      }
      const trial = { options, prediction: prediction.value.trim() };
      if (second) stage("transfer", { options, last: trial, draftPrediction: "", choice: "", draftReason: "" });
      else stage("trial2", { options, first: trial, last: null, draftPrediction: "" });
    });
    body.append(form);
  }

  function transfer(body) {
    body.append(node("h2", "", "Comparer les conséquences"), scoresView(model, [state.first, state.last]),
      disclosure("Consulter l’indice du guide", node("p", "", scenario.question + " " + scenario.indice)));
    const form = node("form", "ms-form ms-transfer");
    form.append(node("h3", "", "Décider sur un cas inédit"));
    let choices;
    if (model.mode === "recherche") {
      form.append(node("p", "", "Nouvelle requête : « " + model.transferQuery + " ». Quel passage arrive en tête ?"),
        sources(model.transferDocuments));
      choices = [...model.transferDocuments.map(doc => [doc.id, doc.id]), ["aucun", answers.aucun], ["egalite", answers.egalite]];
    } else {
      form.append(node("p", "", "Un nouveau relevé vaut " + number.format(model.challenge.value) + " " + scenario.unite +
        " (" + scenario.mesure + "). Quelle décision le modèle prendra-t-il avec le dernier réglage ?"),
        disclosure("Revoir les données d’apprentissage", observations(model, scenario)));
      choices = [["habituel", answers.habituel], ["examiner", answers.examiner]];
    }
    const choice = dropdown([["", "Choisir une décision"], ...choices], state.choice || "");
    choice.required = true;
    const reason = node("textarea");
    reason.value = state.draftReason || "";
    reason.rows = 2;
    reason.maxLength = 1000;
    reason.required = true;
    const submit = node("button", "ms-action", "Vérifier ma décision");
    submit.type = "submit";
    const feedback = node("p", "ms-feedback");
    feedback.setAttribute("role", "status");
    form.append(caption("Ta décision", choice), caption("Quel indice justifie ton choix ?", reason), submit, feedback);
    form.addEventListener("input", () => remember({ choice: choice.value, draftReason: reason.value }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!reason.value.trim()) {
        feedback.textContent = "Explique en quelques mots ce qui motive ta décision.";
        reason.focus();
        return;
      }
      if (choice.value !== MoteurAteliers.solve(model, state.last.options).answer) {
        feedback.textContent = "Le modèle aboutit à une autre décision. " + scenario.indice;
        return;
      }
      stage("debrief", { solved: true, rested: false, choice: choice.value, draftReason: reason.value.trim() });
    });
    body.append(form, control("Essayer un autre réglage", () => stage("trial2"), true));
  }

  function codexExchange(trials) {
    const summary = node("textarea");
    summary.readOnly = true;
    summary.rows = 4;
    const lines = ["Reprends avec moi cet exercice d’entraînement " + model.id + " (" + methods[model.mode] + ")."];
    for (const [i, trial] of trials.entries()) {
      lines.push((i === 0 ? "Essai initial : " : "Dernier essai : ") + settingsText(model.mode, trial.options) +
        ". Résultat : " + balance(model, MoteurAteliers.evaluate(model, trial.options)) + ".");
    }
    lines.push("Pose-moi cette question puis attends ma réponse : " + scenario.question);
    summary.value = lines.join("\n");
    const exchange = node("div");
    exchange.append(node("p", "", "Lance codex dans le terminal du dépôt, puis colle ce résumé dans la conversation. Pour ta journée officielle, la touche c de make learn ouvre le professeur du guide actif."),
      caption("Résumé des essais", summary));
    return disclosure("Préparer mon échange avec Codex CLI", exchange);
  }

  function debrief(body) {
    const current = state.last;
    const solution = MoteurAteliers.solve(model, current.options);
    body.append(node("h2", "", "Cas autonome résolu"),
      node("p", "ms-lead", scenario.objectif), node("p", "ms-effect",
        "Décision du modèle : " + (answers[solution.answer] || solution.answer) + ". " + solution.evidence));
    const yourReason = node("p", "", state.draftReason);
    body.append(disclosure("Relire ma justification", yourReason),
      scoresView(model, [state.first, current]),
      node("h3", "", "À expliquer avec Codex"), node("p", "", scenario.question));
    body.append(codexExchange([state.first, current]));
    const actions = node("div", "ms-actions");
    if (intro) actions.append(control("Commencer J001", () => navigate("mission/J001")));
    else if (!state.technical) actions.append(control("Passer au travail technique", () => stage("technique")));
    else actions.append(control("Retour à la carte", () => navigate("carte")));
    actions.append(control("Rejouer les essais", () => stage("trial1", {
      first: null, last: null, options: MoteurAteliers.settings(model),
      draftPrediction: "", draftReason: "", choice: ""
    }), true));
    body.append(actions);
  }

  function technique(body) {
    body.append(node("h2", "", "Travail technique"),
      node("p", "ms-lead", mission.task),
      node("h3", "", "Livrable attendu"), node("p", "", mission.deliverable),
      node("h3", "", "Vérification humaine"), node("p", "", mission.check));
    if (state.technical) {
      body.append(node("p", "ms-feedback", "Vérification technique déclarée dans ton carnet."));
      if (model && !state.solved) body.append(control("Continuer l’atelier IA", () =>
        stage(state.last ? "transfer" : state.first ? "trial2" : "trial1")));
      else body.append(control("Retour à la carte", () => navigate("carte")));
      return;
    }
    const form = node("form", "ms-form");
    const check = node("input");
    check.type = "checkbox";
    check.required = true;
    const label = node("label", "ms-check");
    label.append(check, document.createTextNode("J’ai réalisé le travail et vérifié le livrable. Je le déclare moi-même."));
    const submit = node("button", "ms-action", "Enregistrer ma déclaration");
    submit.type = "submit";
    form.append(label, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (check.checked) stage("technique", { explored: true, technical: true, rested: false });
    });
    body.append(form);
    if (model) body.append(control("Revenir à l’atelier IA", () => stage(
      state.solved && state.last ? "debrief" : state.last ? "transfer" : state.first ? "trial2" : "trial1"
    ), true));
  }

  function draw(focus) {
    const view = node("article", "ms-mission");
    const header = node("header", "ms-header");
    const headings = node("div", "ms-headings");
    const back = node("a", "ms-back", "← Carte des missions");
    back.href = "#carte";
    headings.append(back, node("p", "ms-kicker", intro ? "Initiation · 10 min" : mission.id +
      (mission.reprise ? " · Consolidation" : "") + (chapter ? " · " + chapter.place : "") + " · Édition " + mission.edition));
    const title = node("h1", "ms-title", intro ? "Régler une alerte de lenteur" : mission.title);
    headings.append(title);
    header.append(headings);
    const body = node("section", "ms-panel");
    let display = state.stage || "briefing";
    if (!model && !["briefing", "technique"].includes(display)) display = "technique";
    if (intro && display === "technique") display = "briefing";
    if (display === "debrief" && !state.solved) display = "transfer";
    if (["transfer", "debrief"].includes(display) && !state.last) display = "trial2";
    if (["trial2", "transfer", "debrief"].includes(display) && !state.first) display = "trial1";
    if (display === "briefing") {
      const art = node("div", "ms-illustration location-scene");
      art.dataset.place = String(intro ? 0 : (chapter?.id ?? 0));
      art.setAttribute("aria-hidden", "true");
      header.classList.add("ms-hero");
      header.append(art);
    }
    if (display !== "briefing") {
      const strip = node("div", "ms-stage");
      const phaseNames = {trial1: "Essai initial", trial2: "Second essai", transfer: "Cas autonome", debrief: "Débrief", technique: "Vérification technique"};
      strip.append(node("strong", "", phaseNames[display] || "Briefing"));
      if (model && display !== "technique") strip.append(node("span", "", methods[model.mode]));
      body.append(strip);
    }
    if (display === "trial1" || display === "trial2") experiment(body, display === "trial2");
    else if (display === "transfer") transfer(body);
    else if (display === "debrief") debrief(body);
    else if (display === "technique") technique(body);
    else briefing(body);
    if (!intro && !["briefing", "technique", "debrief"].includes(display)) {
      body.append(control("Voir le travail technique", () => stage("technique"), true));
    }
    view.append(header, body);
    container.replaceChildren(view);
    if (focus) {
      const target = body.querySelector("h2");
      if (target) {
        target.tabIndex = -1;
        target.focus();
      }
    }
  }

  draw(false);
}
