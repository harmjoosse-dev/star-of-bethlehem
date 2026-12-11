const KEY = "bethlehem-star-save-v2";
const SAVE_VERSION = 1;

export function defaultSave() {
  return {
    version: SAVE_VERSION,
    lang: null,
    voice: true,
    sound: true,
    music: true,
    stars: 0,
    completed: {},
    pieces: [],
    placements: {},
    char: null
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const merged = Object.assign(defaultSave(), parsed);
      if (typeof parsed.version !== "number") merged.version = SAVE_VERSION;
      return merged;
    }
  } catch (e) { }
  return defaultSave();
}

export function persist(save) {
  try { save.version = SAVE_VERSION; localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { }
}

export function resetSave() {
  try { localStorage.removeItem(KEY); } catch (e) { }
  return defaultSave();
}
