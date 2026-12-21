/* SDG Airlines — corporate site: shared bar, footer, videos, stations and fleet. */
{
const page = document.body.dataset.page;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

const NAV = [
  ["index.html", "Home", "home"],
  ["company.html", "SDG Airlines", "company"],
  ["cargo.html", "Product offer", "cargo"],
  ["network.html", "Network & fleet", "network"],
  ["resources.html", "Resources", "resources"],
  ["booking.html", "Booking & quotes", "booking"]
];
document.body.insertAdjacentHTML("afterbegin",
  '<header class="bar"><div class="wrap">' +
  '<a class="mark" href="index.html"><i>083</i>SDG Airlines</a><span class="sim">Simulation</span>' +
  '<nav class="nav" aria-label="Main">' +
  NAV.map(([h, t, k]) => '<a href="' + h + '"' + (k === page ? ' aria-current="page"' : "") + ">" + t + "</a>").join("") +
  '<a class="cta" href="../quote.html">Rate quotation</a></nav></div></header>');

document.body.insertAdjacentHTML("beforeend",
  /* Escola Europea footer, as supplied by the school. */
  '<footer class="ee"><div class="wrap">' +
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
    'Photos from <a href="https://www.pexels.com/license/">Pexels</a>.</div>' +
  '<div class="ee-bottom">' +
    '<div>&copy; 2026 Escola Europea – Transporte Intermodal. Todos los derechos reservados.</div>' +
    '<div><a href="https://escolaeuropea.eu/legal-notice/">Aviso legal</a> · <a href="https://escolaeuropea.eu/privacy-policy/">Política de privacidad</a></div>' +
  '</div>' +
  "</div></footer>");

/* Videos: a poster that becomes the YouTube player on click. */
document.querySelectorAll("[data-yt]").forEach(el => {
  const id = el.dataset.yt;
  el.innerHTML = '<img loading="lazy" alt="" src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg"><span>' + esc(el.dataset.title) + "</span>";
  el.addEventListener("click", () => {
    el.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' +
      esc(el.dataset.title) + '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }, {once: true});
});

/* Stations: straight from the quotation engine's data, so they never drift. */
const st = document.getElementById("stations");
if (st) fetch("../data/tariffs.json").then(r => r.json()).then(d => {
  const hub = d.network && d.network.hubs ? d.network.hubs : {};
  const rows = d.airports.slice().sort((a, b) => a.city.localeCompare(b.city));
  const n = document.getElementById("n-stations");
  if (n) n.textContent = rows.filter(a => a.active).length;
  st.innerHTML = "<thead><tr><th>Code</th><th>City</th><th>Country</th><th>Airport</th><th>Status</th></tr></thead><tbody>" +
    rows.map(a => '<tr><td class="c">' + esc(a.code) + "</td><td>" + esc(a.city.charAt(0) + a.city.slice(1).toLowerCase()) +
      "</td><td>" + esc(a.country) + "</td><td>" + esc(a.name) + "</td><td>" +
      (a.active ? '<span class="pill">Served</span>' : '<span class="pill off">Coming soon</span>') + "</td></tr>").join("") + "</tbody>";
}).catch(() => { st.innerHTML = "<tbody><tr><td>The station list could not be loaded. Open the <a href=\"../index.html\">network map</a>.</td></tr></tbody>"; });

/* Fleet: registrations and models from data/network/rotations.csv. */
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
const fl = document.getElementById("fleet");
if (fl) fl.innerHTML = FLEET.map(([n, t, m, s, b]) =>
  '<div class="card"><span class="pill' + (/Reserve|Sandbox/.test(s) ? " off" : "") + '">' + esc(s) + "</span>" +
  '<h3 style="margin-top:12px">' + esc(n) + '</h3><p class="c" style="font-family:IBM Plex Mono,monospace;color:var(--blue-deep);margin-bottom:8px">' +
  esc(t) + " · " + esc(m) + "</p><p>" + esc(b) + "</p></div>").join("");
}
