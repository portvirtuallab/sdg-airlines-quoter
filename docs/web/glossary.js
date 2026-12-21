/* SDG Airlines — cargo desk glossary.
   Industry terms written for the course, merged with the rate desk's own
   glossary (../glossary.html), which is read live so the two never drift.
   Search, topic filter, A–Z jump, print to PDF and CSV download. */
{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* [term, abbreviation, topic, definition] */
const TERMS = [
  ["Air waybill", "AWB", "Documents", "The transport document for air cargo. It is the carrier's receipt for the goods and evidence of the contract of carriage. Unlike a bill of lading it is not a document of title and cannot be negotiated."],
  ["Master air waybill", "MAWB", "Documents", "The air waybill the airline issues to the forwarder for a whole consolidation. Its number starts with the airline's three-digit prefix (083 for SDG Airlines) and ends with a check digit."],
  ["House air waybill", "HAWB", "Documents", "The forwarder's own waybill for each shipper's consignment inside a consolidation. Several HAWBs travel under one MAWB."],
  ["Electronic air waybill", "e-AWB", "Documents", "The air waybill exchanged as data instead of paper, under the IATA multilateral e-AWB agreement. Faster, cheaper and with fewer typing errors."],
  ["Airline prefix", "", "Documents", "The three-digit code that identifies the carrier on every air waybill number. SDG Airlines uses 083."],
  ["Cargo manifest", "", "Documents", "The list of every air waybill loaded on a flight, with pieces, weight and nature of goods. Customs at each end receive it."],
  ["Commercial invoice", "", "Trade & customs", "The seller's bill to the buyer. Customs use it to check the value, origin and description of the goods."],
  ["Packing list", "", "Documents", "Details each package in the shipment: contents, marks, weights and dimensions. It helps the warehouse and customs check the goods."],
  ["Certificate of origin", "", "Trade & customs", "Declares the country where the goods were made. It decides which duty rate or trade agreement applies."],
  ["Proof of delivery", "POD", "Documents", "The consignee's signed confirmation that the cargo arrived, with date and time."],
  ["Shipper", "", "Parties", "The person or company that sends the goods and signs, or has the forwarder sign, the air waybill."],
  ["Consignee", "", "Parties", "The person or company named on the air waybill to receive the goods at destination."],
  ["Notify party", "", "Parties", "The person to be told when the cargo arrives, often the consignee's customs broker."],
  ["Freight forwarder", "", "Parties", "Organises transport on behalf of shippers: books space, consolidates cargo, prepares documents and arranges customs. Buys capacity from airlines and sells it on."],
  ["Customs broker", "", "Parties", "A licensed agent who clears goods through customs for the importer or exporter."],
  ["Ground handling agent", "GHA", "Parties", "The company that loads and unloads aircraft, runs the cargo warehouse and handles the paperwork at an airport for the airline."],
  ["Consolidation", "", "Operations", "Grouping several shippers' consignments into one shipment under a single MAWB. The forwarder pays the lower rate of the heavier weight and shares the saving."],
  ["Direct shipment", "", "Operations", "A consignment sent on its own MAWB, straight from the shipper to the consignee, without consolidation."],
  ["Hub and spoke", "", "Operations", "A network where flights connect through a central airport. Cargo from many origins is sorted at the hub onto flights to many destinations. SDG's main hub is Barcelona."],
  ["Transshipment", "", "Operations", "Moving cargo from one flight or vehicle to another on the way to its destination."],
  ["Road feeder service", "RFS", "Operations", "A truck that runs under a flight number to carry air cargo between airports. SDG's AZAHAR and RED SEA services are road feeders."],
  ["Interline", "", "Operations", "Carriage by two or more airlines on one air waybill, under an agreement between them."],
  ["Cut-off time", "", "Operations", "The latest time cargo can be delivered to the airline to make a given flight."],
  ["Acceptance", "", "Operations", "The airline's check, at delivery, that the cargo, its packing, labels and documents are in order before it takes responsibility for it."],
  ["Ready for carriage", "RFC", "Operations", "The moment the cargo has been accepted, screened and documented and can be loaded."],
  ["Build-up", "", "Operations", "Loading loose pieces onto a pallet or into a container to make a ULD ready for the aircraft. The reverse, at arrival, is breakdown."],
  ["Load planning", "", "Operations", "Deciding where each ULD goes on the aircraft so that weight, balance and the order of unloading all work."],
  ["Weight and balance", "", "Operations", "The calculation that keeps the aircraft's centre of gravity inside safe limits for take-off, flight and landing."],
  ["Offload", "", "Operations", "Cargo removed from, or not loaded onto, the flight it was booked on, usually for lack of space or a document problem."],
  ["Belly cargo", "", "Equipment", "Cargo carried in the lower deck of a passenger aircraft, under the cabin."],
  ["Freighter", "", "Equipment", "An aircraft that carries only cargo, on the main deck as well as the lower deck. All SDG aircraft are freighters."],
  ["Main deck", "", "Equipment", "The upper floor of a freighter, where passengers would sit on a passenger aircraft. It takes the tallest pallets."],
  ["Lower deck", "", "Equipment", "The hold under the main deck. It takes contoured containers such as the LD-3 and lower pallets."],
  ["Payload", "", "Equipment", "The weight of cargo an aircraft can carry on a given flight, after fuel and the aircraft's own weight."],
  ["Unit load device", "ULD", "Equipment", "A pallet or container that holds many pieces as one unit, so the aircraft is loaded quickly and safely. Each type has an IATA code."],
  ["LD-3 container", "AKE", "Equipment", "The most common lower-deck container, with one corner cut away to follow the curve of the fuselage. About 4.5 m³ and 1,588 kg gross."],
  ["Pallet", "PMC · PAG", "Equipment", "A flat aluminium base with a net. Cargo is built up on it and strapped down. PMC is 96 × 125 in, PAG 88 × 125 in."],
  ["Tare weight", "", "Equipment", "The weight of the empty ULD or packaging. Gross weight minus tare gives net weight."],
  ["Cargo loading system", "CLS", "Equipment", "The rollers, ball mats and locks in the aircraft floor that move ULDs into position and hold them there."],
  ["Dolly", "", "Equipment", "A trailer with a roller bed that carries a ULD between warehouse and aircraft."],
  ["High loader", "", "Equipment", "A vehicle with lifting platforms that raises ULDs to the main-deck door."],
  ["General cargo rate", "GCR", "Rates & charges", "The standard rate per kilo for goods with no special rate, set by weight band."],
  ["Specific commodity rate", "SCR", "Rates & charges", "A lower rate for a named type of goods on a named route, to win regular volumes."],
  ["Spot rate", "", "Rates & charges", "A one-off price for a single shipment, outside the published tariff."],
  ["Allotment", "", "Rates & charges", "Space a forwarder has reserved on a regular flight, at an agreed rate. A block space agreement commits the forwarder to pay for it whether used or not."],
  ["Fuel surcharge", "", "Rates & charges", "A charge per kilo added to the freight to follow the price of jet fuel."],
  ["Security surcharge", "", "Rates & charges", "A charge per kilo that covers screening and other security costs."],
  ["Prepaid / collect", "PP · CC", "Rates & charges", "Whether the freight is paid by the shipper at origin (prepaid) or by the consignee at destination (collect)."],
  ["Dangerous goods", "DGR", "Special cargo", "Articles or substances that can harm health, safety or property in flight. They travel only if classified, packed, labelled and declared under the IATA Dangerous Goods Regulations."],
  ["Shipper's declaration", "DGD", "Special cargo", "The form in which the shipper certifies that dangerous goods are correctly classified, packed, marked and labelled. No declaration, no carriage."],
  ["UN number", "", "Special cargo", "The four-digit number that identifies a dangerous substance, such as UN 3481 for lithium-ion batteries packed with equipment."],
  ["Special handling code", "SHC", "Special cargo", "A three-letter code on the air waybill that tells everyone how to handle the cargo, for example PER perishable, AVI live animal, VAL valuable cargo, PIL pharmaceuticals, HEA heavy."],
  ["Perishables", "PER", "Special cargo", "Goods that spoil if delayed or kept at the wrong temperature: fruit, vegetables, fish, flowers. Handled under the IATA Perishable Cargo Regulations."],
  ["Live animals", "AVI", "Special cargo", "Animals carried under the IATA Live Animals Regulations, with approved containers and care on the ground."],
  ["Cool chain", "", "Special cargo", "Keeping temperature-sensitive goods within their range at every step, from shipper to consignee, with no gap."],
  ["Active container", "", "Special cargo", "A ULD with its own cooling or heating unit, for pharmaceuticals that need a tight temperature range. A passive container relies on insulation and coolant."],
  ["Valuable cargo", "VAL", "Special cargo", "Gold, banknotes, jewellery and similar high-value goods, kept under extra security from acceptance to delivery."],
  ["Known consignor", "", "Security & safety", "A shipper approved by the authorities whose cargo has been secured at origin, so it need not be screened again at the airport."],
  ["Regulated agent", "", "Security & safety", "A forwarder or handler approved to carry out security controls on cargo."],
  ["Screening", "", "Security & safety", "Checking cargo for prohibited items by X-ray, explosive trace detection or dogs before it is loaded."],
  ["IATA", "", "Organisations", "The International Air Transport Association, the trade body of the airlines. It writes the industry's cargo rules and standards."],
  ["ICAO", "", "Organisations", "The International Civil Aviation Organization, the United Nations agency that sets the rules of international civil aviation."],
  ["Incoterms", "", "Trade & customs", "The ICC's international commercial terms, such as FCA, CPT or DAP. They say where the seller's costs and risks end and the buyer's begin."],
  ["Customs clearance", "", "Trade & customs", "Declaring the goods to customs and paying duties and taxes so they can enter or leave a country."],
  ["Bonded warehouse", "", "Trade & customs", "A customs-controlled store where imported goods wait without paying duty until they are cleared or re-exported."],
  ["Harmonized System code", "HS code", "Trade & customs", "The international number that classifies a product for customs. It sets the duty rate."],
  ["Track and trace", "", "Operations", "Following the shipment's status, flight by flight, with the air waybill number."]
];

const list = document.getElementById("gl-list");
if (list) {
  const qEl = document.getElementById("gl-q"), cats = document.getElementById("gl-cats"),
        az = document.getElementById("gl-az"), nEl = document.getElementById("gl-n");
  let all = TERMS.map(([t, a, c, d]) => ({t, a, c, d}));
  let cat = "All";

  /* the rate desk's own glossary, read live */
  fetch("../glossary.html").then(r => r.text()).then(h => {
    const doc = new DOMParser().parseFromString(h, "text/html");
    const have = new Set(all.map(x => x.t.toLowerCase()));
    doc.querySelectorAll("dl.gl dt").forEach(dt => {
      const x = dt.querySelector(".gl-x"), a = x ? x.textContent.trim() : "";
      if (x) x.remove();
      const t = dt.textContent.trim(), dd = dt.nextElementSibling;
      if (!t || !dd || have.has(t.toLowerCase())) return;
      have.add(t.toLowerCase());
      all.push({t, a, c: "Rate desk", d: dd.textContent.replace(/\s+/g, " ").trim()});
    });
  }).catch(() => {}).finally(start);

  function start() {
    all.sort((x, y) => x.t.localeCompare(y.t, "en", {sensitivity: "base"}));
    const topics = ["All", ...[...new Set(all.map(x => x.c))].sort()];
    cats.innerHTML = topics.map(c => '<button type="button" aria-pressed="' + (c === cat) + '">' + esc(c) + "</button>").join("");
    cats.addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      cat = b.textContent;
      cats.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      draw();
    });
    let tm;
    qEl.addEventListener("input", () => { clearTimeout(tm); tm = setTimeout(draw, 80); });
    draw();
  }

  function draw() {
    const q = qEl.value.trim().toLowerCase();
    const hit = all.filter(x => (cat === "All" || x.c === cat) &&
      (!q || (x.t + " " + x.a + " " + x.d).toLowerCase().includes(q)));
    const mark = s => {
      const e = esc(s);
      if (!q) return e;
      const re = new RegExp("(" + esc(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi");
      return e.replace(re, "<mark>$1</mark>");
    };
    let L = "", html = "";
    const letters = new Set();
    hit.forEach(x => {
      const l = x.t.charAt(0).toUpperCase();
      if (l !== L) { L = l; letters.add(l); html += '<h3 class="gl-letter" id="gl-' + l + '">' + l + "</h3>"; }
      html += '<article class="term"><h3>' + mark(x.t) + (x.a ? " <small>" + mark(x.a) + "</small>" : "") + "</h3><p>" + mark(x.d) +
        '</p><span class="cat">' + esc(x.c) + "</span></article>";
    });
    list.innerHTML = html || '<p class="gl-empty">No term matches “' + esc(qEl.value) + '”. Try a shorter word.</p>';
    az.innerHTML = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(l =>
      letters.has(l) ? '<a href="#gl-' + l + '">' + l + "</a>" : '<a class="x" aria-hidden="true">' + l + "</a>").join("");
    nEl.textContent = hit.length + (hit.length === 1 ? " term" : " terms") + (cat !== "All" ? " in " + cat : "") + (q ? " matching “" + qEl.value.trim() + "”" : "");
  }

  /* downloads */
  const pdf = document.getElementById("gl-pdf"), csv = document.getElementById("gl-csv");
  if (pdf) pdf.addEventListener("click", () => {
    qEl.value = ""; cat = "All";
    cats.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x.textContent === "All"));
    draw();
    document.body.classList.add("print-glossary");
    setTimeout(() => { window.print(); document.body.classList.remove("print-glossary"); }, 50);
  });
  if (csv) csv.addEventListener("click", () => {
    const q = s => '"' + String(s).replace(/"/g, '""') + '"';
    const rows = [["Term", "Abbreviation", "Topic", "Definition"], ...all.map(x => [x.t, x.a, x.c, x.d])];
    const blob = new Blob(["\ufeff" + rows.map(r => r.map(q).join(",")).join("\r\n")], {type: "text/csv;charset=utf-8"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "SDG-Airlines-glossary.csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}
}
