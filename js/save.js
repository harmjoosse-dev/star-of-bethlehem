const KEY = "bethlehem-star-save-v2";

export function defaultSave() {
  return {
    lang: null,
    voice: true,
    sound: true,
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
      return Object.assign(defaultSave(), parsed);
    }
  } catch (e) { }
  return defaultSave();
}

export function persist(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) { }
}

export function resetSave() {
  try { localStorage.removeItem(KEY); } catch (e) { }
  return defaultSave();
}
