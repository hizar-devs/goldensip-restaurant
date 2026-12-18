/* ==========================================================
   GoldenSip – Fast Food, Tea & Coffee
   Edit the settings and menu below to update the website.
   ========================================================== */

// ===== RESTAURANT SETTINGS (change these) =====
const RESTAURANT = {
  name: "GoldenSip",
  phone: "0319 5500411",           // shown on the website
  whatsapp: "923195500411",        // orders are sent here (92 + number without the first 0)
  address: "Shop 12, Main Food Street, Your City",
  currency: "Rs",
  deliveryFee: 150,
  freeDeliveryOver: 2000,
  managerPin: "1234",
  // Birthday deal: 10% off, or 12% off for big celebrations
  birthday: { discount: 10, bigDiscount: 12, bigOrderOver: 5000, bigGroup: 10 },              // PIN for the Manager Dashboard
  mapSearch: "Main Food Street",   // what Google Maps should show (your shop name + area works best)
  // Opening hours in 24h format. Past midnight counts on: 25 = 1 am, 26 = 2 am.
  // Days: 0 Sunday, 1 Monday ... 6 Saturday
  openHours: {
    0: [11, 15], 1: [11, 15], 2: [11, 15], 3: [11, 15],
    4: [11, 15], 5: [11, 15], 6: [11, 15]
  }
};

// ===== MENU =====
const CATEGORIES = ["All", "Burgers", "Drinks", "Ice Cream", "Coffee", "Tea", "Cakes", "Pizza", "Fries & Sides", "Deals"];

const MENU = [
  { id: "smash",      cat: "Burgers",       name: "GoldenSip Smash Burger",   price: 749, img: "burger-classic",  badge: "Signature", desc: "Two smashed beef patties, melted cheddar, caramelised onions and our golden sauce." },
  { id: "crispy",     cat: "Burgers",       name: "Zinger Burger",            price: 599, img: "burger-zinger",   badge: "Hot & Crispy", desc: "Spicy, crispy fried chicken fillet with lettuce and creamy mayo." },
  { id: "crunch",     cat: "Burgers",       name: "Crunch Burger",            price: 649, img: "burger-crunch",   desc: "Extra-crunchy chicken fillet, melted cheese and fresh coleslaw." },
  { id: "tikkapizza", cat: "Pizza",         name: "Chicken Tikka Pizza (Medium)", price: 1150, img: "pizza-tikka", badge: "Signature", desc: "Spicy tikka chicken, onions, green chillies and stretchy mozzarella. 10 inch." },
  { id: "pepperoni",  cat: "Pizza",         name: "Pepperoni Pizza (Medium)", price: 1250, img: "pizza-pepperoni", desc: "Beef pepperoni and mozzarella on our rich tomato sauce. 10 inch." },
  { id: "perifries",  cat: "Fries & Sides", name: "Peri Peri Loaded Fries",   price: 399, img: "fries",           badge: "Signature", desc: "Crispy fries with peri peri seasoning, cheese sauce and herbs." },
  { id: "wings",      cat: "Fries & Sides", name: "Hot Wings (6 pcs)",        price: 549, img: "wings",           desc: "Glazed spicy chicken wings with a cooling dip." },
  { id: "chips",      cat: "Fries & Sides", name: "Potato Chips",             price: 249, img: "chips",           desc: "Classic golden potato chips (fries), lightly salted." },
  { id: "kashmiri",   cat: "Tea",           name: "Kashmiri Chai",            price: 349, img: "chai-spiced",     badge: "Signature", desc: "Creamy pink tea with cardamom, topped with crushed pistachio." },
  { id: "karak",      cat: "Tea",           name: "Karak Chai",               price: 199, img: "chai-glass",      desc: "Strong, sweet milk tea brewed slowly with spices." },
  { id: "doodhpatti", cat: "Tea",           name: "Doodh Patti",              price: 149, img: "chai-teapot",     desc: "Classic tea brewed in pure milk, the proper way." },
  { id: "cappuccino", cat: "Coffee",        name: "Classic Cappuccino",       price: 299, img: "coffee-latte",    badge: "Signature", desc: "Double espresso with steamed milk and velvety foam." },
  { id: "latte",      cat: "Coffee",        name: "Café Latte",               price: 329, img: "coffee-cheers",   desc: "Smooth espresso with lots of silky steamed milk." },
  { id: "espresso",   cat: "Coffee",        name: "Double Espresso",          price: 249, img: "coffee-cup",      desc: "A short, rich double shot from freshly ground beans." },
  // Ice creams
  { id: "icevanilla",    cat: "Ice Cream", name: "Vanilla Sprinkle Scoops", price: 249, img: "ice-vanilla",    desc: "Two scoops of creamy vanilla with rainbow sprinkles." },
  { id: "icechocolate",  cat: "Ice Cream", name: "Chocolate Cone",          price: 249, img: "ice-chocolate",  desc: "Rich chocolate ice cream in a crunchy waffle cone." },
  { id: "icestrawberry", cat: "Ice Cream", name: "Strawberry Swirl Cone",   price: 249, img: "ice-strawberry", desc: "Strawberry and cream swirl in a waffle cone." },
  { id: "icemango",      cat: "Ice Cream", name: "Mango Delight",           price: 299, img: "ice-mango",      badge: "Seasonal", desc: "Real mango ice cream, two scoops." },
  { id: "icekulfi",      cat: "Ice Cream", name: "Berry Kulfi Stick",       price: 199, img: "ice-kulfi",      desc: "Creamy kulfi-style ice cream stick with mixed berries." },
  { id: "icetrio",       cat: "Ice Cream", name: "Ice Cream Trio",          price: 549, img: "ice-trio",       badge: "Try All", desc: "Choose any three flavours: vanilla, chocolate, strawberry, mango or pistachio." },
  { id: "icesundae",     cat: "Ice Cream", name: "Brownie Sundae",          price: 499, img: "ice-sundae",     desc: "Warm brownie, chocolate and vanilla ice cream, fudge and nuts." },
  { id: "icefudge",      cat: "Ice Cream", name: "Hot Fudge Sundae",        price: 449, img: "ice-fudge",      desc: "Vanilla ice cream, whipped cream and hot chocolate fudge." },
  // Cakes to enjoy with tea or coffee ("pair" shows what goes best with it)
  { id: "redvelvet",   cat: "Cakes", name: "Red Velvet Slice",       price: 449, img: "cake-redvelvet",  badge: "Tea-time Favourite", pair: "Kashmiri Chai", desc: "Soft red velvet layers with whipped cream cheese frosting." },
  { id: "tiramisu",    cat: "Cakes", name: "Tiramisu",               price: 499, img: "cake-tiramisu",   pair: "Classic Cappuccino", desc: "Coffee-soaked sponge, mascarpone cream and cocoa." },
  { id: "chocofudge",  cat: "Cakes", name: "Chocolate Fudge Cake",   price: 449, img: "cake-chocolate",  pair: "Café Latte", desc: "Rich chocolate sponge with a thick fudge glaze." },
  { id: "cheesecake",  cat: "Cakes", name: "Blueberry Cheesecake",   price: 549, img: "cake-cheesecake", pair: "Double Espresso", desc: "Baked New York cheesecake topped with blueberry compote." },
  { id: "strawcake",   cat: "Cakes", name: "Strawberry Cream Cake",  price: 399, img: "cake-strawberry", pair: "Karak Chai", desc: "Light vanilla sponge with fresh cream and strawberries." },
  { id: "brownie",     cat: "Cakes", name: "Fudge Brownie",          price: 299, img: "cake-brownie",    pair: "Doodh Patti", desc: "Dense, gooey chocolate brownie, served warm." },
  // Special drinks
  { id: "icedcaramel", cat: "Drinks", name: "Iced Caramel Latte",    price: 449, img: "drink-icedlatte",  badge: "Special", desc: "Espresso, cold milk and golden caramel over ice." },
  { id: "coldcoffee",  cat: "Drinks", name: "Golden Cold Coffee",    price: 399, img: "drink-icedcoffee", desc: "Thick, creamy blended cold coffee with a vanilla scoop." },
  { id: "oreoshake",   cat: "Drinks", name: "Oreo Shake",            price: 549, img: "drink-oreo",       badge: "Special", desc: "Vanilla ice cream blended with Oreo, topped with cream." },
  { id: "freakshake",  cat: "Drinks", name: "Chocolate Freakshake",  price: 699, img: "drink-freakshake", badge: "Special", desc: "Loaded chocolate shake with brownie, cream and sauce." },
  { id: "strawberry",  cat: "Drinks", name: "Strawberry Cooler",     price: 379, img: "drink-strawberry", desc: "Fresh strawberry, lime and soda over crushed ice." },
  { id: "mojito",      cat: "Drinks", name: "Mint Mojito",           price: 349, img: "drink-mojito",     desc: "Fresh mint, lime and sparkling soda. Alcohol free." },
  { id: "lemonade",    cat: "Drinks", name: "Fresh Lemonade",        price: 299, img: "drink-lemonade",   desc: "Squeezed lemons, a hint of rosemary and ice." },
  { id: "berryblast",  cat: "Drinks", name: "Berry Blast Smoothie",  price: 499, img: "drink-berry",      desc: "Mixed berries, yogurt and honey, blended thick." },
  // Deals: "was" is the normal price of the items bought separately
  // includes: [menu item id, quantity]. The "was" price is worked out from these.
  // models: which 3D models show on the deal card (burger, fries, chai, cappuccino, wings, drink, coldcoffee)
  { id: "goldencombo", cat: "Deals", num: "01", group: "solo",   serves: 1, name: "Golden Combo",        price: 1299, img: "hero-burger",   imgs: ["burger-classic", "fries", "chai-spiced"],           badge: "Best Value", models: ["burger", "fries", "chai"],                  includes: [["smash", 1], ["perifries", 1], ["kashmiri", 1]], desc: "Our signature burger meal with Kashmiri chai." },
  { id: "lunchbox",    cat: "Deals", num: "02", group: "solo",   serves: 1, name: "Lunch Box Deal",      price: 1149, img: "burger-zinger", imgs: ["burger-zinger", "fries", "drink-mojito"],           badge: "Lunch Special", models: ["zinger", "fries", "drink"],          includes: [["crispy", 1], ["perifries", 1], ["mojito", 1]], desc: "A crispy chicken lunch with a cold mint mojito." },
  { id: "chaibreak",   cat: "Deals", num: "03", group: "solo",   serves: 1, name: "Chai & Fries Break",  price: 649,  img: "fries",         imgs: ["chai-spiced", "fries"],                             models: ["chai", "fries"],                                             includes: [["kashmiri", 1], ["perifries", 1]], desc: "The perfect afternoon break." },
  { id: "chaicake",    cat: "Deals", num: "07", group: "solo",   serves: 1, name: "Chai & Cake",         price: 699,  img: "cake-redvelvet", imgs: ["chai-spiced", "cake-redvelvet"],                 badge: "Tea Time", models: ["chai", "redvelvet"],                       includes: [["kashmiri", 1], ["redvelvet", 1]], desc: "Kashmiri chai with a slice of red velvet." },
  { id: "coffeecake",  cat: "Deals", num: "08", group: "solo",   serves: 1, name: "Coffee & Cake",       price: 699,  img: "cake-tiramisu",  imgs: ["coffee-latte", "cake-tiramisu"],                 badge: "Coffee Break", models: ["cappuccino", "tiramisu"],               includes: [["cappuccino", 1], ["tiramisu", 1]], desc: "A classic cappuccino with tiramisu." },
  { id: "pizzaparty",  cat: "Deals", num: "09", group: "duo",    serves: 2, name: "Pizza, Zinger & Wings", price: 1949, img: "pizza-tikka",   imgs: ["pizza-tikka", "burger-zinger", "wings"],         badge: "Party Pick", models: ["pizza", "zinger", "wings"],             includes: [["tikkapizza", 1], ["crispy", 1], ["wings", 1]], desc: "A medium tikka pizza, a zinger and hot wings." },
  { id: "crunchtrio",  cat: "Deals", num: "10", group: "duo",    serves: 2, name: "Zinger, Crunch & Wings", price: 1549, img: "burger-crunch", imgs: ["burger-zinger", "burger-crunch", "wings"],       badge: "Crispy Trio", models: ["zinger", "crunch", "wings"],           includes: [["crispy", 1], ["crunch", 1], ["wings", 1]], desc: "Both crispy chicken burgers with hot wings." },
  { id: "zingermeal",  cat: "Deals", num: "11", group: "solo",   serves: 1, name: "Zinger Meal",          price: 999,  img: "burger-zinger", imgs: ["burger-zinger", "chips", "drink-mojito"],        badge: "Solo Meal", models: ["zinger", "chips", "drink"],              includes: [["crispy", 1], ["chips", 1], ["mojito", 1]], desc: "Zinger burger with potato chips and a cold drink." },
  { id: "wingsbucket", cat: "Deals", num: "12", group: "duo",    serves: 2, name: "Wings Bucket",         price: 1149, img: "wings",         imgs: ["wings", "chips"],                               badge: "Share It", models: ["wings", "chips", "wings"],                 includes: [["wings", 2], ["chips", 1]], desc: "12 hot wings with potato chips to share." },
  { id: "crunchchips", cat: "Deals", num: "13", group: "solo",   serves: 1, name: "Crunch & Chips",       price: 799,  img: "burger-crunch", imgs: ["burger-crunch", "chips"],                       models: ["crunch", "chips"],                                           includes: [["crunch", 1], ["chips", 1]], desc: "Crunch burger with golden potato chips." },
  { id: "coffeedate",  cat: "Deals", num: "04", group: "duo",    serves: 2, name: "Coffee Date for Two", price: 999,  img: "coffee-cheers", imgs: ["coffee-cheers", "wings"],                           models: ["cappuccino", "wings", "cappuccino"],                         includes: [["cappuccino", 2], ["wings", 1]], desc: "Two cappuccinos and wings to share." },
  { id: "duodeal",     cat: "Deals", num: "05", group: "duo",    serves: 2, name: "Duo Deal",            price: 2599, img: "hero-burger",   imgs: ["burger-classic", "fries", "drink-icedcoffee"],      badge: "Popular", models: ["burger", "fries", "coldcoffee", "burger"],  includes: [["smash", 2], ["perifries", 2], ["coldcoffee", 2]], desc: "Two full smash burger meals with cold coffee." },
  { id: "familyfeast", cat: "Deals", num: "06", group: "family", serves: 4, name: "Family Feast",        price: 5999, img: "burger-classic", imgs: ["burger-classic", "wings", "fries", "drink-mojito"], badge: "Family Size", models: ["burger", "wings", "fries", "drink"],    includes: [["smash", 4], ["wings", 2], ["perifries", 4], ["mojito", 4]], desc: "Feeds the whole family: burgers, wings, fries and drinks." }
];

// ===== SPIN & WIN prizes =====
// weight = how often it comes up (higher = more often). min = smallest order (before discount) to use it.
const SPIN_PRIZES = [
  { id: "off5",     label: "5% Off",               wheel: ["5%", "OFF"],      type: "pct",      value: 5,  min: 0,    weight: 24 },
  { id: "chai",     label: "Free Kashmiri Chai",   wheel: ["FREE", "CHAI"],   type: "item",     item: "kashmiri",   min: 800,  weight: 12 },
  { id: "off10",    label: "10% Off",              wheel: ["10%", "OFF"],     type: "pct",      value: 10, min: 1000, weight: 18 },
  { id: "delivery", label: "Free Delivery",        wheel: ["FREE", "DELIVERY"], type: "delivery", min: 0,  weight: 16 },
  { id: "fries",    label: "Free Peri Peri Fries", wheel: ["FREE", "FRIES"],  type: "item",     item: "perifries",  min: 1200, weight: 8 },
  { id: "off15",    label: "15% Off",              wheel: ["15%", "OFF"],     type: "pct",      value: 15, min: 2000, weight: 4 },
  { id: "brownie",  label: "Free Fudge Brownie",   wheel: ["FREE", "BROWNIE"], type: "item",    item: "brownie",    min: 800,  weight: 10 },
  { id: "coffee",   label: "Free Cappuccino",      wheel: ["FREE", "COFFEE"], type: "item",     item: "cappuccino", min: 1000, weight: 8 }
];
const SPIN_VALID_HOURS = 24;
const SPINS_PER_DAY = 10; // free spins each customer gets per day

// Work out each deal's normal price from its items, so the savings are always correct
MENU.forEach(m => {
  if (m.includes) m.was = m.includes.reduce((sum, [id, q]) => sum + MENU.find(x => x.id === id).price * q, 0);
});

const GALLERY = [
  ["cafe", "Our café"],
  ["hero-burger", "Smash burger & fries"],
  ["coffee-latte", "Latte art"],
  ["chai-teapot", "Chai, the proper way"],
  ["coffee-grind", "Freshly ground beans"],
  ["wings", "Hot wings"],
  ["coffee-cheers", "Coffee with friends"],
  ["chai-spiced", "Kashmiri chai"]
];

const FAQS = [
  ["Where do you deliver?", "We deliver within 5 km of the shop. Delivery is Rs 150, and free on orders over Rs 2,000. Usual delivery time is 30 to 45 minutes."],
  ["How do I pay?", "Cash on delivery, card on delivery or bank transfer. Pick your payment method at checkout."],
  ["How does ordering work?", "Add items to your cart, fill in your details and tap Place Order. Your order opens in WhatsApp, ready to send to us, and you get an order number to track it."],
  ["Can I pick up my order?", "Yes. Choose Pickup at checkout and we will tell you when it is ready at the counter."],
  ["Do you take table bookings?", "Yes. Use the Reserve a Table form and we will confirm your booking on WhatsApp."],
  ["What are your opening hours?", "We are open every day from 11 am to 3 pm. You can see today's timing at the top of the page and in the footer."]
];

// Order steps shown on Track Order and in the Dashboard
const STATUSES = ["received", "preparing", "ready", "completed"];
const statusLabel = (s, type) => ({
  received: "Order received",
  preparing: "Preparing",
  ready: type === "Pickup" ? "Ready for pickup" : "Out for delivery",
  completed: type === "Pickup" ? "Picked up" : "Delivered",
  cancelled: "Cancelled"
}[s]);

/* ================= helpers ================= */
const $ = id => document.getElementById(id);
const money = n => RESTAURANT.currency + " " + Number(n).toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const store = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} };
const findItem = id => MENU.find(m => m.id === id);
const imgSrc = name => `images/${name}.jpg`;

let toastTimer;
function toast(text) {
  const t = $("toast");
  t.textContent = text;
  t.classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("on"), 1800);
}

/* ================= state ================= */
let cart = load("gs-cart", {});           // { itemId: qty }
let orders = load("gs-orders", []);       // saved orders
let bookings = load("gs-bookings", []);   // table reservations
let activeCat = "All";
let dashFilter = "active";

const saveCart = () => store("gs-cart", cart);
const saveOrders = () => store("gs-orders", orders);

function cartLines() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ item: findItem(id), qty }))
    .filter(l => l.item && l.qty > 0);
}
function birthdayRate(sub) {
  const b = RESTAURANT.birthday;
  return sub >= b.bigOrderOver ? b.bigDiscount : b.discount;
}
function cartTotals() {
  const sub = cartLines().reduce((a, l) => a + l.item.price * l.qty, 0);
  const delivery = document.querySelector('input[name="type"]:checked')?.value === "Delivery"
    && sub > 0 && sub < RESTAURANT.freeDeliveryOver ? RESTAURANT.deliveryFee : 0;
  let birthday = !!$("cBday")?.checked && sub > 0;
  let rate = birthday ? birthdayRate(sub) : 0;
  let discount = Math.round(sub * rate / 100);

  // Spin & Win prize (one offer per order: the one that saves more is used)
  const r = activeReward();
  let reward = null, rewardHint = "";
  if (r && sub > 0) {
    const p = r.prize, isDelivery = document.querySelector('input[name="type"]:checked')?.value === "Delivery";
    if (sub < p.min) rewardHint = `Add ${money(p.min - sub)} more to use your spin prize: ${p.label}.`;
    else if (p.type === "delivery" && !isDelivery) rewardHint = "Your Free Delivery prize works on delivery orders.";
    else {
      const value = p.type === "pct" ? Math.round(sub * p.value / 100) : p.type === "item" ? findItem(p.item).price : delivery;
      if (p.type === "delivery" && !delivery) rewardHint = "Delivery is already free on this order, so your prize is saved for later.";
      else if (birthday && discount >= value) rewardHint = "Your birthday discount saves more, so it is used instead of your spin prize.";
      else {
        reward = { ...r, value, freeItem: p.type === "item" ? findItem(p.item).name : "" };
        if (birthday) { rewardHint = "Your spin prize saves more than the birthday discount, so it is used instead."; birthday = false; rate = 0; discount = 0; }
      }
    }
  }
  const rewardDisc = reward && reward.prize.type === "pct" ? reward.value : 0;
  const finalDelivery = reward && reward.prize.type === "delivery" ? 0 : delivery;
  return { sub, delivery: finalDelivery, birthday, rate, discount, reward, rewardDisc, rewardHint, total: sub - discount - rewardDisc + finalDelivery };
}

/* ================= spin & win ================= */
function activeReward() {
  const r = load("gs-spin", null);
  if (!r || r.used || Date.now() - r.wonAt > SPIN_VALID_HOURS * 3600e3) return null;
  const prize = SPIN_PRIZES.find(p => p.id === r.prizeId);
  return prize ? { ...r, prize } : null;
}
// Spins used today on this device; the newest prize replaces the previous one
const spinsUsed = () => { const c = load("gs-spin-count", null); return c && c.day === new Date().toDateString() ? c.n : 0; };
const spinsLeft = () => Math.max(0, SPINS_PER_DAY - spinsUsed());
const spunToday = () => spinsLeft() === 0;

function setQty(id, qty) {
  if (qty > 0) cart[id] = qty; else delete cart[id];
  saveCart();
  renderMenu();
  renderDeals();
  renderCart();
}

/* ================= menu ================= */
function renderFilters() {
  $("filters").innerHTML = CATEGORIES.map(c =>
    `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === activeCat}">${esc(c)}</button>`
  ).join("");
}

function qtyControl(id, qty) {
  return `<div class="qty"><button type="button" data-dec="${id}" aria-label="Remove one">−</button><span>${qty}</span><button type="button" data-inc="${id}" aria-label="Add one">+</button></div>`;
}

function cardHTML(m, i = 0) {
  const qty = cart[m.id] || 0;
  return `<article class="card" style="animation-delay:${i * 40}ms">
      <div class="card-img">
        ${m.imgs ? `<div class="collage c${Math.min(m.imgs.length, 4)}">${m.imgs.slice(0, 4).map(i => `<img src="${imgSrc(i)}" alt="" loading="lazy" width="320" height="240">`).join("")}</div>` : `<img src="${imgSrc(m.img)}" alt="${esc(m.name)}" loading="lazy" width="640" height="480">`}
        ${m.badge ? `<span class="badge">${esc(m.badge)}</span>` : ""}
      </div>
      <div class="card-body">
        <span class="card-cat">${esc(m.cat)}</span>
        <h3>${esc(m.name)}</h3>
        <p>${m.includes ? esc(m.includes.map(([id, q]) => `${q} × ${findItem(id).name}`).join(", ")) : esc(m.desc)}</p>
        ${m.pair ? `<span class="pair">☕ Best with ${esc(m.pair)}</span>` : ""}
        <div class="card-foot">
          <span class="price">${money(m.price)}${m.was ? ` <s style="display:block;font-family:var(--sans);font-size:13px;color:var(--muted);font-weight:400">${money(m.was)}</s>` : ""}</span>
          ${qty ? qtyControl(m.id, qty) : `<button class="add-btn" type="button" data-inc="${m.id}">Add to Cart</button>`}
        </div>
      </div>
    </article>`;
}

function renderMenu() {
  // "All" follows the category order: burgers first, then drinks, ice cream, coffee...
  const rank = c => CATEGORIES.indexOf(c);
  const items = MENU.filter(m => activeCat === "All" || m.cat === activeCat)
    .map((m, i) => [m, i]).sort((a, b) => rank(a[0].cat) - rank(b[0].cat) || a[1] - b[1]).map(([m]) => m);
  $("menuGrid").innerHTML = items.map(cardHTML).join("");
  // Special drinks section
  $("drinksGrid").innerHTML = MENU.filter(m => m.cat === "Drinks").map(cardHTML).join("");
  // Tea-time cakes section
  $("cakesGrid").innerHTML = MENU.filter(m => m.cat === "Cakes").map(cardHTML).join("");
  $("iceGrid").innerHTML = MENU.filter(m => m.cat === "Ice Cream").map(cardHTML).join("");
  $("coffeeGrid").innerHTML = MENU.filter(m => m.cat === "Coffee").concat(MENU.filter(m => m.cat === "Tea")).map(cardHTML).join("");
}

/* ================= cart ================= */
const emptyCartHTML = `<div class="cart-empty"><svg><use href="#cup"/></svg><p>Your cart is empty.<br>Add something golden from the menu.</p></div>`;

function renderCart() {
  const lines = cartLines();
  const count = lines.reduce((a, l) => a + l.qty, 0);
  $("cartCount").textContent = count;

  if ($("orderDone").innerHTML) return; // success screen is showing

  if (!lines.length) {
    $("cartItems").innerHTML = emptyCartHTML;
    $("cartTotals").innerHTML = "";
    $("checkout").hidden = true;
    $("cartSpin").innerHTML = "";
    return;
  }
  $("checkout").hidden = false;
  $("cartItems").innerHTML = lines.map(({ item, qty }) => `
    <div class="cart-line">
      <img src="${imgSrc(item.img)}" alt="" width="64" height="64">
      <div><b>${esc(item.name)}</b><small>${money(item.price)}</small></div>
      ${qtyControl(item.id, qty)}
    </div>`).join("");

  const t = cartTotals();
  const isDelivery = document.querySelector('input[name="type"]:checked').value === "Delivery";
  const left = RESTAURANT.freeDeliveryOver - t.sub;
  $("cartTotals").innerHTML = `<div class="totals">
      <div><span>Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.discount ? `<div class="disc"><span>🎂 Birthday discount (${t.rate}%)</span><span>− ${money(t.discount)}</span></div>` : ""}
      ${t.reward && t.reward.prize.type === "pct" ? `<div class="disc"><span>🎁 Spin prize (${t.reward.prize.value}% off)</span><span>− ${money(t.rewardDisc)}</span></div>` : ""}
      ${t.reward && t.reward.prize.type === "item" ? `<div class="disc"><span>🎁 Spin prize: ${esc(t.reward.freeItem)}</span><span>Free</span></div>` : ""}
      ${t.reward && t.reward.prize.type === "delivery" ? `<div class="disc"><span>🎁 Spin prize: Free delivery</span><span>− ${money(t.reward.value)}</span></div>` : ""}
      <div><span>Delivery</span><span>${isDelivery ? (t.delivery ? money(t.delivery) : "Free") : "Pickup"}</span></div>
      <div class="grand"><span>Total</span><span>${money(t.total)}</span></div>
      ${t.rewardHint ? `<p class="free-hint">🎁 ${esc(t.rewardHint)}</p>` : ""}
      ${!isOpenNow() ? `<p class="closed-note">We are closed right now (open ${hoursText(new Date().getDay())}). You can still send your order and we will confirm it when we open.</p>` : ""}
      ${isDelivery && left > 0 ? `<p class="free-hint">Add ${money(left)} more for free delivery.</p>` : ""}
      ${t.birthday && t.rate < RESTAURANT.birthday.bigDiscount ? `<p class="free-hint">Add ${money(RESTAURANT.birthday.bigOrderOver - t.sub)} more to get ${RESTAURANT.birthday.bigDiscount}% birthday discount.</p>` : ""}
    </div>`;
  $("addrRow").hidden = !isDelivery;
  renderCartSpin();
}

// Spin & Win step shown in the cart, just before the payment details
function renderCartSpin() {
  const r = activeReward();
  $("cartSpin").innerHTML = r
    ? `<div class="cart-spin won"><b>🎁 ${esc(r.prize.label)}</b><span>Spin prize · code ${esc(r.code)}</span></div>`
    : spunToday() ? ""
    : `<div class="cart-spin"><div><b>🎡 Spin before you pay</b><span>${spinsLeft()} free spins left today. Win up to 15% off or a free treat.</span></div><button class="btn btn-gold btn-sm" type="button" data-cartspin>Spin now</button></div>`;
}

function openCart(open) {
  $("drawer").classList.toggle("on", open);
  $("scrim").classList.toggle("on", open);
  $("drawer").setAttribute("aria-hidden", String(!open));
  if (open) $("closeCart").focus();
}

function newOrderId() {
  let id;
  do { id = "GS-" + Math.floor(1000 + Math.random() * 9000); } while (orders.some(o => o.id === id));
  return id;
}

function placeOrder(e) {
  e.preventDefault();
  const type = document.querySelector('input[name="type"]:checked').value;
  const name = $("cName").value.trim();
  const phone = $("cPhone").value.trim();
  const address = $("cAddr").value.trim();
  const error =
    !name ? "Please enter your name." :
    phone.replace(/\D/g, "").length < 7 ? "Please enter a valid phone number." :
    type === "Delivery" && address.length < 6 ? "Please enter your full delivery address." : "";
  $("checkoutErr").textContent = error;
  if (error) return;

  const t = cartTotals();
  const order = {
    id: newOrderId(),
    createdAt: Date.now(),
    type, name, phone,
    address: type === "Delivery" ? address : "",
    payment: $("cPay").value,
    note: $("cNote").value.trim(),
    items: cartLines().map(l => ({ id: l.item.id, name: l.item.name, price: l.item.price, qty: l.qty })),
    subtotal: t.sub, delivery: t.delivery, total: t.total,
    birthday: t.birthday, discountRate: t.rate, discount: t.discount,
    spin: t.reward ? { code: t.reward.code, label: t.reward.prize.label, type: t.reward.prize.type, off: t.rewardDisc, freeItem: t.reward.freeItem, value: t.reward.value } : null,
    status: "received"
  };
  orders.unshift(order);
  saveOrders();
  store("gs-last-order", order.id);

  const msg = [
    `New order ${order.id} – ${RESTAURANT.name}`,
    `Type: ${type}`,
    ...order.items.map(i => `${i.qty} x ${i.name} = ${money(i.price * i.qty)}`),
    `Subtotal: ${money(order.subtotal)}`,
    order.spin ? `SPIN & WIN PRIZE: ${order.spin.label}${order.spin.off ? ` (-${money(order.spin.off)})` : ""} – code ${order.spin.code}` : "",
    order.spin && order.spin.freeItem ? `+ 1 x ${order.spin.freeItem} FREE (spin prize)` : "",
    order.discount ? `BIRTHDAY DISCOUNT (${order.discountRate}%): -${money(order.discount)} (customer will show ID with date of birth)` : "",
    `Delivery: ${type === "Pickup" ? "Pickup" : order.delivery ? money(order.delivery) : "Free"}`,
    `TOTAL: ${money(order.total)}`,
    `Name: ${name}`, `Phone: ${phone}`,
    order.address ? `Address: ${order.address}` : "",
    `Payment: ${order.payment}`,
    order.note ? `Note: ${order.note}` : ""
  ].filter(Boolean).join("\n");

  const waUrl = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener");

  if (order.spin) { const r = load("gs-spin", null); if (r) { r.used = true; store("gs-spin", r); } renderSpin(); }
  cart = {};
  saveCart();
  $("checkout").reset();
  $("checkout").hidden = true;
  $("cartItems").innerHTML = "";
  $("cartTotals").innerHTML = "";
  $("orderDone").innerHTML = `<div class="done-box">
      <p class="eyebrow" style="justify-content:center">Order placed</p>
      <p>Thank you, ${esc(name)}! Your order number is</p>
      <div class="big-id">${order.id}</div>
      <p class="muted">Total ${money(order.total)} · ${esc(type)}</p>
      <p class="form-ok" style="text-align:left">WhatsApp has opened with your order. <b>Press Send in WhatsApp</b> so our kitchen receives it. We will reply to confirm your time.</p>
      <a class="btn wa" href="${waUrl}" target="_blank" rel="noopener">WhatsApp didn't open? Send order</a>
      <a class="btn btn-gold" href="#/track?id=${order.id}" id="goTrack">Track this order</a>
      <button class="btn btn-line" type="button" id="newOrderBtn">Start a new order</button>
    </div>`;
  renderMenu();
  renderDeals();
  renderCart();
  renderDashboard();
}

/* ================= track order ================= */
function renderTrack(id) {
  const box = $("trackResult");
  if (!id) { box.innerHTML = ""; return; }
  const o = orders.find(x => x.id.toUpperCase() === id.trim().toUpperCase());
  if (!o) {
    box.innerHTML = `<div class="track-card"><p class="empty">No order found with number <b>${esc(id)}</b>. Check the number and try again.</p></div>`;
    return;
  }
  const step = STATUSES.indexOf(o.status);
  box.innerHTML = `<div class="track-card">
    <div class="track-top">
      <h3>${o.id}</h3>
      <span class="pill s-${o.status}">${statusLabel(o.status, o.type)}</span>
    </div>
    ${o.status === "cancelled"
      ? `<p class="cancelled">This order was cancelled. Please call us on ${esc(RESTAURANT.phone)} if you have questions.</p>`
      : `<ol class="timeline">${STATUSES.map((s, i) =>
          `<li class="${i <= step ? "done" : ""} ${i === step && s !== "completed" ? "now" : ""}"><span>${i < step || s === "completed" && i === step ? "✓" : i + 1}</span>${statusLabel(s, o.type)}</li>`
        ).join("")}</ol>`}
    <p class="muted">${esc(o.type)} · placed ${new Date(o.createdAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p>
    <ul class="lines">
      ${o.items.map(i => `<li><span>${i.qty} × ${esc(i.name)}</span><span>${money(i.price * i.qty)}</span></li>`).join("")}
      ${o.discount ? `<li><span>🎂 Birthday discount (${o.discountRate}%)</span><span>− ${money(o.discount)}</span></li>` : ""}
      ${o.spin ? `<li><span>🎁 Spin prize: ${esc(o.spin.label)}</span><span>${o.spin.off ? "− " + money(o.spin.off) : o.spin.freeItem ? "Free" : "Free delivery"}</span></li>` : ""}
      <li><span>Delivery</span><span>${o.type === "Pickup" ? "Pickup" : o.delivery ? money(o.delivery) : "Free"}</span></li>
      <li class="total"><span>Total</span><span>${money(o.total)}</span></li>
    </ul>
  </div>`;
}

/* ================= manager dashboard ================= */
/* ================= deals ================= */
// Deal cards are built once (so their 3D models keep running); only the buttons update.
function dealButton(d) {
  const qty = cart[d.id] || 0;
  return qty ? qtyControl(d.id, qty) : `<button class="deal-add" type="button" data-inc="${d.id}">Add to Cart</button>`;
}
const DEAL_TABS = [["all", "All Deals"], ["solo", "For 1"], ["duo", "For 2"], ["family", "Family"]];
let dealTab = "all";
const personIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="currentColor"/></svg>`;

function renderDeals() {
  const deals = MENU.filter(m => m.cat === "Deals").sort((a, b) => a.num.localeCompare(b.num));
  if (!$("dealGrid").children.length) {
    $("dealTabs").innerHTML = DEAL_TABS.map(([k, l]) => `<button type="button" data-dealtab="${k}" aria-pressed="${k === dealTab}">${l}</button>`).join("");
    $("dealGrid").innerHTML = deals.map(d => {
      const pct = Math.round((d.was - d.price) / d.was * 100);
      return `<article class="deal" data-group="${d.group}">
      <div class="deal-stage">
        <div class="deal-3d" data-deal="${d.id}" data-models="${d.models.join(",")}">
          <div class="deal-imgs">${d.imgs.map(i => `<img src="${imgSrc(i)}" alt="" loading="lazy" width="320" height="240">`).join("")}</div>
          <span class="drag-hint">Drag to rotate</span>
        </div>
        <div class="deal-top">
          <span class="deal-num">Deal ${d.num}</span>
          <span class="deal-save">Save ${money(d.was - d.price)}</span>
        </div>
      </div>
      <div class="deal-body">
        <div class="deal-meta">
          ${d.badge ? `<span class="deal-tag">${esc(d.badge)}</span>` : ""}
          <span class="serves">${personIcon}Serves ${d.serves}</span>
        </div>
        <h3>${esc(d.name)}</h3>
        <p class="deal-desc">${esc(d.desc)}</p>
        <ul class="deal-items">${d.includes.map(([id, q]) => `<li><span class="q">${q}×</span>${esc(findItem(id).name)}</li>`).join("")}</ul>
        <div class="deal-foot">
          <div class="deal-price"><span class="now">${money(d.price)}</span><span class="was-row"><s>${money(d.was)}</s><em>${pct}% off</em></span></div>
          <div class="deal-btn" data-deal-btn="${d.id}">${dealButton(d)}</div>
        </div>
      </div>
    </article>`;
    }).join("");
    return;
  }
  deals.forEach(d => { const el = document.querySelector(`[data-deal-btn="${d.id}"]`); if (el) el.innerHTML = dealButton(d); });
}

const isUnlocked = () => sessionStorage.getItem("gs-manager") === "1";

function renderDashboard() {
  $("dashLock").hidden = isUnlocked();
  $("dash").hidden = !isUnlocked();
  if (!isUnlocked()) return;

  const today = new Date().toDateString();
  const todays = orders.filter(o => new Date(o.createdAt).toDateString() === today && o.status !== "cancelled");
  const revenue = todays.reduce((a, o) => a + o.total, 0);
  const active = orders.filter(o => !["completed", "cancelled"].includes(o.status));
  $("stats").innerHTML = [
    ["Orders today", todays.length],
    ["Revenue today", money(revenue)],
    ["Active orders", active.length],
    ["Average order", todays.length ? money(Math.round(revenue / todays.length)) : money(0)]
  ].map(([k, v]) => `<div class="stat"><small>${k}</small><b>${v}</b></div>`).join("");

  const filters = [
    ["active", "Active", active.length],
    ["completed", "Completed", orders.filter(o => o.status === "completed").length],
    ["cancelled", "Cancelled", orders.filter(o => o.status === "cancelled").length],
    ["all", "All", orders.length]
  ];
  $("statusFilters").innerHTML = filters.map(([k, l, n]) =>
    `<button type="button" data-dfilter="${k}" aria-pressed="${k === dashFilter}">${l}<span class="n">${n}</span></button>`
  ).join("");

  const list = orders.filter(o =>
    dashFilter === "all" ? true :
    dashFilter === "active" ? !["completed", "cancelled"].includes(o.status) :
    o.status === dashFilter);

  $("orderList").innerHTML = list.length ? list.map(o => {
    const step = STATUSES.indexOf(o.status);
    const next = step >= 0 && step < STATUSES.length - 1 ? STATUSES[step + 1] : null;
    return `<div class="order s-${o.status}">
      <div class="order-top">
        <h3>${o.id} <span class="pill s-${o.status}">${statusLabel(o.status, o.type)}</span></h3>
        <span class="order-meta">${new Date(o.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })} · ${new Date(o.createdAt).toLocaleDateString()}</span>
      </div>
      <div class="order-meta"><b style="color:var(--cream)">${esc(o.name)}</b> · ${esc(o.phone)} · ${esc(o.type)} · ${esc(o.payment)}${o.discount ? ` · <span style="color:var(--gold)">🎂 Birthday −${o.discountRate}%</span>` : ""}${o.spin ? ` · <span style="color:var(--gold)">🎁 ${esc(o.spin.label)} (${esc(o.spin.code)})</span>` : ""}${o.address ? `<br>${esc(o.address)}` : ""}${o.note ? `<br>Note: ${esc(o.note)}` : ""}</div>
      <div class="order-items">${o.items.map(i => `${i.qty} × ${esc(i.name)}`).join(", ")} · <b style="color:var(--gold)">${money(o.total)}</b></div>
      ${o.status === "cancelled" ? "" : `<div class="order-actions">
        ${next ? `<button class="btn btn-gold" type="button" data-advance="${o.id}">Mark: ${statusLabel(next, o.type)}</button>` : ""}
        <select data-status="${o.id}" aria-label="Status for ${o.id}">${STATUSES.map(s => `<option value="${s}" ${s === o.status ? "selected" : ""}>${statusLabel(s, o.type)}</option>`).join("")}</select>
        ${o.status !== "completed" ? `<button class="link-btn" type="button" data-cancel="${o.id}">Cancel order</button>` : ""}
      </div>`}
    </div>`;
  }).join("") : `<p class="empty">No orders here yet.</p>`;

  const upcoming = bookings.filter(b => b.status !== "cancelled").sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  $("bookingList").innerHTML = upcoming.length ? upcoming.map(b => `<div class="booking">
      <b>${esc(b.name)} · ${b.guests} guests${b.birthday ? " · 🎂 Birthday" : ""}</b>
      <span class="gold">${new Date(b.date + "T" + b.time).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</span><br>
      <span>${esc(b.phone)}${b.note ? " · " + esc(b.note) : ""}</span><br>
      <button class="link-btn" style="padding:4px 0" type="button" data-unbook="${b.id}">Remove</button>
    </div>`).join("") : `<p class="muted" style="margin:0;font-size:14px">No reservations yet.</p>`;

  const counts = {};
  orders.filter(o => o.status !== "cancelled").forEach(o => o.items.forEach(i => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
  const best = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $("bestSellers").innerHTML = best.length
    ? best.map(([n, q]) => `<li>${esc(n)} <span>${q}</span></li>`).join("")
    : `<li class="muted" style="list-style:none;margin-left:-20px">No sales yet.</li>`;
}

function updateOrder(id, status) {
  const o = orders.find(x => x.id === id);
  if (!o) return;
  o.status = status;
  saveOrders();
  renderDashboard();
  toast(`${id}: ${statusLabel(status, o.type)}`);
}

/* ================= routing (#/track, #/dashboard) ================= */
function route() {
  const hash = location.hash;
  const view = hash.startsWith("#/track") ? "track" : hash.startsWith("#/dashboard") ? "dashboard" : "home";
  document.querySelectorAll("[data-view]").forEach(v => v.hidden = v.dataset.view !== view);
  document.querySelectorAll("#navLinks a").forEach(a => {
    const h = a.getAttribute("href");
    a.classList.toggle("active", view === "home" ? h === "#top" : h === "#/" + view);
  });
  $("navLinks").classList.remove("open");
  $("menuToggle").setAttribute("aria-expanded", "false");

  if (view === "track") {
    const id = new URLSearchParams(hash.split("?")[1] || "").get("id") || load("gs-last-order", "");
    $("trackId").value = id || "";
    renderTrack(id);
    window.scrollTo(0, 0);
  } else if (view === "dashboard") {
    renderDashboard();
    window.scrollTo(0, 0);
  } else if (hash && hash.length > 1) {
    // Make in-page links (#menu, #top) work after coming back from another view
    requestAnimationFrame(() => document.querySelector(hash)?.scrollIntoView());
  }
}

/* ================= events ================= */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-inc],[data-dec],[data-cat],[data-dfilter],[data-advance],[data-cancel],[data-unbook],[data-photo],[data-bday],[data-dealtab],#newOrderBtn,#goTrack,[data-cartspin],[data-opencart]");
  if (!t) return;
  if (t.hasAttribute("data-cartspin")) { openCart(false); $("spin").scrollIntoView({ behavior: "smooth", block: "center" }); }
  else if (t.hasAttribute("data-opencart")) openCart(true);
  else if (t.dataset.cat) { activeCat = t.dataset.cat; renderFilters(); renderMenu(); }
  else if (t.dataset.inc) {
    const was = cart[t.dataset.inc] || 0;
    setQty(t.dataset.inc, was + 1);
    if (!was) toast(findItem(t.dataset.inc).name + " added to cart");
    $("cartBtn").classList.remove("bump"); void $("cartBtn").offsetWidth; $("cartBtn").classList.add("bump");
  }
  else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
  else if (t.dataset.dealtab) {
    dealTab = t.dataset.dealtab;
    document.querySelectorAll("[data-dealtab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.dealtab === dealTab)));
    document.querySelectorAll("#dealGrid .deal").forEach(c => c.hidden = dealTab !== "all" && c.dataset.group !== dealTab);
  }
  else if (t.dataset.dfilter) { dashFilter = t.dataset.dfilter; renderDashboard(); }
  else if (t.dataset.advance) {
    const o = orders.find(x => x.id === t.dataset.advance);
    updateOrder(o.id, STATUSES[STATUSES.indexOf(o.status) + 1]);
  }
  else if (t.dataset.cancel) { if (confirm(`Cancel order ${t.dataset.cancel}?`)) updateOrder(t.dataset.cancel, "cancelled"); }
  else if (t.dataset.unbook) {
    if (confirm("Remove this reservation?")) { bookings = bookings.filter(b => b.id !== t.dataset.unbook); store("gs-bookings", bookings); renderDashboard(); }
  }
  else if (t.dataset.photo) {
    const cap = t.dataset.cap || "";
    $("lbImg").src = imgSrc(t.dataset.photo); $("lbImg").alt = cap; $("lbCap").textContent = cap;
    $("lightbox").showModal();
  }
  else if (t.dataset.bday === "order") {
    $("cBday").checked = true;
    renderCart();
    toast("🎂 Birthday discount will be applied at checkout");
    $("menu").scrollIntoView({ behavior: "smooth" });
  }
  else if (t.dataset.bday === "book") {
    $("rBday").checked = true;
    updateBdayHint();
    $("reserve").scrollIntoView({ behavior: "smooth" });
  }
  else if (t.id === "newOrderBtn") { $("orderDone").innerHTML = ""; renderCart(); openCart(false); location.hash = "#menu"; }
  else if (t.id === "goTrack") { $("orderDone").innerHTML = ""; renderCart(); openCart(false); }
});

function updateBdayHint() {
  const b = RESTAURANT.birthday, on = $("rBday").checked, big = +$("rGuests").value >= b.bigGroup;
  $("rBdayHint").textContent = on ? `${big ? b.bigDiscount : b.discount}% off your bill${big ? "" : ` (${b.bigDiscount}% for ${b.bigGroup}+ guests)`}` : "";
}

document.addEventListener("change", e => {
  if (e.target.name === "type" || e.target.id === "cBday") renderCart();
  if (e.target.id === "rBday" || e.target.id === "rGuests") updateBdayHint();
  if (e.target.dataset.status) updateOrder(e.target.dataset.status, e.target.value);
});

$("cartBtn").addEventListener("click", () => openCart(true));
$("closeCart").addEventListener("click", () => openCart(false));
$("scrim").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });
$("checkout").addEventListener("submit", placeOrder);

$("menuToggle").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
});

$("trackForm").addEventListener("submit", e => {
  e.preventDefault();
  const id = $("trackId").value.trim().toUpperCase();
  location.hash = "#/track?id=" + encodeURIComponent(id);
});

$("pinForm").addEventListener("submit", e => {
  e.preventDefault();
  if ($("pin").value === RESTAURANT.managerPin) {
    sessionStorage.setItem("gs-manager", "1");
    $("pin").value = ""; $("pinErr").textContent = "";
    renderDashboard();
  } else {
    $("pinErr").textContent = "Wrong PIN. Please try again.";
  }
});
$("lockBtn").addEventListener("click", () => { sessionStorage.removeItem("gs-manager"); renderDashboard(); });

// Keep tabs in sync: an order placed in one tab shows up in the dashboard in another
window.addEventListener("storage", e => {
  if (e.key === "gs-orders") {
    orders = load("gs-orders", []);
    renderDashboard();
    if (location.hash.startsWith("#/track")) renderTrack($("trackId").value);
  }
  if (e.key === "gs-bookings") { bookings = load("gs-bookings", []); renderDashboard(); }
  if (e.key === "gs-cart") { cart = load("gs-cart", {}); renderMenu(); renderCart(); }
});
window.addEventListener("hashchange", route);

/* ================= start ================= */
/* ================= opening hours ================= */
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const fmtHour = h => { const x = h % 24, m = Math.round((x % 1) * 60), hh = Math.floor(x) % 12 || 12; return hh + (m ? ":" + String(m).padStart(2, "0") : "") + (Math.floor(x) < 12 ? " am" : " pm"); };
const hoursText = d => { const r = RESTAURANT.openHours[d]; return r ? `${fmtHour(r[0])} – ${fmtHour(r[1])}` : "Closed"; };

function isOpenNow(now = new Date()) {
  const h = now.getHours() + now.getMinutes() / 60, d = now.getDay();
  const today = RESTAURANT.openHours[d], yesterday = RESTAURANT.openHours[(d + 6) % 7];
  return !!(today && h >= today[0] && h < today[1]) || !!(yesterday && h + 24 < yesterday[1]);
}

function renderHours() {
  // Group days with the same hours, Monday first: "Monday – Thursday  12 pm – 1 am"
  const order = [1, 2, 3, 4, 5, 6, 0], groups = [];
  order.forEach(d => {
    const last = groups[groups.length - 1];
    if (last && hoursText(last.days[0]) === hoursText(d)) last.days.push(d); else groups.push({ days: [d] });
  });
  $("hours").innerHTML = groups.map(g => {
    const name = g.days.length > 1 ? `${DAY_NAMES[g.days[0]]} – ${DAY_NAMES[g.days[g.days.length - 1]]}` : DAY_NAMES[g.days[0]];
    return `<li><span>${name}</span><b>${hoursText(g.days[0])}</b></li>`;
  }).join("");
  const open = isOpenNow();
  $("openBadge").textContent = open ? "Open now · Order for delivery or pickup" : `Closed now · Today ${hoursText(new Date().getDay())}`;
  $("openBadge").classList.toggle("closed", !open);
  $("cToday").textContent = hoursText(new Date().getDay());
}

/* ================= reservations & contact ================= */
function setupForms() {
  $("rGuests").innerHTML = Array.from({ length: 20 }, (_, i) => `<option ${i === 1 ? "selected" : ""}>${i + 1}</option>`).join("");
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $("rDate").min = today.toISOString().slice(0, 10);
  $("rDate").value = $("rDate").min;

  $("reserveForm").addEventListener("submit", e => {
    e.preventDefault();
    const b = { id: "R" + Date.now(), name: $("rName").value.trim(), phone: $("rPhone").value.trim(), date: $("rDate").value, time: $("rTime").value, guests: $("rGuests").value, note: $("rNote").value.trim(), birthday: $("rBday").checked };
    const err = !b.name ? "Please enter your name." : b.phone.replace(/\D/g, "").length < 7 ? "Please enter a valid phone number." : !b.date || !b.time ? "Please choose a date and time." : new Date(b.date + "T" + b.time) < new Date() ? "Please choose a time in the future." : !isOpenNow(new Date(b.date + "T" + b.time)) ? `We are open ${hoursText(new Date(b.date + "T00:00").getDay())} on that day. Please choose a time when we are open.` : "";
    $("reserveErr").textContent = err;
    if (err) return;
    bookings.push(b); store("gs-bookings", bookings);
    const when = new Date(b.date + "T" + b.time).toLocaleString([], { dateStyle: "full", timeStyle: "short" });
    const msg = `Table reservation – ${RESTAURANT.name}\nName: ${b.name}\nPhone: ${b.phone}\nWhen: ${when}\nGuests: ${b.guests}${b.birthday ? `\nBIRTHDAY CELEBRATION: ${+b.guests >= RESTAURANT.birthday.bigGroup ? RESTAURANT.birthday.bigDiscount : RESTAURANT.birthday.discount}% off the bill` : ""}${b.note ? "\nRequest: " + b.note : ""}`;
    const url = `https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener");
    $("reserveDone").innerHTML = `<p class="form-ok">Booking request for ${b.guests} on ${esc(when)} is ready. Press Send in WhatsApp and we will confirm it. <a href="${url}" target="_blank" rel="noopener">Open WhatsApp again</a></p>`;
    $("rName").value = $("rPhone").value = $("rNote").value = ""; $("rBday").checked = false; updateBdayHint();
    renderDashboard();
  });

  $("contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("mName").value.trim(), phone = $("mPhone").value.trim(), text = $("mText").value.trim();
    const err = !name ? "Please enter your name." : !text ? "Please write a message." : "";
    $("contactErr").textContent = err;
    if (err) return;
    window.open(`https://wa.me/${RESTAURANT.whatsapp}?text=${encodeURIComponent(`Message for ${RESTAURANT.name}\nFrom: ${name}${phone ? " (" + phone + ")" : ""}\n\n${text}`)}`, "_blank", "noopener");
    $("contactForm").reset();
    toast("Opening WhatsApp…");
  });
}

function renderStatic() {
  $("galleryGrid").innerHTML = GALLERY.map(([img, cap]) =>
    `<button type="button" data-photo="${img}" data-cap="${esc(cap)}" aria-label="View photo: ${esc(cap)}"><img src="${imgSrc(img)}" alt="${esc(cap)}" loading="lazy"><span>${esc(cap)}</span></button>`).join("");
  $("faqList").innerHTML = FAQS.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
  $("cAddress").textContent = RESTAURANT.address;
  $("cPhoneLink").textContent = RESTAURANT.phone;
  $("cPhoneLink").href = "https://wa.me/" + RESTAURANT.whatsapp;
  $("fabWa").href = "https://wa.me/" + RESTAURANT.whatsapp;
  $("mapFrame").src = "https://www.google.com/maps?q=" + encodeURIComponent(RESTAURANT.mapSearch) + "&output=embed";
}

$("lbClose").addEventListener("click", () => $("lightbox").close());
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) $("lightbox").close(); });
window.addEventListener("scroll", () => $("toTop").classList.toggle("show", scrollY > 700), { passive: true });
$("toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

renderHours();
setInterval(renderHours, 60000);
renderStatic();
setupForms();
$("address").textContent = RESTAURANT.address;
$("phone").textContent = RESTAURANT.phone;
$("phone").href = "https://wa.me/" + RESTAURANT.whatsapp;
$("year").textContent = new Date().getFullYear();
renderFilters();
renderMenu();
renderDeals();
renderCart();
route();

/* ================= spin & win wheel ================= */
const SEG = 360 / SPIN_PRIZES.length;
let wheelTurn = 0, spinning = false;

function buildWheel() {
  const pt = (deg, r) => { const a = deg * Math.PI / 180; return [(Math.sin(a) * r).toFixed(2), (-Math.cos(a) * r).toFixed(2)]; };
  const colors = [["#1a0f0a", "#e8bd45"], ["#d4a017", "#1a0f0a"], ["#2f1f16", "#fff7ed"], ["#e8bd45", "#1a0f0a"]];
  const segs = SPIN_PRIZES.map((p, i) => {
    const a0 = i * SEG, a1 = a0 + SEG, [x0, y0] = pt(a0, 100), [x1, y1] = pt(a1, 100);
    const [bg, fg] = colors[i % colors.length];
    const mid = a0 + SEG / 2;
    return `<path d="M0 0 L${x0} ${y0} A100 100 0 0 1 ${x1} ${y1} Z" fill="${bg}" stroke="rgba(212,160,23,.55)" stroke-width=".6"/>
      <g transform="rotate(${mid})"><text y="-66" fill="${fg}" text-anchor="middle" class="w-big">${p.wheel[0]}</text><text y="-53" fill="${fg}" text-anchor="middle" class="w-small">${p.wheel[1]}</text></g>`;
  }).join("");
  const bulbs = Array.from({ length: 24 }, (_, i) => { const [x, y] = pt(i * 15, 107); return `<circle cx="${x}" cy="${y}" r="2.6" class="bulb ${i % 2 ? "b2" : "b1"}"/>`; }).join("");
  $("wheel").innerHTML = `<svg viewBox="-116 -116 232 232" aria-hidden="true">
      <defs><radialGradient id="rimG"><stop offset=".85" stop-color="#3a2414"/><stop offset="1" stop-color="#1a0f0a"/></radialGradient></defs>
      <circle r="114" fill="url(#rimG)" stroke="#d4a017" stroke-width="2"/>
      <g class="wheel-rot" id="wheelRot">${segs}<circle r="100" fill="none" stroke="#d4a017" stroke-width="1.5"/></g>
      ${bulbs}
    </svg>`;
}

function renderSpin() {
  const r = activeReward(), spun = spunToday();
  $("spinBtn").disabled = spun || spinning;
  $("spinBtn").innerHTML = spun ? "<small>Come back</small>tomorrow" : `SPIN<small>${spinsLeft()} of ${SPINS_PER_DAY} left</small>`;
  $("spinsLeft").textContent = spun ? "No spins left today. Come back tomorrow for 10 more." : `${spinsLeft()} of ${SPINS_PER_DAY} spins left today. A new spin replaces your current prize.`;
  $("fabGift").classList.toggle("has-prize", !!r);
  $("fabGift").querySelector("span").textContent = r ? "Your prize" : "Spin & Win";
  if (r) {
    const hrs = Math.max(1, Math.round((r.wonAt + SPIN_VALID_HOURS * 3600e3 - Date.now()) / 3600e3));
    $("spinResult").innerHTML = `<div class="prize-card">
      <span class="prize-kicker">You won</span>
      <b class="prize-name">${esc(r.prize.label)}</b>
      <span class="prize-code">Code <code>${esc(r.code)}</code></span>
      <p>Applied to your cart automatically${r.prize.min ? ` on orders of ${money(r.prize.min)} or more` : ""}. Valid for the next ${hrs} hour${hrs > 1 ? "s" : ""}.</p>
      ${cartLines().length ? `<button class="btn btn-gold btn-sm" type="button" data-opencart>Continue to payment</button>` : `<a class="btn btn-gold btn-sm" href="#menu">Order now</a>`}
    </div>`;
  } else if (spun) {
    $("spinResult").innerHTML = `<div class="prize-card used"><b class="prize-name">All spins used</b><p>You have used all ${SPINS_PER_DAY} spins for today. Come back tomorrow!</p></div>`;
  } else $("spinResult").innerHTML = "";
}

function pickPrize() {
  const total = SPIN_PRIZES.reduce((a, p) => a + p.weight, 0);
  let n = Math.random() * total;
  return SPIN_PRIZES.findIndex(p => (n -= p.weight) < 0);
}

function spinWheel() {
  if (spinning || spunToday()) return;
  spinning = true;
  $("spinBtn").disabled = true;
  const i = pickPrize(), centre = i * SEG + SEG / 2;
  const jitter = (Math.random() - .5) * SEG * .6;
  const current = ((wheelTurn % 360) + 360) % 360;
  wheelTurn += 360 * 6 + ((360 - centre - current) % 360 + 360) % 360 + jitter;
  const rot = $("wheelRot");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rot.style.transition = reduce ? "none" : "transform 5.2s cubic-bezier(.12, .7, .08, 1)";
  rot.style.transform = `rotate(${wheelTurn}deg)`;
  $("wheel").classList.add("spinning");
  setTimeout(() => {
    spinning = false;
    $("wheel").classList.remove("spinning");
    const code = "GS-" + SPIN_PRIZES[i].id.toUpperCase().slice(0, 4) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    store("gs-spin", { prizeId: SPIN_PRIZES[i].id, code, wonAt: Date.now(), used: false });
    store("gs-spin-count", { day: new Date().toDateString(), n: spinsUsed() + 1 });
    renderSpin();
    renderCart();
    confetti();
    toast("🎉 You won " + SPIN_PRIZES[i].label + "!");
  }, reduce ? 300 : 5400);
}

function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.className = "confetti";
  const cols = ["#d4a017", "#e8bd45", "#fff7ed", "#a87d0e", "#f3e6d4"];
  box.innerHTML = Array.from({ length: 90 }, () => `<i style="left:${Math.random() * 100}%;background:${cols[Math.floor(Math.random() * cols.length)]};animation-delay:${Math.random() * .6}s;animation-duration:${2.2 + Math.random() * 1.8}s;--r:${Math.random() * 720 - 360}deg;--x:${(Math.random() - .5) * 200}px;width:${6 + Math.random() * 6}px;height:${8 + Math.random() * 8}px"></i>`).join("");
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 4500);
}

$("spinBtn").addEventListener("click", spinWheel);
$("spinPrizes").innerHTML = SPIN_PRIZES.map(p => `<li>${esc(p.label)}${p.min ? ` <small>on ${money(p.min)}+</small>` : ""}</li>`).join("");
buildWheel();
renderSpin();

/* ================= welcome screen ================= */
(function welcome() {
  const w = $("welcome");
  if (!w) return;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    sessionStorage.setItem("gs-welcomed", "1");
    w.classList.add("bye");
    document.documentElement.classList.remove("welcoming");
    setTimeout(() => w.remove(), 900);
  };
  w.addEventListener("click", close);                 // click anywhere to skip
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(close, reduce ? 600 : 2400);
})();
