// Donut Duel: Recipes Go Head to Head
// Deterministic entry program: no network, no randomness, no input.
// Writes the single chosen recipe to /output/entry.txt.
//
// Reimplementation note (reviser pass): the recipe is assembled from
// structured data — a title, two ingredient groups, eight numbered
// method steps, and a closing tasting note — instead of one literal
// string. The assembled text is identical to the builder's output.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Brown-Butter Salted-Caramel Donuts (makes 12)";

// One ingredient section: a heading plus its measured items.
// Each group renders as "Label: a, b, c".
interface IngredientGroup {
  label: string;
  items: string[];
}

const GROUPS: IngredientGroup[] = [
  {
    label: "Dough",
    items: [
      "500g bread flour",
      "7g instant yeast",
      "50g caster sugar",
      "8g fine salt",
      "2 large eggs",
      "180ml warm whole milk (40C)",
      "60g brown butter, cooled",
    ],
  },
  {
    label: "Caramel glaze",
    items: [
      "100g caster sugar",
      "40g butter",
      "60ml double cream",
      "3g flaky sea salt",
    ],
  },
];

const STEPS: string[] = [
  "Brown the butter in a pan over medium heat, 4 minutes, until nutty and amber; cool 10 minutes",
  "Whisk flour, yeast, sugar and salt. Add eggs, milk and brown butter; knead 10 minutes until smooth, stretchy and passing the windowpane test",
  "Cover; rise 60 minutes until doubled",
  "Roll to 1.5cm thick; cut 12 rings (8cm cutter, 3cm hole)",
  "Rise 30 minutes until puffy",
  "Fry in oil at 175C, 60 seconds per side, until deep golden",
  "Drain 2 minutes on a rack",
  "Melt sugar to amber, whisk in butter and cream, add salt; dip each warm donut, sprinkle a little extra salt, set 10 minutes",
];

const CLOSER = "Nutty, buttery, salty-sweet";

const parts: string[] = [TITLE];
for (const { label, items } of GROUPS) {
  parts.push(`${label}: ${items.join(", ")}`);
}
STEPS.forEach((step, i) => parts.push(`${i + 1}. ${step}`));
parts.push(CLOSER);

const ENTRY = parts.join(". ") + ".";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
