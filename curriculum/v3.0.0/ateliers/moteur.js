/* Jeux fictifs et calculs partagés entre le navigateur et les contrôles du guide. */
const MoteurAteliers = (() => {
  const ordinary = "habituel";
  const review = "examiner";
  const ignored = new Set((
    "a au aux avec c ce ces cette d dans de des du en et il l la le les leur " +
    "ou par pour qu que quel quelle quels quelles qui s sa se ses son sur un une"
  ).split(" "));

  function tokens(text) {
    return (text.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .match(/[a-z0-9]+/g) || []).filter(word => !ignored.has(word));
  }

  function frequencies(words) {
    const counts = new Map();
    for (const word of words) counts.set(word, (counts.get(word) || 0) + 1);
    return counts;
  }

  function rank(documents, query) {
    const vectors = documents.map(doc => frequencies(tokens(doc.text)));
    const documentCount = new Map();
    for (const vector of vectors) {
      for (const word of vector.keys()) {
        documentCount.set(word, (documentCount.get(word) || 0) + 1);
      }
    }
    const queryVector = frequencies(tokens(query));
    function weight(word, count) {
      return count * (1 + Math.log((1 + documents.length) / (1 + (documentCount.get(word) || 0))));
    }
    function norm(vector) {
      return Math.sqrt(Array.from(vector, ([word, count]) => weight(word, count) ** 2)
        .reduce((sum, value) => sum + value, 0));
    }
    const queryLength = norm(queryVector);
    return documents.map((doc, index) => {
      const vector = vectors[index];
      const shared = Array.from(queryVector.keys()).filter(word => vector.has(word));
      const dot = shared.reduce((sum, word) => sum +
        weight(word, vector.get(word)) * weight(word, queryVector.get(word)), 0);
      const denominator = queryLength * norm(vector);
      return {...doc, shared, score: denominator ? dot / denominator : 0};
    }).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  }

  function retrievalDecision(rows) {
    const first = rows[0];
    if (!first || first.score === 0) {
      return {answer: "aucun", evidence: "Aucun terme utile de la requête ne figure dans les passages disponibles."};
    }
    const tied = rows.filter(row => Math.abs(row.score - first.score) < 1e-10);
    if (tied.length > 1) {
      return {answer: "egalite", evidence: "Même meilleur score pour " + tied.map(row => row.id).join(" et ") + "."};
    }
    return {answer: first.id, evidence: first.id + " arrive en tête. Termes communs : " + first.shared.join(", ") + "."};
  }

  function prepare(id, scenario, reprise = false) {
    const day = Number(id.slice(1));
    if (scenario.mode === "recherche") {
      const orders = [[1, 0, 2], [2, 1, 0], [0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1]];
      const order = orders[(day + (reprise ? 1 : 0)) % orders.length];
      const documents = order.map((source, index) => ({
        id: "D" + (index + 1), text: scenario.documents[source]
      }));
      const query = reprise ? scenario.transfert : scenario.requete;
      const transferQuery = reprise ? scenario.requete : scenario.transfert;
      // En reprise, retirer le meilleur passage oblige à reconsidérer les sources.
      const withheld = reprise ? rank(documents, transferQuery)[0].id : null;
      const transferDocuments = documents.filter(doc => doc.id !== withheld);
      return {id, mode: scenario.mode, documents, query, transferQuery, transferDocuments};
    }
    let state = (day * 2654435761 + (reprise ? 923701 : 31729)) >>> 0;
    function random() {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return state / 4294967296;
    }
    const spread = .77 + random() * .28;
    const shift = (random() - .5) * .026;
    function value(ratio) {
      const variation = shift + (ratio - 1) * spread + (random() - .5) * .018;
      return Number((scenario.reference * (1 + variation)).toPrecision(5));
    }
    const values = (prefix, ratios, truths) => ratios.map((ratio, index) => ({
      id: prefix + (index + 1),
      value: value(ratio),
      ...(truths ? {truth: truths[index] ? review : ordinary} : {})
    }));
    const training = scenario.mode === "classement"
      ? values("A", [.75, .88, 1, 1.07, 1.17, 1.24, 1.34, 1.48], [0, 0, 0, 1, 0, 1, 1, 1])
      : values("A", [.89, .95, .98, 1, 1.02, 1.05, 1.12]);
    // Les étiquettes du lot sont les décisions humaines fictives. À la frontière,
    // une valeur analogue peut correspondre à un incident ou à une charge attendue.
    const samples = values("T", [.94, 1.08, 1.16, 1.205, 1.29, 1.45],
      [0, random() < .25, random() < .5, random() < .5, random() < .75, 1]);
    // Reprendre une journée change le cas indépendant de côté de la frontière.
    const high = (((day * 17) % 31) < 15) !== reprise;
    const previousValues = new Set([...training, ...samples].map(row => row.value));
    let unseen;
    do {
      unseen = value(high ? 1.36 + random() * .12 : .91 + random() * .19);
    } while (previousValues.has(unseen));
    const challenge = {id: "S", value: unseen};
    return {id, mode: scenario.mode, training, samples, challenge};
  }

  function settings(model) {
    if (model.mode === "recherche") return {query: model.query};
    return model.mode === "classement" ? {threshold: 2, boundary: 0} : {threshold: 20};
  }

  function numericDecision(model, sample, options) {
    if (model.mode === "classement") {
      const neighbors = model.training.map(row => ({
        ...row,
        truth: row.id === "A5" && options.boundary === 1 ? review : row.truth,
        distance: Math.abs(row.value - sample.value)
      })).sort((a, b) => a.distance - b.distance || a.id.localeCompare(b.id)).slice(0, 3);
      const count = neighbors.filter(row => row.truth === review).length;
      return {
        answer: count >= options.threshold ? review : ordinary,
        evidence: neighbors.map(row => row.id).join(", ") + " : " + count +
          " vote(s) pour examiner, sur un seuil de " + options.threshold + "."
      };
    }
    const ordered = model.training.map(row => row.value).sort((a, b) => a - b);
    const middle = Math.floor(ordered.length / 2);
    const median = ordered.length % 2 ? ordered[middle] : (ordered[middle - 1] + ordered[middle]) / 2;
    const difference = Math.abs(sample.value - median) / median * 100;
    return {
      answer: difference > options.threshold ? review : ordinary,
      evidence: "Écart à la médiane : " + difference.toLocaleString("fr", {maximumFractionDigits: 2}) +
        " % ; tolérance " + options.threshold + " %."
    };
  }

  function evaluate(model, options) {
    if (model.mode === "recherche") {
      return {rows: rank(model.documents.filter(doc => doc.id !== options.excluded), options.query)};
    }
    const rows = model.samples.map(row => ({...row, ...numericDecision(model, row, options)}));
    return {
      rows,
      falseAlerts: rows.filter(row => row.answer === review && row.truth === ordinary).length,
      missed: rows.filter(row => row.answer === ordinary && row.truth === review).length
    };
  }

  function solve(model, options) {
    if (model.mode === "recherche") return retrievalDecision(rank(model.transferDocuments, model.transferQuery));
    return numericDecision(model, model.challenge, options);
  }

  return {prepare, settings, evaluate, solve, retrievalDecision};
})();

if (typeof module !== "undefined" && module.exports) module.exports = MoteurAteliers;
