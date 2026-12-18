# GoldenSip – Fast Food, Tea & Coffee

A complete restaurant website for **GoldenSip**, built with plain **HTML, CSS and JavaScript** (no frameworks, no build step). Black, gold and cream luxury design, mobile friendly.

**Live site:** https://hizar-devs.github.io/goldensip-restaurant/

![GoldenSip home page](docs/hero.jpg)

## Features

- **Welcome screen** – a short, elegant intro (logo, name and a gold loading line) that slides away on its own
- **Menu with categories** – burgers first (GoldenSip Smash, Zinger, Crunch), then drinks, ice cream and coffee – Deals, Burgers (Smash, Zinger, Crunch), Pizza, Fries & Sides (including potato chips), Tea, Coffee, Cakes, Ice Cream and Special Drinks
- **Tea-time cakes** – six cake slices, each with a suggested chai or coffee pairing
- **Ice Cream Parlour** – eight flavours and treats: vanilla, chocolate, strawberry, mango, kulfi, a three-scoop trio, a brownie sundae and hot fudge
- **13 combo deals** – clean numbered deal cards with savings, "Serves 1/2/4", the items included and tabs (For 1, For 2, Family), including Pizza + Zinger + Wings, Zinger + Crunch + Wings, the Zinger Meal, a Wings Bucket, Crunch & Chips, Chai & Cake and Coffee & Cake
- **3D deal models** – every deal shows its food as swinging 3D models (smash, zinger and crunch burgers, pizza, fries, chips, Kashmiri chai, cappuccino, wings, cold drinks, cake slices) built with three.js; drag to spin. One shared WebGL renderer draws every card, so many deals work on phones too
- **Cart & checkout** – delivery or pickup, free delivery over Rs 2,000, orders sent straight to the restaurant on WhatsApp
- **Spin & Win** – shown as a step in the cart just before the payment details ("Spin before you pay"). A lit-up prize wheel with 10 free spins a day (`SPINS_PER_DAY`; a new spin replaces the current prize); prizes (5–15% off, free delivery, free chai, fries, brownie or cappuccino) get a code and are applied to the cart automatically
- **Birthday deal** – 10% off, or 12% off for 10+ guests or orders of Rs 5,000+
- **Track Order** – order number with a live status timeline
- **Manager Dashboard** – PIN protected; orders, revenue, best sellers, status updates and table reservations
- **Table reservations** – with opening-hours check, sent on WhatsApp
- **Inside GoldenSip & gallery** – restaurant photos with a full-screen viewer
- **Open now / Closed badge**, FAQ, contact form, Google Map, floating WhatsApp button

![Deals with 3D models](docs/deals-3d.jpg)

## Run it

Open `index.html` in any browser. That's it.

## Change the details

Everything the owner needs to edit is at the top of [`js/app.js`](js/app.js):

| Setting | What it does |
| --- | --- |
| `whatsapp` / `phone` | Number that receives orders, bookings and messages |
| `address`, `mapSearch` | Address and map location |
| `openHours` | Opening hours (used by the Open/Closed badge, footer and bookings) |
| `deliveryFee`, `freeDeliveryOver` | Delivery pricing |
| `birthday` | Birthday discount percentages and limits |
| `SPIN_PRIZES` | Spin & Win prizes, how often each comes up (`weight`) and the minimum order (`min`) |
| `managerPin` | Dashboard PIN |
| `MENU` | Menu items, prices, photos and deals (a deal's normal price is calculated from its `includes`) |

## Notes

- Orders and the dashboard are stored in the browser (`localStorage`). Orders reach the restaurant through WhatsApp; a shared, multi-device dashboard would need a backend database.
- The dashboard PIN keeps casual visitors out but is not real security.
- Spin & Win is limited to 10 spins per day per browser. Someone could clear their browser data to spin again, so check the prize code in the WhatsApp order.
- Food and interior photos are from [Unsplash](https://unsplash.com) and are placeholders for the restaurant's own photos.

## Built with

HTML · CSS · JavaScript · [three.js](https://threejs.org) (r158) · Google Fonts (Playfair Display, Poppins)
