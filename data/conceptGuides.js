/**
 * Unified deep guides lookup for ALL 94 Doubts & Basics concepts (`data/conceptGuides.js`).
 */
import { CONCEPT_GUIDES_CORE } from "./conceptGuidesCore.js";
import { CONCEPT_GUIDES_AI_A } from "./conceptGuidesAiA.js";
import { CONCEPT_GUIDES_AI_B } from "./conceptGuidesAiB.js";
import { CONCEPT_GUIDES_FOUNDATIONS } from "./conceptGuidesFoundations.js";
import { CONCEPT_GUIDES_INTERVIEW } from "./conceptGuidesInterview.js";

export const CONCEPT_GUIDES = {
  ...CONCEPT_GUIDES_CORE,
  ...CONCEPT_GUIDES_AI_A,
  ...CONCEPT_GUIDES_AI_B,
  ...CONCEPT_GUIDES_FOUNDATIONS,
  ...CONCEPT_GUIDES_INTERVIEW,
};
