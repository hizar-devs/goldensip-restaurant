/* ==========================================================
   GoldenSip – 3D food models for the Deals section
   Each deal card gets a small 3D scene that swings gently.
   Customers can drag a model to spin it.
   If 3D is not supported, the card simply keeps its photos.
   ========================================================== */
(function () {
  if (!window.THREE) return;
  const T = THREE;

  // Which models appear on each card comes from data-models="burger,fries,..." (set in app.js)

  /* ---------- helpers ---------- */
  const mat = (color, rough = 0.6, metal = 0, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const lathe = (pts, m, seg = 48) =>
    new T.Mesh(new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg), m);
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647; // repeatable randomness

  /* ---------- models ---------- */
  // kind: "beef" (smash), "zinger" (crispy chicken + mayo) or "crunch" (crispy chicken + cheese + coleslaw)
  function burger(kind = "beef") {
    const chicken = kind !== "beef";
    const g = new T.Group();
    // bottom bun
    const bottom = lathe([[0, 0], [0.92, 0], [1.02, 0.07], [1.03, 0.18], [0.98, 0.25], [0, 0.25]], mat("#cf8435", 0.7));
    g.add(bottom);
    // patty with a bumpy edge
    const pattyGeo = new T.CylinderGeometry(1.06, 1.08, 0.24, 64, 2);
    const p = pattyGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
      const bump = chicken ? 0.16 : 0.06;                       // crispy chicken is much bumpier
      if (r > 0.5) { const k = 1 + (rand() - 0.5) * bump; p.setX(i, x * k); p.setZ(i, z * k); if (chicken) p.setY(i, p.getY(i) + (rand() - 0.5) * 0.06); }
    }
    pattyGeo.computeVertexNormals();
    const patty = new T.Mesh(pattyGeo, mat(chicken ? (kind === "zinger" ? "#c2672a" : "#d08a3b") : "#4a2513", chicken ? 0.8 : 0.95));
    patty.position.y = 0.37;
    if (chicken) patty.scale.set(1.08, 1.25, 1.08);
    g.add(patty);
    // melted cheese: a square that droops at the corners
    const cheeseGeo = new T.PlaneGeometry(1.8, 1.8, 16, 16);
    cheeseGeo.rotateX(-Math.PI / 2);
    const c = cheeseGeo.attributes.position;
    for (let i = 0; i < c.count; i++) {
      const d = Math.hypot(c.getX(i), c.getZ(i));
      if (d > 0.95) c.setY(i, -(d - 0.95) * 0.45);
    }
    cheeseGeo.computeVertexNormals();
    const cheese = new T.Mesh(cheeseGeo, mat("#f6b91a", 0.35, 0, { side: T.DoubleSide }));
    cheese.rotation.y = Math.PI / 4;
    cheese.position.y = 0.5;
    if (kind !== "zinger") g.add(cheese);
    if (kind === "zinger") {
      // creamy mayo
      const mayo = new T.Mesh(new T.CylinderGeometry(0.98, 1.0, 0.06, 48), mat("#fff4dc", 0.4));
      mayo.position.y = 0.55;
      g.add(mayo);
    } else if (kind === "crunch") {
      // coleslaw
      const slawGeo = new T.CylinderGeometry(1.02, 1.04, 0.1, 64, 1);
      const sp = slawGeo.attributes.position;
      for (let i = 0; i < sp.count; i++) sp.setY(i, sp.getY(i) + (rand() - 0.5) * 0.05);
      slawGeo.computeVertexNormals();
      const slaw = new T.Mesh(slawGeo, mat("#eef0d2", 0.7));
      slaw.position.y = 0.57;
      g.add(slaw);
    } else {
      // tomato
      const tomato = new T.Mesh(new T.CylinderGeometry(0.92, 0.92, 0.08, 48), mat("#d8392a", 0.4));
      tomato.position.y = 0.56;
      g.add(tomato);
    }
    // wavy lettuce
    const lettGeo = new T.CylinderGeometry(1.12, 1.12, 0.07, 96, 1);
    const l = lettGeo.attributes.position;
    for (let i = 0; i < l.count; i++) {
      const x = l.getX(i), z = l.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z);
      if (r > 0.6) {
        const k = 1 + Math.sin(a * 14) * 0.05;
        l.setX(i, x * k); l.setZ(i, z * k); l.setY(i, l.getY(i) + Math.sin(a * 9) * 0.04);
      }
    }
    lettGeo.computeVertexNormals();
    const lettuce = new T.Mesh(lettGeo, mat("#6db53c", 0.6));
    lettuce.position.y = 0.64;
    g.add(lettuce);
    // top bun dome
    const dome = [];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * (Math.PI / 2);
      dome.push([Math.cos(a) * 1.04, Math.sin(a) * 0.78]);
    }
    dome.unshift([0.98, -0.04]);
    dome.push([0, 0.78]);
    const top = lathe(dome, mat("#e39a43", 0.5));
    top.position.y = 0.7;
    g.add(top);
    // sesame seeds
    const seedGeo = new T.SphereGeometry(1, 8, 6);
    const seedMat = mat("#fff1cf", 0.5);
    for (let i = 0; i < 34; i++) {
      const a = rand() * Math.PI * 2, el = 0.35 + rand() * 1.05;
      const s = new T.Mesh(seedGeo, seedMat);
      s.scale.set(0.04, 0.022, 0.065);
      s.position.set(Math.cos(a) * Math.cos(el) * 1.04, 0.7 + Math.sin(el) * 0.78, Math.sin(a) * Math.cos(el) * 1.04);
      s.lookAt(s.position.clone().multiplyScalar(2));
      s.rotateZ(rand() * Math.PI);
      g.add(s);
    }
    return g;
  }

  // plain = classic salted potato chips in a black carton (no peri peri)
  function fries(plain = false) {
    const g = new T.Group();
    // carton: gold for peri peri fries, black for potato chips
    const box = new T.Mesh(new T.CylinderGeometry(0.78, 0.52, 1.15, 4, 1, true), plain ? mat("#1a0f0a", 0.5, 0.1, { side: T.DoubleSide }) : mat("#d4a017", 0.35, 0.35, { side: T.DoubleSide }));
    box.rotation.y = Math.PI / 4;
    box.position.y = 0.58;
    g.add(box);
    const band = new T.Mesh(new T.CylinderGeometry(0.64, 0.6, 0.22, 4, 1, true), plain ? mat("#d4a017", 0.3, 0.7, { side: T.DoubleSide }) : mat("#1a0f0a", 0.6, 0, { side: T.DoubleSide }));
    band.rotation.y = Math.PI / 4;
    band.position.y = 0.42;
    band.scale.setScalar(1.02);
    g.add(band);
    const bottom = new T.Mesh(new T.BoxGeometry(0.73, 0.02, 0.73), mat("#b8870f"));
    bottom.position.y = 0.01;
    g.add(bottom);
    // fries sticking out
    const fryGeo = new T.BoxGeometry(0.1, 1, 0.1);
    const fryMats = [mat("#f5c84a", 0.55), mat("#eab23a", 0.55), mat("#f8d466", 0.55)];
    for (let i = 0; i < 26; i++) {
      const f = new T.Mesh(fryGeo, fryMats[i % 3]);
      const x = (rand() - 0.5) * 0.85, z = (rand() - 0.5) * 0.85;
      f.position.set(x, 1.0 + rand() * 0.35, z);
      f.rotation.set((rand() - 0.5) * 0.5 + z * 0.3, rand() * Math.PI, (rand() - 0.5) * 0.5 - x * 0.3);
      f.scale.y = 0.8 + rand() * 0.4;
      g.add(f);
    }
    // peri peri sprinkle (salt flakes on plain chips)
    const dotGeo = new T.SphereGeometry(0.025, 6, 4), dotMat = plain ? mat("#ffffff", 0.4) : mat("#c2361c", 0.6);
    for (let i = 0; i < (plain ? 14 : 24); i++) {
      const d = new T.Mesh(dotGeo, dotMat);
      d.position.set((rand() - 0.5) * 0.8, 1.35 + rand() * 0.3, (rand() - 0.5) * 0.8);
      g.add(d);
    }
    return g;
  }

  function cup({ body, drink, foam, garnish }) {
    const g = new T.Group();
    // saucer
    const saucer = lathe([[0, 0], [0.85, 0.02], [1.0, 0.09], [0.96, 0.11], [0.8, 0.06], [0, 0.05]], mat(body, 0.3));
    g.add(saucer);
    // cup with thin wall (outer + inner)
    const cupPts = [[0, 0.06], [0.38, 0.06], [0.44, 0.12], [0.6, 0.7], [0.64, 0.86], [0.6, 0.86], [0.56, 0.72], [0.4, 0.16], [0, 0.16]];
    const c = lathe(cupPts, mat(body, 0.25, 0, { side: T.DoubleSide }));
    g.add(c);
    // gold rim
    const rim = new T.Mesh(new T.TorusGeometry(0.62, 0.018, 8, 64), mat("#d4a017", 0.25, 0.9));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.86;
    g.add(rim);
    // handle
    const handle = new T.Mesh(new T.TorusGeometry(0.2, 0.05, 12, 24, Math.PI * 1.2), mat(body, 0.25));
    handle.rotation.z = -Math.PI / 2 - 0.3;
    handle.position.set(0.66, 0.5, 0);
    g.add(handle);
    // drink surface
    const surf = new T.Mesh(new T.CircleGeometry(0.575, 48), mat(drink, 0.25));
    surf.rotation.x = -Math.PI / 2;
    surf.position.y = 0.76;
    g.add(surf);
    if (foam) {
      // latte-art heart on the foam
      const ring = new T.Mesh(new T.RingGeometry(0.38, 0.575, 48), mat(foam[0], 0.5));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.765;
      g.add(ring);
      const heart = new T.Shape();
      heart.moveTo(0, -0.16);
      heart.bezierCurveTo(-0.3, 0.02, -0.16, 0.24, 0, 0.1);
      heart.bezierCurveTo(0.16, 0.24, 0.3, 0.02, 0, -0.16);
      const h = new T.Mesh(new T.ShapeGeometry(heart), mat(foam[1], 0.5));
      h.rotation.x = -Math.PI / 2; h.position.y = 0.77;
      g.add(h);
    }
    if (garnish) {
      // crushed pistachio on Kashmiri chai
      const bit = new T.BoxGeometry(0.06, 0.03, 0.05);
      const gm = mat(garnish, 0.6);
      for (let i = 0; i < 18; i++) {
        const b = new T.Mesh(bit, gm);
        const a = rand() * Math.PI * 2, r = rand() * 0.35;
        b.position.set(Math.cos(a) * r, 0.78, Math.sin(a) * r);
        b.rotation.set(rand(), rand() * 3, rand());
        g.add(b);
      }
    }
    // steam
    for (let i = 0; i < 3; i++) {
      const steamMat = new T.MeshBasicMaterial({ color: "#fff7ed", transparent: true, opacity: 0.18, depthWrite: false });
      const pts = [];
      for (let k = 0; k <= 12; k++) pts.push(new T.Vector3(Math.sin(k * 0.7 + i) * 0.08, 0.95 + k * 0.06, 0));
      const s = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 20, 0.025, 6), steamMat);
      s.position.x = (i - 1) * 0.18;
      s.userData.steam = i;
      g.add(s);
    }
    return g;
  }
  const chai = () => cup({ body: "#fff7ed", drink: "#e08f9e", garnish: "#7dab3c" });
  const cappuccino = () => cup({ body: "#1f130d", drink: "#7a4523", foam: ["#c89566", "#f3e2c8"] });

  function wings() {
    const g = new T.Group();
    const plate = lathe([[0, 0], [0.95, 0.02], [1.12, 0.12], [1.08, 0.14], [0.9, 0.07], [0, 0.06]], mat("#fff7ed", 0.3));
    g.add(plate);
    const wingMats = [mat("#b4501a", 0.38), mat("#a3441a", 0.38), mat("#c25e22", 0.38)];
    const pos = [[-0.35, 0.1, 0.3], [0.3, 0.1, 0.32], [0, 0.12, -0.3], [-0.42, 0.13, -0.18], [0.42, 0.12, -0.12], [0, 0.32, 0.05]];
    pos.forEach((p, i) => {
      const w = new T.Mesh(new T.CapsuleGeometry(0.14, 0.34, 6, 12), wingMats[i % 3]);
      w.position.set(p[0], p[1] + 0.12, p[2]);
      w.rotation.set(Math.PI / 2 + (rand() - 0.5) * 0.5, 0, rand() * Math.PI);
      w.scale.set(1, 1, 0.85);
      g.add(w);
    });
    // sesame + chilli on top
    const dot = new T.SphereGeometry(0.02, 6, 4);
    for (let i = 0; i < 20; i++) {
      const d = new T.Mesh(dot, i % 3 ? mat("#fff1cf") : mat("#3f8a2c"));
      d.position.set((rand() - 0.5) * 1.0, 0.42 + rand() * 0.12, (rand() - 0.5) * 0.9);
      g.add(d);
    }
    return g;
  }

  // cold drink in a takeaway cup: black cup, gold band, clear dome lid, straw
  function coldCup(liquid, topping) {
    const g = new T.Group();
    const cupMat = mat("#1a0f0a", 0.45, 0.1);
    const body = lathe([[0, 0], [0.42, 0], [0.58, 1.45], [0.6, 1.48], [0, 1.48]], cupMat);
    g.add(body);
    // gold band with a thin top line
    g.add(new T.Mesh(new T.CylinderGeometry(0.525, 0.468, 0.5, 48, 1, true), mat("#d4a017", 0.3, 0.8)));
    g.children[g.children.length - 1].position.y = 0.72;
    // drink colour showing at the top edge
    const top = new T.Mesh(new T.CylinderGeometry(0.595, 0.59, 0.1, 48), mat(liquid, 0.3));
    top.position.y = 1.44;
    g.add(top);
    // clear dome lid
    const domePts = [];
    for (let i = 0; i <= 12; i++) { const a = (i / 12) * Math.PI / 2; domePts.push([Math.cos(a) * 0.62, Math.sin(a) * 0.34]); }
    const lid = lathe(domePts, new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.05, metalness: 0, transparent: true, opacity: 0.28, side: T.DoubleSide }));
    lid.position.y = 1.5;
    g.add(lid);
    const rim = new T.Mesh(new T.TorusGeometry(0.61, 0.03, 8, 48), mat("#f3e6d4", 0.3));
    rim.rotation.x = Math.PI / 2; rim.position.y = 1.5;
    g.add(rim);
    // topping inside the lid (mint leaves or cream)
    if (topping === "mint") {
      const leaf = new T.SphereGeometry(1, 10, 6);
      for (let i = 0; i < 5; i++) {
        const m = new T.Mesh(leaf, mat(i % 2 ? "#4f9a2f" : "#6db53c", 0.5));
        m.scale.set(0.14, 0.04, 0.08);
        const a = (i / 5) * Math.PI * 2;
        m.position.set(Math.cos(a) * 0.22, 1.56, Math.sin(a) * 0.22);
        m.rotation.y = -a;
        g.add(m);
      }
      const lemon = new T.Mesh(new T.CylinderGeometry(0.18, 0.18, 0.04, 24), mat("#f2d544", 0.4));
      lemon.position.set(0.05, 1.6, 0.05); lemon.rotation.z = 0.4;
      g.add(lemon);
    } else {
      const cream = lathe([[0, 0], [0.5, 0], [0.42, 0.12], [0.2, 0.22], [0, 0.26]], mat("#fff3e0", 0.6));
      cream.position.y = 1.5;
      g.add(cream);
      const drizzle = new T.Mesh(new T.TorusGeometry(0.3, 0.025, 6, 32), mat("#6b3a1e", 0.4));
      drizzle.rotation.x = Math.PI / 2; drizzle.position.y = 1.66;
      g.add(drizzle);
    }
    // straw
    const straw = new T.Mesh(new T.CylinderGeometry(0.045, 0.045, 1.1, 12), mat("#d4a017", 0.3, 0.6));
    straw.position.set(0.12, 2.0, 0.05);
    straw.rotation.z = -0.22;
    g.add(straw);
    g.scale.setScalar(0.92);
    return g;
  }
  const drink = () => coldCup("#7cc46a", "mint");
  const coldcoffee = () => coldCup("#8a5a36", "cream");

  // a slice of layered cake on a small plate
  function cakeSlice({ sponge, cream, top, topper }) {
    const g = new T.Group();
    const plate = lathe([[0, 0], [0.9, 0.02], [1.05, 0.1], [1.0, 0.12], [0.85, 0.06], [0, 0.05]], mat("#fff7ed", 0.3));
    g.add(plate);
    const R = 1.05, ANG = Math.PI / 3.2;
    const wedge = (h, color, rough = 0.8) => {
      const sh = new T.Shape();
      sh.moveTo(0, 0); sh.lineTo(R, 0); sh.absarc(0, 0, R, 0, ANG, false); sh.lineTo(0, 0);
      const geo = new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false, curveSegments: 24 });
      geo.rotateX(-Math.PI / 2);   // lie flat, extrude upwards
      return new T.Mesh(geo, mat(color, rough));
    };
    const layers = [[0.22, sponge], [0.06, cream], [0.22, sponge], [0.06, cream], [0.2, sponge], [0.07, top]];
    const slice = new T.Group();
    let y = 0.06;
    layers.forEach(([h, c], i) => { const m = wedge(h, c, i === layers.length - 1 ? 0.6 : 0.85); m.position.y = y; slice.add(m); y += h; });
    // swirl of cream on top
    const swirl = lathe([[0, 0], [0.13, 0], [0.11, 0.07], [0.06, 0.14], [0, 0.2]], mat(cream, 0.6));
    const tipX = Math.cos(ANG / 2) * R * 0.72, tipZ = -Math.sin(ANG / 2) * R * 0.72;
    swirl.position.set(tipX, y, tipZ);
    slice.add(swirl);
    if (topper === "strawberry") {
      const berry = new T.Mesh(new T.SphereGeometry(0.11, 16, 12), mat("#d62b3a", 0.35));
      berry.scale.set(1, 1.25, 1);
      berry.position.set(tipX, y + 0.28, tipZ);
      slice.add(berry);
      const leaf = new T.Mesh(new T.ConeGeometry(0.06, 0.07, 6), mat("#4f9a2f", 0.6));
      leaf.position.set(tipX, y + 0.42, tipZ);
      slice.add(leaf);
    } else {
      // cocoa dust + coffee beans
      for (let i = 0; i < 3; i++) {
        const bean = new T.Mesh(new T.SphereGeometry(0.05, 10, 8), mat("#3a2013", 0.4));
        bean.scale.set(1, 0.6, 1.4);
        const a = ANG * (0.25 + i * 0.25), r = R * (0.4 + (i % 2) * 0.25);
        bean.position.set(Math.cos(a) * r, y + 0.03, -Math.sin(a) * r);
        bean.rotation.y = a;
        slice.add(bean);
      }
    }
    // centre the slice on the plate (move its middle to the plate centre), then turn it to show the layers
    const cx = Math.cos(ANG / 2) * R * 0.55, cz = -Math.sin(ANG / 2) * R * 0.55;
    slice.position.set(-cx, 0, -cz);
    const pivot = new T.Group();
    pivot.add(slice);
    pivot.rotation.y = -Math.PI * 0.35;
    g.add(pivot);
    return g;
  }
  const redvelvet = () => cakeSlice({ sponge: "#9b1c2c", cream: "#fff4e6", top: "#fff4e6", topper: "strawberry" });
  const tiramisu = () => cakeSlice({ sponge: "#d9b27c", cream: "#f6ead6", top: "#5a3520", topper: "beans" });

  // chicken tikka pizza on a wooden board
  function pizza() {
    const g = new T.Group();
    const board = new T.Mesh(new T.CylinderGeometry(1.3, 1.3, 0.1, 48), mat("#7a4a26", 0.8));
    board.position.y = 0.05;
    g.add(board);
    const handle = new T.Mesh(new T.BoxGeometry(0.5, 0.1, 0.3), mat("#7a4a26", 0.8));
    handle.position.set(1.45, 0.05, 0);
    g.add(handle);
    const base = new T.Mesh(new T.CylinderGeometry(1.12, 1.14, 0.08, 48), mat("#e3a957", 0.7));
    base.position.y = 0.14;
    g.add(base);
    const crust = new T.Mesh(new T.TorusGeometry(1.08, 0.09, 12, 64), mat("#d58e3c", 0.6));
    crust.rotation.x = Math.PI / 2; crust.position.y = 0.2;
    g.add(crust);
    const cheese = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.04, 48), mat("#f7c95a", 0.45));
    cheese.position.y = 0.2;
    g.add(cheese);
    // cheese bubbles
    const bub = new T.SphereGeometry(1, 10, 6);
    for (let i = 0; i < 22; i++) {
      const b = new T.Mesh(bub, mat(i % 3 ? "#f9d675" : "#e8ad45", 0.45));
      const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * 0.9;
      b.scale.set(0.09, 0.03, 0.09);
      b.position.set(Math.cos(a) * r, 0.225, Math.sin(a) * r);
      g.add(b);
    }
    // tikka chunks, onion rings, green chillies
    const chunk = new T.BoxGeometry(0.14, 0.08, 0.12);
    for (let i = 0; i < 14; i++) {
      const c = new T.Mesh(chunk, mat("#a8481d", 0.6));
      const a = rand() * Math.PI * 2, r = 0.15 + rand() * 0.75;
      c.position.set(Math.cos(a) * r, 0.25, Math.sin(a) * r);
      c.rotation.y = rand() * 3;
      g.add(c);
    }
    for (let i = 0; i < 6; i++) {
      const o = new T.Mesh(new T.TorusGeometry(0.1, 0.015, 6, 20), mat("#e7c9e4", 0.5));
      const a = rand() * Math.PI * 2, r = 0.2 + rand() * 0.65;
      o.rotation.x = Math.PI / 2; o.position.set(Math.cos(a) * r, 0.235, Math.sin(a) * r);
      g.add(o);
    }
    for (let i = 0; i < 8; i++) {
      const c = new T.Mesh(new T.CylinderGeometry(0.03, 0.03, 0.03, 10), mat("#3f8a2c", 0.5));
      const a = rand() * Math.PI * 2, r = 0.2 + rand() * 0.7;
      c.position.set(Math.cos(a) * r, 0.235, Math.sin(a) * r);
      g.add(c);
    }
    // slice cuts
    for (let i = 0; i < 4; i++) {
      const cut = new T.Mesh(new T.BoxGeometry(2.0, 0.01, 0.015), mat("#b5762c", 0.7));
      cut.position.y = 0.232; cut.rotation.y = i * Math.PI / 4;
      g.add(cut);
    }
    g.rotation.x = 0.42; // tilt towards the viewer so the toppings show
    g.scale.setScalar(0.74);
    return g;
  }
  const zinger = () => burger("zinger");
  const crunch = () => burger("crunch");
  const chips = () => fries(true);

  const BUILDERS = { burger, zinger, crunch, pizza, fries, chips, chai, cappuccino, wings, drink, coldcoffee, redvelvet, tiramisu };

  /* ---------- soft round shadow (no expensive shadow maps) ---------- */
  function shadowTexture() {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const x = c.getContext("2d");
    const grd = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(0,0,0,0.55)");
    grd.addColorStop(1, "rgba(0,0,0,0)");
    x.fillStyle = grd;
    x.fillRect(0, 0, 128, 128);
    return new T.CanvasTexture(c);
  }
  const shadowTex = shadowTexture();

  /* ---------- one scene per deal card, drawn by a shared renderer ---------- */
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const scenes = [];
  const DPR = Math.min(devicePixelRatio || 1, 1.75);

  // ONE WebGL renderer for all cards (phones only allow a few 3D views per page)
  let shared;
  function sharedRenderer() {
    if (shared !== undefined) return shared;
    try {
      shared = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      shared.setPixelRatio(DPR);
      shared.outputColorSpace = T.SRGBColorSpace;
      shared.toneMapping = T.ACESFilmicToneMapping;
      shared.toneMappingExposure = 1.1;
    } catch (e) { shared = null; }
    return shared;
  }

  function createScene(box) {
    const names = (box.dataset.models || "").split(",").filter(n => BUILDERS[n]);
    if (!names.length) return;
    const renderer = sharedRenderer();
    if (!renderer) return; // no WebGL: keep the photos
    // each card shows a plain 2D canvas; the one shared 3D renderer draws into it
    const el = document.createElement("canvas");
    const ctx = el.getContext("2d");
    el.setAttribute("aria-label", "3D model of the deal");
    el.setAttribute("role", "img");
    box.prepend(el);
    box.classList.add("has-3d");

    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 2.6, 7.2);
    camera.lookAt(0, 0.55, 0);

    scene.add(new T.HemisphereLight("#fff3dd", "#3a2416", 1.4));
    const key = new T.DirectionalLight("#ffe2b0", 2.6);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new T.DirectionalLight("#d4a017", 2.2);
    rim.position.set(-4, 2.5, -3);
    scene.add(rim);

    // place the models side by side
    const stage = new T.Group();
    scene.add(stage);
    const gap = 2.4;
    const items = names.map((n, i) => {
      const m = BUILDERS[n]();
      const holder = new T.Group();
      holder.add(m);
      if (n === "wings") holder.scale.setScalar(1.15);
      holder.position.x = (i - (names.length - 1) / 2) * gap;
      if (names.length === 3 && i === 1) holder.position.z = 0.5;          // middle one a little forward
      if (names.length === 4) holder.position.z = (i === 1 || i === 2) ? 0.6 : -0.2; // gentle arc
      holder.rotation.y = (i - (names.length - 1) / 2) * -0.35;
      const sh = new T.Mesh(new T.PlaneGeometry(2.4, 2.4), new T.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
      sh.rotation.x = -Math.PI / 2;
      sh.position.set(holder.position.x, -0.01, holder.position.z);
      stage.add(sh);
      stage.add(holder);
      return { holder, model: m, shadow: sh, phase: i * 1.3 };
    });
    // zoom out a little when there are 3 models
    const zoom = [1, 0.8, 1.0, 1.38, 1.72][names.length] || 1.9;
    camera.position.multiplyScalar(zoom);
    camera.lookAt(0, 0.8, 0);

    // drag to spin
    let drag = null, spin = 0, spinVel = 0;
    el.addEventListener("pointerdown", e => { drag = { x: e.clientX, spin }; el.setPointerCapture(e.pointerId); });
    el.addEventListener("pointermove", e => {
      if (!drag) return;
      const next = drag.spin + (e.clientX - drag.x) * 0.012;
      spinVel = next - spin;
      spin = next;
    });
    const end = () => { drag = null; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);

    let W = 0, H = 0;
    function resize() {
      const w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      W = w; H = h;
      el.width = Math.round(w * DPR); el.height = Math.round(h * DPR);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    new ResizeObserver(resize).observe(box);

    const s = { visible: true, render(t) {
      if (!drag) { spin += spinVel; spinVel *= 0.94; }
      // the whole set swings left and right
      stage.rotation.y = (reduceMotion ? 0 : Math.sin(t * 0.7) * 0.45) + spin;
      items.forEach(it => {
        const bob = reduceMotion ? 0 : Math.sin(t * 1.6 + it.phase);
        it.model.position.y = 0.1 + bob * 0.08;                          // float up and down
        it.model.rotation.z = reduceMotion ? 0 : Math.sin(t * 1.1 + it.phase) * 0.07; // gentle swing
        it.model.rotation.y = reduceMotion ? 0 : t * 0.25 + it.phase;    // slow turn
        it.shadow.scale.setScalar(1 - bob * 0.06);
        it.shadow.material.opacity = 0.9 - bob * 0.15;
        it.model.children.forEach(c => {                                 // rising steam
          if (c.userData.steam !== undefined) c.material.opacity = 0.1 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2 + c.userData.steam));
        });
      });
      if (!W) return;
      renderer.setSize(W, H, false);
      renderer.render(scene, camera);
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.drawImage(renderer.domElement, 0, 0, el.width, el.height);
    } };
    scenes.push(s);
    new IntersectionObserver(([e]) => { s.visible = e.isIntersecting && !box.closest("[hidden]"); }, { rootMargin: "100px" }).observe(box);
  }

  document.querySelectorAll(".deal-3d").forEach(createScene);
  if (!scenes.length) return;

  const clock = new T.Clock();
  (function loop() {
    const t = clock.getElapsedTime();
    scenes.forEach(s => { if (s.visible) s.render(t); });
    requestAnimationFrame(loop);
  })();
})();
