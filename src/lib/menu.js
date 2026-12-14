// Sample prices — keep in sync with the Menu tab of the orders sheet.
// The server never trusts browser prices: api/ and Apps Script recompute.
export const MENU = [
  {
    name: 'banana bread cookies',
    sizes: [['1 cookie', 3.5], ['half dozen', 18], ['dozen', 34]],
    unit: '1 cookie',
    allergy: 'wheat, milk, banana',
    desc: 'chewy middles, crisp edges, ripe banana + chocolate.',
    menuDesc: 'chewy in the middle, crisp at the edges — ripe banana, a little cinnamon and lots of melty chocolate.',
    long: 'banana bread meets the classic chocolate chip cookie: soft, chewy centers and crisp golden edges, made with really ripe banana, brown sugar, vanilla and a warm pinch of cinnamon, then loaded with melty chocolate.',
    inside: 'salted butter, brown sugar, granulated sugar, ripe banana, vanilla, flour, cornstarch, baking soda, salt, cinnamon, chocolate chips.',
    allergens: "contains wheat, milk and banana. the recipe has no eggs or nuts, and the chocolate chips may contain soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. for a warm, gooey cookie, microwave for 30–60 seconds — or however you like it.',
  },
  {
    name: 'chocolate chip cookies',
    sizes: [['1 cookie', 3], ['half dozen', 16], ['dozen', 30]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'brown butter, pools of chocolate.',
    menuDesc: 'the classic, done right — brown butter, golden edges, a soft middle and big pools of chocolate.',
    long: 'a classic chocolate chip cookie made with browned butter and brown sugar for a toffee-ish depth: crisp golden edges, a thick soft middle and big melty pools of chocolate, finished with a pinch of flaky salt.',
    store: 'best within 2–3 days. keep in an airtight container. 10 seconds in the microwave brings back the gooey middle.',
  },
  {
    name: 'toffee cookies',
    sizes: [['1 cookie', 3], ['half dozen', 16], ['dozen', 30]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy, almond',
    desc: 'buttery toffee bits + chocolate.',
    menuDesc: 'chewy brown sugar cookies packed with crunchy buttery toffee bits and chocolate.',
    long: 'a chewy brown sugar cookie loaded with crunchy toffee bits and chocolate. the toffee melts a little at the edges and turns into chewy caramel pockets.',
    store: 'best within 3 days. keep in an airtight container so the toffee stays crunchy.',
  },
  {
    name: 'biscoff cookies',
    sizes: [['1 cookie', 3.5], ['half dozen', 18], ['dozen', 34]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'cookie butter swirl, spiced crumbs.',
    menuDesc: 'warm-spiced cookie dough with a biscoff cookie-butter swirl and crushed biscoff on top.',
    long: 'a soft, warmly spiced cookie made with biscoff cookie butter, swirled with more cookie butter and topped with crushed biscoff cookies for crunch.',
    store: 'best within 2–3 days. keep in an airtight container. great slightly warmed.',
  },
  {
    name: 'brownies',
    sizes: [['1 brownie', 5], ['half dozen', 28], ['dozen', 54]],
    unit: '1 brownie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'fudgy middle, crackly top.',
    menuDesc: 'classic fudgy brownies — dense, chocolatey middles and a shiny, crackly top.',
    long: 'dense, fudgy brownies made with real chocolate and cocoa, with a shiny, crackly top. baked in a pan and cut into big, generous squares.',
    store: 'keep covered at room temperature for up to 4 days, or freeze for up to 3 months. best at room temp, or 10 seconds in the microwave for gooey.',
  },
  {
    name: 'brookies',
    sizes: [['1 brookie', 6], ['half dozen', 34], ['dozen', 66]],
    unit: '1 brookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'half brownie, half cookie.',
    menuDesc: 'the best of both: a fudgy brownie layer under a chewy chocolate chip cookie layer.',
    long: 'a brownie and a chocolate chip cookie baked together: a fudgy brownie base topped with a chewy, golden chocolate chip cookie layer, cut into squares so every bite gets both.',
    store: 'keep covered at room temperature for up to 4 days, or freeze for up to 3 months. 10 seconds in the microwave brings back the gooey middle.',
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
