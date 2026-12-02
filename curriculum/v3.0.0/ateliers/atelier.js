"use strict";

(() => {
  const get = id => document.getElementById(id);
  const daySelect = get("day");
  const content = window.ATELIERS;
  const phases = [10, 40, 70, 100, 120, 155, 185, 210, 235, 260, 285, 305, 345, 370, 390];
  const families = {
    classement: "Classification par les trois plus proches voisins",
    anomalie: "Détection d’une valeur inhabituelle",
    recherche: "Recherche de passages par similarité TF-IDF"
  };
  const labels = {habituel: "Habituel", examiner: "À examiner", aucun: "Aucun terme pertinent", egalite: "Égalité en tête"};
  let scenario, model, initialTrial, latestTrial;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function table(caption, headings, rows) {
    const container = element("div");
    container.className = "table-wrap";
    const grid = element("table");
    grid.append(element("caption", caption));
    const header = grid.createTHead().insertRow();
    headings.forEach(heading => {
      const cell = element("th", heading);
      cell.scope = "col";
      header.append(cell);
    });
    const body = grid.createTBody();
    for (const cells of rows) {
      const row = body.insertRow();
      cells.forEach(cell => { row.insertCell().textContent = cell; });
    }
    container.append(grid);
    return container;
  }

  function labeledSelect(parent, id, label, pairs, selected) {
    const caption = element("label", label);
    caption.htmlFor = id;
    const select = element("select");
    select.id = id;
    for (const [value, text] of pairs) select.add(new Option(text, value));
    select.value = String(selected);
    parent.append(caption, select);
  }

  function measure(value) {
    return value.toLocaleString("fr", {maximumSignificantDigits: 5}) + " " + scenario.unite;
  }

  function numberSettings() {
    const holder = get("settings");
    const defaults = MoteurAteliers.settings(model);
    if (model.mode === "classement") {
      labeledSelect(holder, "threshold", "Votes requis pour examiner le relevé",
        [1, 2, 3].map(n => [n, n + " sur 3"]), defaults.threshold);
      labeledSelect(holder, "boundary", "Étiquette d’apprentissage pour A5",
        [[0, "Habituel"], [1, "À examiner"]], defaults.boundary);
    } else {
      labeledSelect(holder, "threshold", "Tolérance autour de la médiane",
        [5, 10, 15, 20, 25, 30, 40].map(n => [n, n + " %"]), defaults.threshold);
    }
  }

  function displayInputs() {
    const observations = get("observations");
    observations.classList.toggle("measurements", model.mode !== "recherche");
    const holder = get("settings");
    holder.replaceChildren();
    if (model.mode === "recherche") {
      get("instruction").textContent = "Lis les trois passages fictifs. Prévois le premier résultat, puis reformule ta requête ou retire une source au deuxième essai. Le calcul favorise les mots partagés qui sont rares dans ce corpus.";
      observations.replaceChildren(table("Corpus de travail", ["Source", "Passage"],
        model.documents.map(doc => [doc.id, doc.text])));
      const label = element("label", "Requête à comparer aux passages");
      label.htmlFor = "query";
      const field = element("input");
      field.id = "query";
      field.type = "text";
      field.required = true;
      field.maxLength = 300;
      field.value = model.query;
      holder.append(label, field);
      labeledSelect(holder, "excluded", "Passages disponibles",
        [["", "Tous les passages"], ...model.documents.map(doc => [doc.id, "Sans " + doc.id])], "");
      return;
    }
    const isKnn = model.mode === "classement";
    get("instruction").textContent = isKnn
      ? "Ces relevés sont des moyennes sur des fenêtres de mesure fictives. Pour chaque nouveau relevé, les trois valeurs d’apprentissage les plus proches votent. Prévois ce qui sera classé « À examiner », puis modifie le seuil de vote ou l’étiquette A5 au deuxième essai."
      : "Ces moyennes sur des fenêtres de mesure fictives décrivent une activité habituelle. Le modèle apprend leur médiane, la valeur du milieu après tri. Un relevé est signalé si son écart relatif à cette médiane dépasse la tolérance. Prévois l’effet d’un changement de tolérance.";
    const rows = model.training.map(row => isKnn
      ? [row.id, measure(row.value), labels[row.truth]]
      : [row.id, measure(row.value)]);
    observations.replaceChildren(
      table(isKnn ? "Exemples d’apprentissage · étiquettes initiales" : "Référence d’apprentissage",
        isKnn ? ["Exemple", scenario.mesure, "Étiquette"] : ["Exemple", scenario.mesure], rows),
      table("Lot de test réservé · mêmes relevés aux deux essais", ["Relevé", scenario.mesure, "Vérification humaine fictive"],
        model.samples.map(row => [row.id, measure(row.value), labels[row.truth]]))
    );
    numberSettings();
  }

  function settingsFromForm() {
    if (model.mode === "recherche") {
      return {query: get("query").value.trim(), excluded: get("excluded").value};
    }
    const options = {threshold: Number(get("threshold").value)};
    if (model.mode === "classement") options.boundary = Number(get("boundary").value);
    return options;
  }

  function description(options) {
    if (model.mode === "recherche") {
      return "Requête « " + options.query + " »" + (options.excluded ? ", sans " + options.excluded : ", corpus complet");
    }
    if (model.mode === "anomalie") return "Tolérance " + options.threshold + " %";
    return options.threshold + " vote(s) requis ; A5 " + (options.boundary ? "à examiner" : "habituel");
  }

  function balance(trial) {
    const result = trial.result;
    if (model.mode === "recherche") return MoteurAteliers.retrievalDecision(result.rows).evidence;
    return result.falseAlerts + " fausse(s) alerte(s), " + result.missed + " cas à examiner manqué(s)";
  }

  function comparisonChart(trials) {
    const figure = element("figure");
    figure.className = "chart";
    const retrieval = model.mode === "recherche";
    figure.append(element("figcaption", retrieval
      ? "Similarité de chaque passage avec la requête"
      : "Erreurs sur les six relevés de test"));
    for (const [index, trial] of trials.entries()) {
      const group = element("div");
      group.className = "chart-group";
      group.append(element("strong", index ? "Essai modifié" : "Essai initial"));
      const points = retrieval
        ? [...trial.result.rows].sort((a, b) => a.id.localeCompare(b.id)).map(row => [row.id, row.score])
        : [["Fausses alertes", trial.result.falseAlerts], ["Cas manqués", trial.result.missed]];
      for (const [label, value] of points) {
        const row = element("div");
        row.className = "chart-row";
        const text = value.toLocaleString("fr", {maximumFractionDigits: 3});
        const limit = retrieval ? 1 : trial.result.rows.length;
        const track = element("span");
        track.className = "chart-track";
        track.setAttribute("aria-hidden", "true");
        const bar = element("span");
        bar.style.width = (100 * value / limit) + "%";
        track.append(bar);
        row.append(element("span", label), track, element("span", text + " / " + limit));
        group.append(row);
      }
      figure.append(group);
    }
    return figure;
  }

  function renderResults() {
    const holder = get("results");
    holder.replaceChildren();
    const trials = initialTrial === latestTrial ? [initialTrial] : [initialTrial, latestTrial];
    holder.append(comparisonChart(trials));
    holder.append(table("Comparaison des essais", ["Essai", "Réglage", "Ta prévision", "Résultat"],
      trials.map((trial, i) => [i === 0 ? "Initial" : "Modifié", description(trial.options), trial.prediction, balance(trial)])));
    const rows = latestTrial.result.rows;
    if (model.mode === "recherche") {
      holder.append(table("Classement du dernier essai", ["Source", "Similarité (0 à 1)", "Mots communs"],
        rows.map(row => [row.id, row.score.toLocaleString("fr", {maximumFractionDigits: 3}), row.shared.join(", ") || "Aucun"])));
    } else {
      holder.append(table("Décisions du dernier essai", ["Relevé", "Prédiction du modèle", "Calcul"],
        rows.map(row => [row.id, labels[row.answer], row.evidence])));
    }
  }

  function prepareTransfer() {
    get("transfer").hidden = false;
    const answer = get("answer");
    answer.replaceChildren(new Option("Choisir une décision", ""));
    if (model.mode === "recherche") {
      get("challenge-prompt").textContent = "Avec la nouvelle requête « " + model.transferQuery +
        " », quelle source devrait arriver en tête ? Compare le vocabulaire des seuls passages ci-dessous.";
      get("challenge-data").replaceChildren(table("Corpus du cas autonome", ["Source", "Passage"],
        model.transferDocuments.map(doc => [doc.id, doc.text])));
      for (const doc of model.transferDocuments) answer.add(new Option(doc.id, doc.id));
      for (const key of ["aucun", "egalite"]) answer.add(new Option(labels[key], key));
    } else {
      get("challenge-prompt").textContent = "Un relevé inédit de " + scenario.mesure + " vaut " +
        measure(model.challenge.value) + ". Avec le réglage de ton dernier essai (« " +
        description(latestTrial.options) + " »), quelle décision le modèle prendra-t-il ?";
      get("challenge-data").replaceChildren();
      for (const key of ["habituel", "examiner"]) answer.add(new Option(labels[key], key));
    }
    get("challenge-result").textContent = "";
    get("reason").value = "";
  }

  function tutorSummary() {
    const summary = [
      model.id + " · " + scenario.objectif,
      "Essai initial — " + description(initialTrial.options) + " : " + balance(initialTrial),
    ];
    if (initialTrial !== latestTrial) {
      summary.push("Essai modifié — " + description(latestTrial.options) + " : " + balance(latestTrial));
    }
    summary.push("Question du guide — " + scenario.question);
    get("summary").value = summary.join("\n");
    get("tutor-question").textContent = scenario.question;
    get("copy-status").textContent = "";
    get("tutor").hidden = false;
  }

  function submitTrial(event) {
    event.preventDefault();
    const options = settingsFromForm();
    const prediction = get("prediction").value.trim();
    if (!prediction || (model.mode === "recherche" && !options.query)) {
      get("feedback").textContent = "Saisis une prévision et complète le réglage avant de calculer.";
      return;
    }
    if (initialTrial && description(initialTrial.options) === description(options)) {
      get("feedback").textContent = "Change le réglage ou la requête de l’essai initial pour pouvoir comparer.";
      return;
    }
    latestTrial = {options, result: MoteurAteliers.evaluate(model, options), prediction};
    if (!initialTrial) initialTrial = latestTrial;
    renderResults();
    get("prediction").value = "";
    if (initialTrial === latestTrial) {
      get("feedback").textContent = "Ton premier résultat est affiché. Change un réglage, puis prévois son effet avant le deuxième calcul.";
      get("run").textContent = "Comparer avec mon premier essai";
    } else {
      get("feedback").textContent = "Compare les deux résultats, puis résous le cas autonome ci-dessous.";
      prepareTransfer();
    }
    tutorSummary();
  }

  function submitChallenge(event) {
    event.preventDefault();
    if (!get("reason").value.trim()) {
      get("challenge-result").textContent = "Note ce qui motive ton choix avant de comparer au calcul.";
      get("reason").focus();
      return;
    }
    const solution = MoteurAteliers.solve(model, latestTrial.options);
    const correct = get("answer").value === solution.answer;
    const feedback = get("challenge-result");
    feedback.textContent = correct
      ? "Ta décision correspond au calcul. " + solution.evidence + " Compare cette explication à ta justification."
      : "Réessaie. " + scenario.indice;
  }

  function openDay() {
    const hash = location.hash.slice(1) || "J001";
    const match = /^(J\d{3})(-reprise)?$/i.exec(hash);
    const id = match ? match[1].toUpperCase() : "";
    const reprise = Boolean(match && match[2]);
    get("error").hidden = true;
    get("workshop").hidden = true;
    get("rest").hidden = true;
    if (!Object.hasOwn(content, id)) {
      get("error").textContent = "Journée introuvable. Choisis une journée disponible dans le menu.";
      get("error").hidden = false;
      daySelect.selectedIndex = -1;
      return;
    }
    daySelect.value = id;
    scenario = content[id];
    model = MoteurAteliers.prepare(id, scenario, reprise);
    initialTrial = null;
    latestTrial = null;
    const consolidation = reprise || Number(id.slice(1)) > 370;
    get("identifier").textContent = id + (reprise ? " · Reprise" : "") + " · " +
      (consolidation ? "45 à 60 min de pratique IA" : "60 min de pratique IA");
    get("title").textContent = scenario.objectif;
    document.title = id + " · " + scenario.objectif + " · AegisOps Twin";
    get("context").textContent = scenario.contexte;
    get("method").textContent = families[model.mode];
    displayInputs();
    get("prediction").value = "";
    get("run").textContent = "Calculer mon premier essai";
    get("feedback").textContent = "";
    get("results").replaceChildren();
    get("transfer").hidden = true;
    get("tutor").hidden = true;
    if (id === "J390" && !reprise) get("rest").hidden = false;
    else get("workshop").hidden = false;
  }

  let group, lastPhase;
  for (const [id, data] of Object.entries(content).sort(([a], [b]) => a.localeCompare(b))) {
    const phase = phases.findIndex(end => Number(id.slice(1)) <= end);
    if (phase !== lastPhase) {
      group = element("optgroup");
      group.label = phase === 14 ? "Consolidations" : "Phase " + phase;
      daySelect.append(group);
      lastPhase = phase;
    }
    group.append(new Option(id + " · " + data.objectif, id));
  }

  daySelect.addEventListener("change", () => { location.hash = daySelect.value; });
  get("experiment-form").addEventListener("submit", submitTrial);
  get("challenge-form").addEventListener("submit", submitChallenge);
  get("reset").addEventListener("click", () => {
    openDay();
    get("main").focus();
  });
  get("rest-start").addEventListener("click", () => {
    get("rest").hidden = true;
    get("workshop").hidden = false;
    get("main").focus();
  });
  get("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(get("summary").value);
      get("copy-status").textContent = "Résumé copié.";
    } catch {
      get("summary").focus();
      get("summary").select();
      get("copy-status").textContent = "Résumé sélectionné. Utilise la commande Copier du navigateur.";
    }
  });
  document.querySelector(".skip").addEventListener("click", event => {
    event.preventDefault();
    get("main").focus();
  });
  window.addEventListener("hashchange", openDay);
  openDay();
})();
