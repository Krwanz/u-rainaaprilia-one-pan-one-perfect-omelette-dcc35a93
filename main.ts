// One Pan, One Perfect Omelette — make.fun entry.
// Writes the complete omelette recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or ./output/entry.txt when run locally). Deterministic: same bytes
// on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One Pan, One Perfect Omelette

Serves 1. You need: 3 large eggs, 1 tbsp butter, 1 tbsp milk, 1/4 tsp salt, a pinch of pepper, 30 g grated Gruyere, 1 tbsp chopped chives.

1. Whisk eggs, milk, salt and pepper 30 seconds until mixed.
2. Heat a 20 cm pan over medium heat 1 minute. Melt butter till it foams, about 20 seconds; swirl to coat.
3. Pour in the eggs. Wait 10 seconds, then stir slowly, scraping the edges to the centre, for 40 seconds, until softly set, glossy, pale gold below.
4. Scatter cheese and chives on one half; off the heat, rest 20 seconds till the cheese melts.
5. Tilt, fold in half, slide onto a warm plate. Serve at once.

Variations: (1) Smoky mushroom: swap the cheese for 40 g sauteed mushrooms and smoked paprika. (2) Green garden: swap the chives for 20 g spinach, 1 tbsp feta and lemon zest.

Tips: (1) Medium heat only; high heat makes rubber. (2) Pull off heat while the top is glossy; it finishes in its own warmth. (3) Salt before whisking for a tender, even set.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} characters) to ${outDir}`);
