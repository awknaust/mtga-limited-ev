import type { MasteryTrack } from "../../lib/types";

/**
 * The Magic: The Gathering | Star Trek Set Mastery, released 10 November 2026.
 *
 * **Every level here was read off the track in game**, from screenshots of its
 * eight pages, because Wizards had printed no table to transcribe: three weeks
 * after release the drop-rates page still carried Reality Fracture's rows,
 * under a heading naming The Hobbit. So `text` in this module is ours, by kind,
 * in the wording the earlier tables use — it is not a quotation. The names it
 * does carry (Captain Picard, Tribble, the set codes) come from the published
 * totals below, or are legible in the pack art.
 *
 * What checks the reading is the **Mastery Details** section of the set's event
 * schedule article, which publishes per-column totals and the caps. All twelve
 * reconcile exactly, the five pack sets at four apiece, and `mastery.test.ts`
 * asserts each. The icons that carry no label were settled by those counts
 * before by their colour: ten red-glowing card backs against ten published
 * mythic ICRs, one blue hexagon against one Player Draft token.
 *
 * The drop-rates page prints a second set of Star Trek totals, and the track
 * does not match them — 21 free boosters, 30 pass orbs, free rewards "through
 * Level 36", an uncommon ICR from "Level 40+". Each of those figures is one the
 * two previous seasons published, and the screenshots side with the article on
 * every one: 36 and 31, caps of 72 and 80. If this track ever stops
 * reconciling, that section is not the tiebreak.
 *
 * Two differences in shape from The Hobbit's track, for whoever checks a row: a
 * card style is a cell of its own here, with the pass's orbs arriving in twos
 * and threes on levels of their own, and no level pays a named rare card.
 *
 * The price is on neither page. It is the Mastery System FAQ's standing "can be
 * purchased for 3,400 gems", which names no season.
 *
 * Read 3 December 2026.
 *
 * @see https://magic.wizards.com/en/news/mtg-arena/star-trek-event-schedule
 * @see https://magic.wizards.com/en/mtgarena/drop-rates
 * @see https://mtgarena-support.wizards.com/hc/en-us/articles/360029675112-Mastery-System-FAQ
 */
export const STAR_TREK_MASTERY = {
  name: "Star Trek",
  slug: "star-trek",
  priceGems: 3400,
  freeCap: 72,
  passCap: 80,
  // "Level 81+: Uncommon ICR"; the ∞ column in game shows a card back to match.
  beyond: { uncommonIcr: 1 },
  levels: [
    {
      level: 1,
      free: { text: "", rewards: {} },
      // The pass's only avatar, so Captain Picard by elimination. Which of the
      // three Tribble companions and which of the two sleeves is not shown.
      pass: {
        text: "Captain Picard Avatar, Tribble Companion, Card Sleeve",
        rewards: { avatars: 1, companions: 1, sleeves: 1 },
      },
    },
    {
      level: 2,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 3,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Booster", rewards: { packs: 1 } },
    },
    {
      level: 4,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "2× Orb", rewards: { orbs: 2 } },
    },
    {
      level: 5,
      free: { text: "Orb", rewards: { orbs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 6,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 7,
      free: { text: "", rewards: {} },
      pass: { text: "2× Orb", rewards: { orbs: 2 } },
    },
    {
      level: 8,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 9,
      free: { text: "", rewards: {} },
      pass: { text: "FRA Booster", rewards: { packs: 1 } },
    },
    {
      level: 10,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "1000 Gold", rewards: { gold: 1000 } },
    },
    {
      level: 11,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 12,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "2× Orb", rewards: { orbs: 2 } },
    },
    {
      level: 13,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 14,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "SOS Booster", rewards: { packs: 1 } },
    },
    {
      level: 15,
      free: { text: "Orb", rewards: { orbs: 1 } },
      // A blue hexagon in game; the pass's one event token, by elimination.
      pass: { text: "Player Draft Token", rewards: { draftToken: 1 } },
    },
    {
      level: 16,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 17,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 18,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "2× Orb", rewards: { orbs: 2 } },
    },
    {
      level: 19,
      free: { text: "", rewards: {} },
      pass: { text: "ECL Booster", rewards: { packs: 1 } },
    },
    {
      level: 20,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "300 Gems", rewards: { gems: 300 } },
    },
    {
      level: 21,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 22,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "2× Orb", rewards: { orbs: 2 } },
    },
    {
      level: 23,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 24,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "EOE Booster", rewards: { packs: 1 } },
    },
    {
      level: 25,
      free: { text: "Orb", rewards: { orbs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 26,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 27,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 28,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 29,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Booster", rewards: { packs: 1 } },
    },
    {
      level: 30,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "1000 Gold", rewards: { gold: 1000 } },
    },
    {
      level: 31,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 32,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "FRA Booster", rewards: { packs: 1 } },
    },
    {
      level: 33,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 34,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "SOS Booster", rewards: { packs: 1 } },
    },
    {
      level: 35,
      free: { text: "Orb", rewards: { orbs: 1 } },
      pass: { text: "Tribble Companion", rewards: { companions: 1 } },
    },
    {
      level: 36,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 37,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 38,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 39,
      free: { text: "", rewards: {} },
      pass: { text: "ECL Booster", rewards: { packs: 1 } },
    },
    {
      level: 40,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "300 Gems", rewards: { gems: 300 } },
    },
    {
      level: 41,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 42,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 43,
      free: { text: "", rewards: {} },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 44,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "EOE Booster", rewards: { packs: 1 } },
    },
    {
      level: 45,
      free: { text: "Orb", rewards: { orbs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 46,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 47,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Booster", rewards: { packs: 1 } },
    },
    {
      level: 48,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 49,
      free: { text: "", rewards: {} },
      pass: { text: "FRA Booster", rewards: { packs: 1 } },
    },
    {
      level: 50,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "1000 Gold", rewards: { gold: 1000 } },
    },
    {
      level: 51,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 52,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 53,
      free: { text: "", rewards: {} },
      pass: { text: "ECL Booster", rewards: { packs: 1 } },
    },
    {
      level: 54,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Tribble Companion", rewards: { companions: 1 } },
    },
    {
      level: 55,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 56,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "EOE Booster", rewards: { packs: 1 } },
    },
    {
      level: 57,
      free: { text: "", rewards: {} },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 58,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 59,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Booster", rewards: { packs: 1 } },
    },
    {
      level: 60,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "300 Gems", rewards: { gems: 300 } },
    },
    {
      level: 61,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 62,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "FRA Booster", rewards: { packs: 1 } },
    },
    {
      level: 63,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 64,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "SOS Booster", rewards: { packs: 1 } },
    },
    {
      level: 65,
      free: { text: "", rewards: {} },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 66,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "1000 Gold", rewards: { gold: 1000 } },
    },
    {
      level: 67,
      free: { text: "", rewards: {} },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 68,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 69,
      free: { text: "", rewards: {} },
      pass: { text: "ECL Booster", rewards: { packs: 1 } },
    },
    {
      level: 70,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "300 Gems", rewards: { gems: 300 } },
    },
    {
      level: 71,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 72,
      free: { text: "TRK Booster", rewards: { packs: 1 } },
      pass: { text: "TRK Mythic ICR", rewards: { mythicIcr: 1 } },
    },
    {
      level: 73,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 74,
      free: { text: "", rewards: {} },
      pass: { text: "SOS Booster", rewards: { packs: 1 } },
    },
    {
      level: 75,
      free: { text: "", rewards: {} },
      // The second of the two published sleeves; the first is at level 1.
      pass: { text: "Card Sleeve", rewards: { sleeves: 1 } },
    },
    {
      level: 76,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 77,
      free: { text: "", rewards: {} },
      pass: { text: "3× Orb", rewards: { orbs: 3 } },
    },
    {
      level: 78,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
    {
      level: 79,
      free: { text: "", rewards: {} },
      pass: { text: "EOE Booster", rewards: { packs: 1 } },
    },
    {
      level: 80,
      free: { text: "", rewards: {} },
      pass: { text: "Card Style", rewards: { cardStyles: 1 } },
    },
  ],
} satisfies MasteryTrack;
