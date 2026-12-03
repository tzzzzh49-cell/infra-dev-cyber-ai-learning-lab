/* Le carnet de pratique est local à ce navigateur. Les preuves du cockpit
   et le journal officiel ne font pas partie de son format d’échange. */
const storageKey = "aegisops.campagne.carnet.v1";
const maxImportBytes = 8 * 1024 * 1024;
const stages = ["briefing", "trial1", "trial2", "transfer", "debrief", "technique"];
const flags = ["explored", "solved", "technical", "rested"];
const choices = ["", "habituel", "examiner", "D1", "D2", "D3", "aucun", "egalite"];
const thresholds = [1, 2, 3, 5, 10, 15, 20, 25, 30, 40];

function emptyEntry() {
  return {
    identity: "", explored: false, solved: false, technical: false, rested: false,
    stage: "briefing", draftPrediction: "", draftReason: "", choice: "",
    options: {}, first: null, last: null
  };
}

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) &&
    [Object.prototype, null].includes(Object.getPrototypeOf(value));
}

function keysIn(object, fields, label) {
  check(isRecord(object) && Object.keys(object).every(key => fields.includes(key)),
    "Format incorrect pour " + label + ".");
}

function validKey(key) {
  return key === "intro" || (typeof key === "string" && /^J\d{3}$/.test(key) &&
    Number(key.slice(1)) >= 1 && Number(key.slice(1)) <= 390);
}

function validateOptions(options) {
  keysIn(options, ["threshold", "boundary", "query", "excluded"], "les réglages");
  if (Object.hasOwn(options, "threshold")) {
    check(thresholds.includes(options.threshold), "Seuil d’atelier inconnu.");
  }
  if (Object.hasOwn(options, "boundary")) {
    check([0, 1].includes(options.boundary), "Étiquette de frontière incorrecte.");
  }
  if (Object.hasOwn(options, "query")) {
    check(typeof options.query === "string" && options.query.length <= 300,
      "La requête est limitée à 300 caractères.");
  }
  if (Object.hasOwn(options, "excluded")) {
    check(["", "D1", "D2", "D3"].includes(options.excluded), "Source retirée inconnue.");
  }
}

function shortText(value) {
  return typeof value === "string" && value.length <= 1000;
}

function validateTrial(trial, mode) {
  if (trial === null) return;
  keysIn(trial, ["options", "prediction"], "l’essai");
  validateOptions(trial.options);
  const {query, threshold, boundary, excluded} = trial.options;
  const textTrial = typeof query === "string" && query.trim().length > 0 &&
    threshold === undefined && boundary === undefined;
  const voteTrial = [1, 2, 3].includes(threshold) && [0, 1].includes(boundary) &&
    query === undefined && excluded === undefined;
  const medianTrial = [5, 10, 15, 20, 25, 30, 40].includes(threshold) &&
    boundary === undefined && query === undefined && excluded === undefined;
  check(textTrial || voteTrial || medianTrial, "Réglages d’essai incomplets ou incompatibles.");
  check(!mode || mode === (textTrial ? "recherche" : voteTrial ? "classement" : "anomalie"),
    "Les réglages de l’essai correspondent à un autre type d’atelier.");
  check(shortText(trial.prediction) && trial.prediction.trim().length > 0,
    "Une prévision courte est requise pour chaque essai.");
}

function validateEntry(key, entry) {
  keysIn(entry, Object.keys(emptyEntry()), "la mission");
  check(typeof entry.identity === "string", "Identité de mission incorrecte.");
  let mode;
  if (entry.identity !== "") {
    const parts = entry.identity.split(":");
    check(parts.length === 4 && /^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(parts[0]) &&
      parts[1] === (key === "intro" ? "J007" : key) && /^[a-z0-9_-]{1,48}$/i.test(parts[2]) &&
      ["normal", "reprise"].includes(parts[3]), "Identité de mission incompatible.");
    mode = globalThis.ATELIERS?.[parts[2]]?.mode;
  }
  check(flags.every(field => typeof entry[field] === "boolean"), "État de progression incorrect.");
  check(stages.includes(entry.stage), "Étape de mission inconnue.");
  check(shortText(entry.draftPrediction) && shortText(entry.draftReason),
    "Les notes d’atelier sont limitées à 1 000 caractères par champ.");
  check(choices.includes(entry.choice), "Choix du cas autonome inconnu.");
  validateOptions(entry.options);
  validateTrial(entry.first, mode);
  validateTrial(entry.last, mode);
  check(entry.last === null || entry.first !== null, "L’essai initial manque pour cette comparaison.");
}

function parseNotebook(text) {
  check(typeof text === "string" && text.length <= maxImportBytes &&
    new TextEncoder().encode(text).length <= maxImportBytes, "Le fichier doit contenir au plus 8 Mio de JSON.");
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Le fichier ne contient pas de JSON lisible.");
  }
  keysIn(data, ["schemaVersion", "current", "entries"], "le carnet");
  check(data.schemaVersion === 1, "Version de carnet non prise en charge.");
  check(data.current === null || validKey(data.current), "Mission de reprise inconnue.");
  check(isRecord(data.entries), "La liste des missions est invalide.");
  for (const [key, entry] of Object.entries(data.entries)) {
    check(validKey(key), "Le carnet contient un identifiant de mission inconnu.");
    validateEntry(key, entry);
  }
  return data;
}

const memoryNotice = "Le stockage du navigateur est indisponible. Ton carnet reste en mémoire pour cette visite. Exporte-le avant de fermer la page.";

export function createNotebook(storage) {
  const empty = () => ({schemaVersion: 1, current: null, entries: {}});
  let data = empty();
  let notice = "";
  let lastSaved = null;
  try {
    if (storage === undefined) storage = globalThis.localStorage;
  } catch {
    storage = null; // Certains navigateurs refusent même l’accès à localStorage.
  }
  if (!storage) notice = memoryNotice;

  function refresh() {
    if (!storage) return;
    let text;
    try {
      text = storage.getItem(storageKey);
    } catch {
      storage = null;
      notice = memoryNotice;
      return;
    }
    if (text === lastSaved) return;
    try {
      data = text === null ? empty() : parseNotebook(text);
      lastSaved = text;
    } catch {
      // Préserver le fichier local illisible plutôt que de l’écraser au premier clic.
      storage = null;
      notice = "Le carnet enregistré est illisible. Son contenu a été conservé. " +
        "Cette visite utilise la mémoire. Exporte ton travail avant de fermer la page.";
    }
  }

  function save() {
    if (!storage) return;
    try {
      const text = JSON.stringify(data);
      storage.setItem(storageKey, text);
      lastSaved = text;
    } catch {
      storage = null;
      notice = memoryNotice;
    }
  }

  refresh();
  return {
    get persistent() { return Boolean(storage); },
    get notice() { return notice; },
    snapshot() {
      refresh();
      return structuredClone(data);
    },
    entry(key) {
      check(validKey(key), "Identifiant de mission inconnu.");
      refresh();
      return structuredClone(data.entries[key] || emptyEntry());
    },
    setCurrent(key) {
      check(key === null || validKey(key), "Identifiant de mission inconnu.");
      refresh();
      data.current = key;
      save();
    },
    update(key, patch) {
      check(validKey(key), "Identifiant de mission inconnu.");
      keysIn(patch, Object.keys(emptyEntry()), "la modification de mission");
      refresh();
      let previous = data.entries[key] || emptyEntry();
      if (Object.hasOwn(patch, "identity") && patch.identity !== previous.identity) {
        previous = emptyEntry();
      }
      const next = {...previous, ...patch};
      validateEntry(key, next);
      data.entries[key] = structuredClone(next);
      save();
      return structuredClone(next);
    },
    exportText() {
      refresh();
      return JSON.stringify(data, null, 2);
    },
    importText(text) {
      const replacement = parseNotebook(text);
      data = replacement;
      save();
      return structuredClone(data);
    }
  };
}
