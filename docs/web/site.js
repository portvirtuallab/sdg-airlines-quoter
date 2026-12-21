/* SDG Airlines — corporate site: header, footer, videos, stations, fleet,
   live counters, scroll reveal and the WebGL route globe. */
{
document.documentElement.classList.add("js");
const page = document.body.dataset.page;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const BOOK = "../index.html";          // every "Book" goes to the rate desk

/* Network data, fetched once for every widget that needs it. */
let dataP;
const data = () => dataP || (dataP = fetch("../data/tariffs.json").then(r => { if (!r.ok) throw r.status; return r.json(); }));

/* The SDG gull, drawn after the livery's logo. */
const GULL = '<svg viewBox="0 0 64 40" aria-hidden="true"><path fill="currentColor" d="M1 23C12 12 25 9 32 18 39 6 51 1 63 3 51 7 41 13 34.5 25L30 38 28 25C21 18.5 11 18 1 23Z"/><path fill="currentColor" opacity=".55" d="M20 14.5C24 13 28.5 14 32 18 29 16.5 24.5 15.5 20 14.5Z"/></svg>';
const LOGO = '<a class="mark" href="index.html" aria-label="SDG Airlines home">' + GULL + "<span><b>SDG Airlines</b><em>we fly!</em></span></a>";

/* ── header ── */
const NAV = [
  ["index.html", "Home", "home"],
  ["company.html", "SDG Airlines", "company"],
  ["cargo.html", "Product offer", "cargo"],
  ["network.html", "Network & fleet", "network"],
  ["resources.html", "Resources", "resources"],
  ["booking.html", "Cargo desk", "booking"]
];
document.body.insertAdjacentHTML("afterbegin",
  '<header class="bar"><div class="wrap">' + LOGO + '<span class="sim">Simulation</span>' +
  '<button class="burger" aria-label="Menu" aria-expanded="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>' +
  '<nav class="nav" aria-label="Main">' +
  NAV.map(([h, t, k]) => '<a href="' + h + '"' + (k === page ? ' aria-current="page"' : "") + ">" + t + "</a>").join("") +
  '<a class="cta" href="' + BOOK + '">Book now</a></nav></div></header>');
const bar = document.querySelector(".bar"), burger = bar.querySelector(".burger");
burger.addEventListener("click", () => {
  const open = bar.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});

/* ── footer: SDG row, then the Escola Europea footer as supplied by the school ── */
document.body.insertAdjacentHTML("beforeend",
  '<footer class="ee"><div class="wrap">' +
  '<div class="ee-sdg">' + LOGO +
    '<nav aria-label="Footer">' + NAV.map(([h, t]) => '<a href="' + h + '">' + t + "</a>").join("") +
    '<a href="' + BOOK + '">Rate desk &amp; booking</a><a href="../arrival.html">Arrival charges</a></nav>' +
  '</div>' +
  '<div class="ee-top">' +
    '<img class="ee-logo" src="https://escolaeuropea.eu/wp-content/uploads/2023/12/logo-blanco-fondo-transparente.png" alt="Escola Europea – Transporte Intermodal">' +
    '<div class="ee-addr">Moll de Barcelona s/n · Jardins de l\'Areté, 1<br>08039 Barcelona (España)<br>(+34) 93 298 6070 · <a href="mailto:info@escolaeuropea.eu">info@escolaeuropea.eu</a></div>' +
    '<div class="ee-social">' +
      '<a href="https://www.linkedin.com/school/escola-europea-intermodal-transport/">LinkedIn</a> · ' +
      '<a href="https://www.instagram.com/escolaeuropeaeu/">Instagram</a> · ' +
      '<a href="https://www.facebook.com/ESCOLAEUROPEA/">Facebook</a> · ' +
      '<a href="https://www.youtube.com/@EscolaEuropea">YouTube</a> · ' +
      '<a href="https://www.pvl.one/">pvl.one</a>' +
    '</div>' +
  '</div>' +
  '<div class="ee-badges">' +
    '<div><img src="https://escolaeuropea.eu/wp-content/uploads/2026/05/Brand_Spain_9001_EN_2821-26-EEIT.jpg" alt="Certificación ISO 9001:2015" class="ee-iso"><p>Certificado según la norma UNE-EN ISO 9001:2015 para actividades de formación en transporte y logística.</p></div>' +
    '<div><img src="https://escolaeuropea.eu/wp-content/uploads/2025/03/PFS-Leader-Badge-Full-Negative_sm-1.png" alt="Líder del Pacto por las Habilidades"><p>Miembro del #PactForSkills, la iniciativa de la Comisión Europea para las competencias de los trabajadores en Europa.</p></div>' +
    '<div><a href="https://www.accio.gencat.cat/ca/accio/processos-acreditacio/agents-suport-internacionalitzacio/"><img src="https://escolaeuropea.eu/wp-content/uploads/2025/04/Logo_AgentsofInternationalization_sm.png" alt="ACCIÓ Agent de Suport a la Internacionalització"></a><p>Acreditado por ACCIÓ como Agente de Apoyo a la Internacionalización.</p></div>' +
  '</div>' +
  '<div class="ee-sim">SDG Airlines exists only in the virtual world of the Port Virtual Lab, a training simulation run by Escola Europea – Intermodal Transport. It offers no real services. ' +
    'Port Virtual Lab®, SDG Lines®, SDG Airlines®, MEDtrade® and Playforwarding® are owned by Escola Europea de Short Sea Shipping AEIE. ' +
    'Photos from <a href="https://www.pexels.com/license/">Pexels</a>. Map data &copy; OpenStreetMap contributors, tiles by OpenFreeMap.</div>' +
  '<div class="ee-bottom">' +
    '<div>&copy; 2026 Escola Europea – Transporte Intermodal. Todos los derechos reservados.</div>' +
    '<div><a href="https://escolaeuropea.eu/legal-notice/">Aviso legal</a> · <a href="https://escolaeuropea.eu/privacy-policy/">Política de privacidad</a></div>' +
  '</div>' +
  "</div></footer>");

/* Big logo, wherever a page asks for it. */
document.querySelectorAll("[data-logo]").forEach(el => { el.innerHTML = GULL + "<b>SDG Airlines</b><em>we fly!</em>"; });

/* ── videos: a poster that becomes the YouTube player on click ── */
document.querySelectorAll("[data-yt]").forEach(el => {
  const id = el.dataset.yt;
  el.innerHTML = '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg"><span>' + esc(el.dataset.title) + "</span>";
  el.addEventListener("click", () => {
    el.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' +
      esc(el.dataset.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }, {once: true});
});

/* ── fleet: registrations and models from data/network/rotations.csv ── */
const FLEET = [
  ["Olivia", "CA-SDKK", "Airbus A321P2F", "EASTMED", "Named after Olivia Rodés. The narrow-body workhorse of the eastern Mediterranean loop."],
  ["Fanny", "CA-SDDD", "Airbus A350F", "ASIA", "Fanny Mendelssohn Hensel (1805–1847) wrote more than 460 works, most of them for piano, and published very few of them in her lifetime."],
  ["Lili", "CA-SDHH", "Airbus A350F", "ASIA", "Lili Boulanger (1893–1918), from a Paris family of musicians, was the first woman to win the Prix de Rome for composition."],
  ["Alondra", "CA-SDJJ", "ATR 72-600F", "WEST AFRICA / WESTMED", "Alondra de la Parra, Mexican conductor, the first Mexican woman to conduct an orchestra in New York."],
  ["Nannerl", "CA-SDGG", "ATR 72-600F", "WEST AFRICA / WESTMED", "Maria Anna “Nannerl” Mozart, a keyboard prodigy who toured Europe's courts in the 1760s alongside her brother."],
  ["Francesca", "CA-SDAA", "Hyzon Class 8", "AZAHAR", "Francesca Caccini (1587–c.1641), composer at the Medici court and among the first women to write an opera."],
  ["Maria", "CA-SDLL", "Hyzon Class 8", "RED SEA", "Named after Maria Rodrigo, the first Spanish woman to have an opera staged. Our road feeder in the Levant."],
  ["Barbara", "CA-SDBB", "Natilus 60T", "Sandbox", "Barbara Strozzi (1619–1677), Venetian singer and composer of cantatas. Flies only in our innovation sandbox."],
  ["Marianne", "CA-SDCC", "ATR 72-600F", "Reserve", "Marianne von Martínez (1744–1812), Viennese composer who studied with Haydn and was a contemporary of Mozart."],
  ["Teresa", "CA-SDEE", "ATR 72-600F", "Reserve", "Teresa Carreño (1853–1917), Venezuelan pianist, composer and conductor who played at the White House as a child."],
  ["Amy", "CA-SDFF", "ATR 72-600F", "Reserve", "Amy Beach (1867–1944), the first American woman to compose and publish a symphony."],
  ["Florence", "CA-SDII", "Airbus A321P2F", "Reserve", "Florence Price (1887–1953), the first African-American woman to have a symphony played by a major orchestra."]
];
/* One picture per type. A missing file falls back to a drawn silhouette. */
const TYPE_IMG = {"ATR 72-600F": "img/atr-sdg.webp", "Airbus A321P2F": "img/fleet/a321.jpg", "Airbus A350F": "img/fleet/a350.jpg",
                  "Hyzon Class 8": "img/fleet/hyzon.jpg", "Natilus 60T": "img/fleet/natilus.jpg"};
const SIL_PLANE = '<svg class="sil" viewBox="0 0 200 60" aria-hidden="true"><path fill="currentColor" d="M8 34c0-6 9-8 22-8l120-2c16 0 29 2 42 6l2 3c-12 5-33 5-44 5H30c-13 0-22 0-22-4Zm142-10 18-20h10l-8 22ZM80 34l40 22h12l-28-22Z"/></svg>';
const SIL_TRUCK = '<svg class="sil" viewBox="0 0 200 60" aria-hidden="true"><path fill="currentColor" d="M4 10h120v34H4Zm124 10h34l20 14v10h-54Z"/><circle cx="30" cy="50" r="8" fill="currentColor"/><circle cx="100" cy="50" r="8" fill="currentColor"/><circle cx="168" cy="50" r="8" fill="currentColor"/></svg>';
const fleetCard = ([n, reg, m, s, b]) => {
  const off = /Reserve|Sandbox/.test(s);
  return '<article class="ac rv' + (off ? " off" : "") + '"><div class="pic">' + (/Hyzon/.test(m) ? SIL_TRUCK : SIL_PLANE) +
    '<img src="' + TYPE_IMG[m] + '" alt="' + esc(m) + ' in SDG Airlines livery" loading="lazy" onerror="this.remove()">' +
    '<img class="badge" src="img/fleet/' + reg.toLowerCase() + '.jpg" alt="" loading="lazy" onerror="this.remove()">' +
    '<span class="type">' + esc(m) + "</span></div>" +
    '<div class="body"><h3>' + esc(n) + '</h3><div class="reg">' + esc(reg) + "</div><p>" + esc(b) + "</p>" +
    '<span class="pill' + (off ? " off" : "") + '">' + esc(s) + "</span></div></article>";
};
const fl = document.getElementById("fleet");
if (fl) {
  const only = fl.dataset.only ? +fl.dataset.only : FLEET.length;
  fl.innerHTML = FLEET.slice(0, only).map(fleetCard).join("");
}

/* ── stations table, counters and ticker, all from the engine's data ── */
const st = document.getElementById("stations");
if (st || document.querySelector("[data-stat],#ticker")) data().then(d => {
  const act = d.airports.filter(a => a.active);
  const nice = c => c.charAt(0) + c.slice(1).toLowerCase();
  if (st) {
    const rows = d.airports.slice().sort((a, b) => a.city.localeCompare(b.city));
    st.innerHTML = "<thead><tr><th>Code</th><th>City</th><th>Country</th><th>Airport</th><th>Status</th></tr></thead><tbody>" +
      rows.map(a => '<tr><td class="c">' + esc(a.code) + "</td><td>" + esc(nice(a.city)) +
        "</td><td>" + esc(a.country) + "</td><td>" + esc(a.name) + "</td><td>" +
        (a.active ? '<span class="pill">Served</span>' : '<span class="pill off">Coming soon</span>') + "</td></tr>").join("") + "</tbody>";
  }
  let lanes = 0;
  Object.keys(d.routes || {}).forEach(o => { lanes += Object.keys(d.routes[o]).length; });
  const val = {stations: act.length, services: (d.network.services || []).length, aircraft: FLEET.length, lanes};
  document.querySelectorAll("[data-stat]").forEach(el => countUp(el, val[el.dataset.stat] || 0));
  const tk = document.getElementById("ticker");
  if (tk) {
    const one = act.map(a => "<span><b>" + esc(a.code) + "</b> " + esc(nice(a.city)) + "</span>").join("");
    tk.innerHTML = "<div>" + one + one + "</div>";
  }
}).catch(() => {
  if (st) st.innerHTML = '<tbody><tr><td>The station list could not be loaded. Open the <a href="../index.html">rate desk</a>.</td></tr></tbody>';
});

function countUp(el, to) {
  if (still || !("IntersectionObserver" in window)) { el.textContent = to; return; }
  const io = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    io.disconnect();
    const t0 = performance.now(), dur = 1200;
    const step = t => {
      const k = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
  io.observe(el);
}

/* ── reveal on scroll ── */
document.querySelectorAll("section .card, section .split > *, section h2, .ac, .step, .term-intro").forEach(el => el.classList.add("rv"));
if ("IntersectionObserver" in window && !still) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
    {rootMargin: "0px 0px -8% 0px"});
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
  window.SDGreveal = el => io.observe(el);
} else document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));

/* the header and cards are added by script, so land on #anchors once the page is built */
if (location.hash) addEventListener("load", () => {
  const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (t) setTimeout(() => t.scrollIntoView(), 60);
});

/* ── route globe (WebGL, MapLibre) ── */
const gl = document.getElementById("globe");
if (gl) {
  const ok = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } })();
  const fail = msg => { gl.innerHTML = '<div class="globe-fallback"><p>' + msg + ' <a href="../index.html" style="color:#7cc8f5">Open the flat route map</a>.</p></div>'; };
  if (!ok) fail("Your browser cannot show the 3D globe.");
  else {
    const V = "5.24.2";
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "https://unpkg.com/maplibre-gl@" + V + "/dist/maplibre-gl.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://unpkg.com/maplibre-gl@" + V + "/dist/maplibre-gl.js";
    js.onload = () => data().then(d => globe(gl, d)).catch(() => fail("The network data could not be loaded."));
    js.onerror = () => fail("The 3D globe could not be loaded.");
    document.head.appendChild(js);
  }
}

function globe(el, d) {
  const COL = {"ASIA": "#F5B323", "AZAHAR": "#FF7A59", "EASTMED": "#46B8F2", "RED SEA": "#F0568C", "WEST AFRICA": "#5FD68A", "WESTMED": "#B79BFF"};
  const ROAD = {"AZAHAR": 1, "RED SEA": 1};
  const at = {};
  d.airports.forEach(a => { at[a.code] = a; });
  const services = d.network.services || [];
  const hubs = {};
  services.forEach(s => { hubs[s.hub] = 1; });

  /* great-circle path between two stations */
  const R = Math.PI / 180;
  const arc = (a, b, n = 72) => {
    const v = p => [Math.cos(p.lat * R) * Math.cos(p.lon * R), Math.cos(p.lat * R) * Math.sin(p.lon * R), Math.sin(p.lat * R)];
    const A = v(a), B = v(b);
    const w = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])) || 1e-9;
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w);
      const x = s1 * A[0] + s2 * B[0], y = s1 * A[1] + s2 * B[1], z = s1 * A[2] + s2 * B[2];
      out.push([Math.atan2(y, x) / R, Math.atan2(z, Math.hypot(x, y)) / R]);
    }
    return out;
  };

  const seen = {}, arcs = [], via = {};
  (d.network.legs || []).forEach(l => {
    const a = at[l.origin], b = at[l.destination];
    if (!a || !b) return;
    (via[a.code] = via[a.code] || new Set()).add(l.service);
    (via[b.code] = via[b.code] || new Set()).add(l.service);
    const k = l.service + [l.origin, l.destination].sort().join("");
    if (seen[k]) return;
    seen[k] = 1;
    arcs.push({type: "Feature", properties: {service: l.service, color: COL[l.service] || "#fff", road: ROAD[l.service] ? 1 : 0},
      geometry: {type: "LineString", coordinates: arc(a, b)}});
  });
  const stations = d.airports.filter(a => a.active).map(a => ({type: "Feature",
    properties: {code: a.code, hub: hubs[a.code] ? 1 : 0}, geometry: {type: "Point", coordinates: [a.lon, a.lat]}}));

  const small = innerWidth < 700;
  const map = new maplibregl.Map({
    container: el, center: [42, 27], zoom: small ? 1.15 : 1.75, minZoom: 0.8, maxZoom: 6,
    attributionControl: {compact: true}, renderWorldCopies: false, cooperativeGestures: true,
    style: {
      version: 8, projection: {type: "globe"},
      glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
      sources: {omt: {type: "vector", url: "https://tiles.openfreemap.org/planet"}},
      sky: {"sky-color": "#050c1f", "horizon-color": "#2a64c4", "fog-color": "#0a1f4e", "atmosphere-blend": ["interpolate", ["linear"], ["zoom"], 0, 1, 5, 1, 7, 0]},
      layers: [
        {id: "land", type: "background", paint: {"background-color": "#18407f"}},
        {id: "water", type: "fill", source: "omt", "source-layer": "water", paint: {"fill-color": "#071739"}},
        {id: "borders", type: "line", source: "omt", "source-layer": "boundary",
          filter: ["all", ["==", ["get", "admin_level"], 2], ["!=", ["get", "maritime"], 1]],
          paint: {"line-color": "rgba(170,205,255,.28)", "line-width": 0.6}}
      ]
    }
  });
  map.addControl(new maplibregl.NavigationControl({showCompass: false}), "bottom-right");

  map.on("load", () => {
    map.addSource("arcs", {type: "geojson", data: {type: "FeatureCollection", features: arcs}});
    map.addSource("stations", {type: "geojson", data: {type: "FeatureCollection", features: stations}});
    map.addSource("planes", {type: "geojson", data: {type: "FeatureCollection", features: []}});
    map.addLayer({id: "arc-glow", type: "line", source: "arcs", filter: ["==", ["get", "road"], 0],
      paint: {"line-color": ["get", "color"], "line-width": 7, "line-opacity": 0.18, "line-blur": 5}});
    map.addLayer({id: "arc-air", type: "line", source: "arcs", filter: ["==", ["get", "road"], 0],
      layout: {"line-cap": "round"}, paint: {"line-color": ["get", "color"], "line-width": 2, "line-opacity": 0.95}});
    map.addLayer({id: "arc-road", type: "line", source: "arcs", filter: ["==", ["get", "road"], 1],
      paint: {"line-color": ["get", "color"], "line-width": 2.2, "line-dasharray": [1.2, 1.2]}});
    map.addLayer({id: "st-halo", type: "circle", source: "stations",
      paint: {"circle-radius": ["case", ["==", ["get", "hub"], 1], 11, 7], "circle-color": "#46B8F2", "circle-opacity": 0.18}});
    map.addLayer({id: "st", type: "circle", source: "stations",
      paint: {"circle-radius": ["case", ["==", ["get", "hub"], 1], 5, 3.2], "circle-color": ["case", ["==", ["get", "hub"], 1], "#46B8F2", "#fff"],
        "circle-stroke-color": "#0A1F4E", "circle-stroke-width": 1.2}});
    map.addLayer({id: "st-label", type: "symbol", source: "stations",
      layout: {"text-field": ["get", "code"], "text-font": ["Noto Sans Bold"], "text-size": 11, "text-offset": [0, 1.05], "text-anchor": "top"},
      paint: {"text-color": "#d6e7fb", "text-halo-color": "#071739", "text-halo-width": 1.4}});
    map.addLayer({id: "planes", type: "circle", source: "planes",
      paint: {"circle-radius": 4.2, "circle-color": "#fff", "circle-stroke-color": ["get", "color"], "circle-stroke-width": 2.4}});

    /* station popup */
    const pop = new maplibregl.Popup({closeButton: false, offset: 10});
    map.on("mouseenter", "st", () => { map.getCanvas().style.cursor = "pointer"; });
    map.on("mouseleave", "st", () => { map.getCanvas().style.cursor = ""; });
    map.on("click", "st", e => {
      const c = e.features[0].properties.code, a = at[c];
      pop.setLngLat([a.lon, a.lat]).setHTML("<b>" + esc(c) + "</b> " + esc(a.city.charAt(0) + a.city.slice(1).toLowerCase()) +
        "<small>" + esc(a.name) + " · " + esc(a.country) + "</small><small>" + (hubs[c] ? "Hub · " : "") +
        esc([...(via[c] || [])].join(", ")) + "</small>").addTo(map);
    });

    /* moving aircraft and a slow spin until someone takes the globe */
    let spin = !still, sel = null, t0 = performance.now(), last = 0;
    ["mousedown", "touchstart", "wheel"].forEach(ev => el.addEventListener(ev, () => { spin = false; }, {passive: true}));
    const tick = t => {
      if (t - last > 33) {
        last = t;
        const k = ((t - t0) / 1000);
        const pts = arcs.filter(f => !sel || f.properties.service === sel).map((f, i) => {
          const cs = f.geometry.coordinates, u = (k / 9 + i * 0.137) % 1, j = Math.floor(u * (cs.length - 1));
          return {type: "Feature", properties: {color: f.properties.color}, geometry: {type: "Point", coordinates: cs[j]}};
        });
        map.getSource("planes").setData({type: "FeatureCollection", features: pts});
        if (spin) { const c = map.getCenter(); map.setCenter([c.lng + 0.06, c.lat]); }
      }
      requestAnimationFrame(tick);
    };
    if (!still) requestAnimationFrame(tick);

    /* service legend: click to isolate one rotation */
    const lg = document.getElementById("svc");
    if (lg) {
      lg.innerHTML = services.map(s => '<button type="button" aria-pressed="false" style="--c:' + (COL[s.service] || "#fff") + '" data-s="' + esc(s.service) +
        '"><i></i>' + esc(s.service.charAt(0) + s.service.slice(1).toLowerCase()) + (ROAD[s.service] ? " · road" : "") + "</button>").join("");
      lg.addEventListener("click", e => {
        const b = e.target.closest("button");
        if (!b) return;
        sel = sel === b.dataset.s ? null : b.dataset.s;
        lg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.dataset.s === sel));
        const op = v => sel ? ["case", ["==", ["get", "service"], sel], v, 0.08] : v;
        map.setPaintProperty("arc-air", "line-opacity", op(0.95));
        map.setPaintProperty("arc-road", "line-opacity", op(1));
        map.setPaintProperty("arc-glow", "line-opacity", op(0.18));
        if (sel) {
          spin = false;
          const cs = arcs.filter(f => f.properties.service === sel).flatMap(f => f.geometry.coordinates);
          const lo = cs.map(c => c[0]), la = cs.map(c => c[1]);
          map.fitBounds([[Math.min(...lo), Math.min(...la)], [Math.max(...lo), Math.max(...la)]], {padding: 60, maxZoom: 4, duration: 1400});
        }
      });
    }
  });
}
}
