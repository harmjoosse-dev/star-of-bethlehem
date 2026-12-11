import { CORE_EN } from "./content-en.js";
import { CORE_NL } from "./content-nl.js";
import { CORE_DE } from "./content-de.js";
import { QUESTS_EN_A } from "./quests-en-a.js";
import { QUESTS_EN_B } from "./quests-en-b.js";
import { QUESTS_NL_A } from "./quests-nl-a.js";
import { QUESTS_NL_B } from "./quests-nl-b.js";
import { QUESTS_DE_A } from "./quests-de-a.js";
import { QUESTS_DE_B } from "./quests-de-b.js";

export const LOGICAL_W = 960;
export const LOGICAL_H = 540;

export const MINI_GAME_NAMES = ["stars", "sheep", "path", "quiz"];
export const SCENES = ["night", "day", "desert", "hills", "stable", "town"];

export function rankFor(ranks, totalStars) {
  let r = ranks[0];
  for (const rank of ranks) if (totalStars >= rank.stars) r = rank;
  return r;
}

export const CONTENT = {
  en: Object.assign({}, CORE_EN, { quests: Object.assign({}, QUESTS_EN_A, QUESTS_EN_B) }),
  nl: Object.assign({}, CORE_NL, { quests: Object.assign({}, QUESTS_NL_A, QUESTS_NL_B) }),
  de: Object.assign({}, CORE_DE, { quests: Object.assign({}, QUESTS_DE_A, QUESTS_DE_B) })
};

export function getContent(lang) { return CONTENT[lang] || CONTENT.en; }
