// Sample prices — keep in sync with the Menu tab of the orders sheet.
// The server never trusts browser prices: api/ and Apps Script recompute.
export const MENU = [
  {
    name: 'banana bread cookies',
    sizes: [['1 cookie', 3], ['half dozen', 16], ['dozen', 30]],
    unit: 'half dozen',
    allergy: 'wheat, milk, banana',
    desc: 'chewy middles, crisp edges, ripe banana + chocolate.',
    menuDesc: 'chewy in the middle, crisp at the edges — ripe banana, a little cinnamon and lots of melty chocolate.',
    long: 'banana bread meets the classic chocolate chip cookie: soft, chewy centers and crisp golden edges, made with really ripe banana, brown sugar, vanilla and a warm pinch of cinnamon, then loaded with melty chocolate.',
    inside: 'salted butter, brown sugar, granulated sugar, ripe banana, vanilla, flour, cornstarch, baking soda, salt, cinnamon, chocolate chips.',
    allergens: "contains wheat, milk and banana. the recipe has no eggs or nuts, and the chocolate chips may contain soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. for a warm, gooey cookie, microwave for 30–60 seconds — or however you like it.',
  },
  {
    name: 'fudgy brownies',
    sizes: [['1 brownie', 3.5], ['box of 6', 18], ['box of 12', 34]],
    unit: 'box of 6',
    desc: 'dark chocolate, crackly top.',
    menuDesc: 'deep dark chocolate with a crackly top. cut into six generous squares.',
    long: 'dense, fudgy brownies with a shiny, crackly top — baked in a pan and cut into six generous squares.',
    store: 'keep covered at room temperature for up to 4 days, or freeze for up to a month.',
  },
  {
    name: 'country sourdough',
    sizes: [['half loaf', 6], ['1 loaf', 10]],
    unit: '1 loaf',
    desc: 'long-fermented, blistered crust.',
    menuDesc: 'a slow overnight ferment, blistered crust and a soft, open crumb.',
    long: 'a naturally leavened loaf fermented overnight for a tangy flavor, a blistered crust and a soft, open crumb.',
    store: 'best within 2 days. store cut-side down on a board or in a bread bag; toast slices to refresh.',
  },
  {
    name: 'cinnamon rolls',
    sizes: [['1 roll', 4], ['pack of 4', 14], ['pack of 8', 26]],
    unit: 'pack of 4',
    desc: 'soft swirls, cream cheese glaze.',
    menuDesc: 'soft swirled dough, brown sugar cinnamon and a cream cheese glaze on the side.',
    long: 'soft, pillowy rolls swirled with brown sugar and cinnamon. the cream cheese glaze comes on the side so you can add it warm.',
    store: 'best the day you pick them up. reheat 10 minutes at 325°F, then glaze.',
  },
  {
    name: 'banana bread',
    sizes: [['2 slices', 5], ['1 loaf', 14]],
    unit: '1 loaf',
    desc: 'toasted walnuts, a little brown sugar.',
    menuDesc: 'very ripe bananas, toasted walnuts and a crunchy sugar top.',
    long: 'a tender loaf made with very ripe bananas and toasted walnuts, finished with a crunchy sugar top.',
    store: 'wrap well and keep at room temperature for up to 4 days. great toasted with butter.',
  },
];

export const ALLERGY_FALLBACK =
  "contains: [allergens]. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.";

export const keyOf = (name, size) => name + '|' + size;
export const findItem = (name) => MENU.find((m) => m.name === name);
export function priceOf(name, size) {
  const it = findItem(name);
  const z = it && it.sizes.find((s) => s[0] === size);
  return z ? z[1] : null;
}
export const money = (n) => '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2));
