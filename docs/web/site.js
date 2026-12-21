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
  '<footer><div class="wrap">' +
  '<div><b>SDG Airlines · Air Cargo Division</b>Hub Barcelona El Prat (BCN). Prefix 083.<br>A training airline of the Port Virtual Lab.</div>' +
  '<div><b>Tools</b><a href="../quote.html">Rate quotation</a><br><a href="../arrival.html">Arrival charges</a><br><a href="../glossary.html">Glossary and air cargo facts</a></div>' +
  '<div><b>Escola Europea</b><a href="https://www.escolaeuropea.eu">escolaeuropea.eu</a><br><a href="https://www.linkedin.com/school/escola-europea-intermodal-transport/">LinkedIn</a> · <a href="https://www.instagram.com/escolaeuropeaeu/">Instagram</a><br>info@escolaeuropea.eu</div>' +
  '<div class="legal">SDG Airlines exists only in the virtual world of the Port Virtual Lab, a training simulation run by Escola Europea – Intermodal Transport. It offers no real services and any resemblance to reality is coincidental. ' +
  'Port Virtual Lab®, SDG Lines®, SDG Airlines®, MEDtrade® and Playforwarding® are owned by Escola Europea de Short Sea Shipping AEIE. ' +
  'Photos from <a href="https://www.pexels.com/license/">Pexels</a>, free to use under the Pexels licence.</div>' +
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
