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
    inside: 'salted butter, brown sugar, granulated sugar, ripe banana, vanilla extract, flour, cornstarch, baking soda, salt, cinnamon, chocolate chips.',
    allergens: "contains wheat, milk and banana. the recipe has no eggs or nuts, and the chocolate chips may contain soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'chocolate chip cookies',
    sizes: [['1 cookie', 3], ['half dozen', 16], ['dozen', 30]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'golden edges, pools of chocolate.',
    menuDesc: 'the classic — salted butter and brown sugar, golden edges, a soft middle and lots of chocolate chips.',
    long: 'a classic chocolate chip cookie made with salted butter and brown sugar: crisp golden edges, a soft, chewy middle and plenty of melty chocolate chips.',
    inside: 'salted butter, brown sugar, granulated sugar, eggs, vanilla extract, all-purpose flour, baking soda, chocolate chips.',
    allergens: "contains wheat, milk and egg. chocolate chips usually contain soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'toffee cookies',
    sizes: [['1 cookie', 3], ['half dozen', 16], ['dozen', 30]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy, almond',
    desc: 'buttery cookie, crunchy toffee.',
    menuDesc: 'chewy brown sugar cookies packed with crunchy, buttery toffee pieces.',
    long: 'a chewy brown sugar cookie made with salted butter and loaded with crunchy toffee pieces. the toffee melts a little at the edges into chewy caramel pockets.',
    inside: 'salted butter, brown sugar, granulated sugar, eggs, vanilla extract, all-purpose flour, baking soda, toffee pieces.',
    allergens: "contains wheat, milk and egg. store-bought toffee pieces often contain soy and almonds. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'biscoff cookies',
    sizes: [['1 cookie', 3.5], ['half dozen', 18], ['dozen', 34]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'buttery cookie + biscoff spread.',
    menuDesc: 'a chewy brown sugar cookie made with biscoff spread for that warm, caramelized cookie-butter flavor.',
    long: 'a chewy brown sugar cookie made with salted butter and biscoff spread, so every bite tastes like warm, caramelized cookie butter.',
    inside: 'salted butter, brown sugar, granulated sugar, eggs, vanilla extract, all-purpose flour, baking soda, biscoff spread.',
    allergens: "contains wheat, milk and egg. biscoff spread contains wheat and soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'cookies and cream cookies',
    sizes: [['1 cookie', 3.5], ['half dozen', 18], ['dozen', 34]],
    unit: '1 cookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'buttery cookie + crushed oreos.',
    menuDesc: 'a chewy brown sugar cookie packed with big chunks of crushed oreo cookies.',
    long: 'a chewy brown sugar cookie made with salted butter and loaded with chunks of oreo cookies, so you get cookies-and-cream crunch in every bite.',
    inside: 'salted butter, brown sugar, granulated sugar, eggs, vanilla extract, all-purpose flour, baking soda, oreo cookies.',
    allergens: "contains wheat, milk and egg. oreo cookies contain wheat and soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'brownies',
    sizes: [['1 brownie', 5]],
    unit: '1 brownie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'fudgy middle, crackly top.',
    menuDesc: 'classic fudgy brownies — dense, chocolatey middles and a shiny, crackly top.',
    long: 'dense, fudgy brownies made with real chocolate and cocoa, with a shiny, crackly top. baked in a pan and cut into big, generous squares.',
    inside: 'chocolate, salted butter, granulated sugar, eggs, vanilla extract, cocoa powder, flour.',
    allergens: "contains wheat, milk and egg. chocolate usually contains soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
  },
  {
    name: 'brookies',
    sizes: [['1 brookie', 6]],
    unit: '1 brookie',
    allergy: 'wheat, milk, egg, soy',
    desc: 'fudgy brownie + cookie dough chunks.',
    menuDesc: 'a fudgy brownie loaded with big chunks of chocolate chip cookie dough, baked right in.',
    long: 'a big fudgy brownie with chunks of chocolate chip cookie dough folded in and baked right in, so you get pockets of chewy, golden cookie in every bite of rich chocolate.',
    inside: 'brownie: chocolate, salted butter, granulated sugar, eggs, vanilla extract, cocoa powder, flour.\ncookie dough: salted butter, brown sugar, granulated sugar, eggs, vanilla extract, all-purpose flour, baking soda, chocolate chips.',
    allergens: "contains wheat, milk and egg. chocolate and chocolate chips usually contain soy. made in a home kitchen that handles lots of different ingredients, including all the major allergens, so i can't promise anything is allergen-free.",
    store: 'best within 2–3 days. keep in an airtight container. to warm up, pop it in the oven at 350°F for 3–5 minutes for the best texture.',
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
