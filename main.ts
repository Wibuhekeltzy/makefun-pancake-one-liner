// One-Line Recipe for the Perfect Pancakes — make.fun entry
// Countable recipe in one sentence: exact flour:buttermilk ratio, both
// leaveners, rest, pan heat, and the bubble flip cue, all under 200 chars.
// Revision 2: the memorable trick is now explicit — 1 whipped egg white
// folded in last for height, plus brown butter for flavour — and the
// line opens with the verb a cook actually follows ("Whisk ... with").
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Whisk 240g flour, 2 tsp baking powder, ½ tsp soda, 1 tbsp sugar, ½ tsp salt with 300ml buttermilk, 1 yolk, 30g brown butter; fold in 1 whipped white, rest 10 min, medium-low, flip when bubbles pop.";

if (line.length > 200 || line.includes("\n")) {
  throw new Error(`line must be one line of at most 200 chars, got ${line.length}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
