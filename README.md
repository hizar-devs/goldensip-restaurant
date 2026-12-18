# GoldenSip – Fast Food, Tea & Coffee

A complete restaurant website for **GoldenSip**, built with plain **HTML, CSS and JavaScript** (no frameworks, no build step). Black, gold and cream luxury design, mobile friendly.

**Live site:** https://hizar-devs.github.io/goldensip-restaurant/

![GoldenSip home page](docs/hero.jpg)

## Features

- **Welcome screen** – animated gold intro with floating sparks when the site opens
- **Menu with categories** – Deals, Burgers, Fries & Sides, Tea, Coffee and Special Drinks
- **6 combo deals in fast-food promo style** – "Deal 01–06" cards with a sunburst background, "Save Rs" starburst, "Serves 1/2/4" tag, item checklist and tabs (For 1, For 2, Family)
- **3D deal models** – every deal shows its food as swinging 3D models (burger, fries, Kashmiri chai, cappuccino, wings, cold drinks) built with three.js; drag to spin
- **Cart & checkout** – delivery or pickup, free delivery over Rs 2,000, orders sent straight to the restaurant on WhatsApp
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
| `managerPin` | Dashboard PIN |
| `MENU` | Menu items, prices, photos and deals (a deal's normal price is calculated from its `includes`) |

## Notes

- Orders and the dashboard are stored in the browser (`localStorage`). Orders reach the restaurant through WhatsApp; a shared, multi-device dashboard would need a backend database.
- The dashboard PIN keeps casual visitors out but is not real security.
- Food and interior photos are from [Unsplash](https://unsplash.com) and are placeholders for the restaurant's own photos.

## Built with

HTML · CSS · JavaScript · [three.js](https://threejs.org) (r158) · Google Fonts (Playfair Display, Poppins)
