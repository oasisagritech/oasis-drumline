// oasis-drumline: runs on a few routes in front of the main oasisagritech.org Worker.
// - /products/drumline/*  -> served from this Worker's static assets (before this script runs)
// - /data/products.json   -> the live list from the main site, with Drumline, Wool Ridge, Kid Call
//                            and the six Plant senses kits appended if missing
// - /assets/js/home.js    -> the live homepage script, with the Drumline card visual added if missing
// Anything else that reaches this script is passed to the main site unchanged.
// Roll back by deleting this Worker's routes; the main site Worker is never modified.

const DRUMLINE = {
  id: "drumline",
  name: "Drumline",
  subject: "Insect vibration listening",
  stage: "Concept · software lab working",
  stageColor: "#7b3fe4",
  summary:
    "A contact pickup hears vibration travelling through wood. First it records carpenter-ant alarm vibrations and plays them back to test whether the recorded signal triggers the same response; next it listens for red palm weevil larvae feeding inside date palms.",
  url: "/products/drumline/",
  visual: "vibration",
  render: "/assets/img/cards/drumline.webp",
  domain: "insects",
  readiness: "concept",
  facts: { "Est. BOM cost (USD)": "$245–480 ant bench · $245–460 + sensor palm probe", "Core hardware / setup": "Contact vibration pickup" },
};

const WOOL_RIDGE = {
  id: "wool-ridge",
  name: "Wool Ridge",
  subject: "Wool planting strips for potatoes",
  stage: "Prototype · bench test pending",
  stageColor: "#789764",
  summary: "Two sheep-wool strips are shaped for a drip-irrigated potato ridge. Grade the harvest and measure the water and labour to decide whether a strip earns its place.",
  url: "/products/wool-ridge/",
  visual: "woolRidge",
  domain: "crops",
  readiness: "prototype",
  facts: { "Est. BOM cost (USD)": "Raw wool, no electronics · local quote needed", "Core hardware / setup": "None · 2 wool strip cut patterns" },
};

const KID_CALL = {
  id: "kid-call",
  name: "Kid Call",
  subject: "Newborn goat calls",
  stage: "Prototype · field study pending",
  stageColor: "#f6a43a",
  summary: "A phone compares a newborn goat's bleat with enrolled calls. A handler checks a candidate and follows an independently verified record to its dam. The listening lab uses synthetic tones.",
  url: "/products/kid-call/",
  visual: "kidCall",
  render: "/assets/img/cards/kid-call.webp",
  domain: "livestock",
  readiness: "prototype",
  facts: { "Est. BOM cost (USD)": "$0 extra · uses a phone you own", "Core hardware / setup": "Phone only" },
};

// Plant senses programme: six study kits served by the oasis-field-design Worker.
const PLANT_STAGE = "Concept · software tested on synthetic data";
const plant = (id, name, subject, summary, setup) => ({
  id, name, subject, stage: PLANT_STAGE, stageColor: "#5fd4cf", summary,
  url: `/products/${id}/`, visual: "plantSense", render: `/assets/img/cards/${id}.webp`, domain: "crops", readiness: "concept",
  facts: { "Est. BOM cost (USD)": "Not priced yet", "Core hardware / setup": setup },
});
const PLANT_SENSES = [
  plant("canopy-spectrum", "Canopy Spectrum", "Plant senses · light",
    "A small spectral head sits level with a tagged tomato internode. Its red and far-red readings, paired with a ruler measurement, show whether crowding changes the light at stem height before seedlings stretch.",
    "Red/far-red sensor head and ruler"),
  plant("leaf-headspace", "Leaf Headspace", "Plant senses · smell",
    "A reusable chamber draws air past a gas sensor to test whether it can tell a freshly clipped tomato leaflet from a handled, intact one, with a blank and a recovery check in every session.",
    "Glass chamber and gas sensor"),
  plant("tray-brush", "Tray Brush", "Plant senses · touch",
    "A height-adjustable bar brushes a tomato plug tray a counted number of times. A ruler and a damage tally show whether stretched plugs get shorter without raising the share the nursery must discard.",
    "Hand bar on rails, no electronics"),
  plant("leaf-vibration", "Leaf Vibration", "Plant senses · vibration",
    "A contact actuator plays a recording into a leaf while a reference measurement checks how much vibration actually arrives, so plant responses to different patterns can be compared fairly.",
    "Contact actuator and pickup"),
  plant("shoot-angle", "Shoot Angle", "Plant senses · gravity",
    "A fixed side-view camera and a plumb line measure a wheat seedling turning upright after its tray is tilted, checked against a physical angle jig and a second reader.",
    "Phone or USB camera on a stand"),
  plant("drought-history", "Drought History", "Plant senses · memory",
    "A balance and labelled pots follow wheat through an early dry spell, rewatering and a later drought, to see whether the first spell changes the later response and what it costs.",
    "Balance and labelled pots"),
];

const PLANT_VISUAL = `const visuals = {
  // A seedling on a tilted tray turns its tip back towards vertical.
  plantSense(canvas) {
    const ctx = canvas.getContext("2d");
    return (t) => {
      const w = canvas.width, h = canvas.height;
      ctx.clearRect(0, 0, w, h);
      const tilt = 0.5 * Math.cos(t * 0.6);
      const baseX = w * 0.5, baseY = h * 0.86, len = h * 0.62;
      ctx.strokeStyle = "rgba(238,230,214,.25)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(baseX, h * 0.1); ctx.lineTo(baseX, baseY); ctx.stroke();
      ctx.strokeStyle = "#5fd4cf"; ctx.lineWidth = Math.max(2, w / 90); ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(baseX, baseY);
      let x = baseX, y = baseY, a = tilt;
      for (let i = 0; i < 24; i++) { a *= 0.86; x += Math.sin(a) * len / 24; y -= Math.cos(a) * len / 24; ctx.lineTo(x, y); }
      ctx.stroke();
      ctx.fillStyle = "#f6a43a";
      ctx.beginPath(); ctx.ellipse(x - w * 0.04, y + h * 0.05, w * 0.05, h * 0.022, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(x + w * 0.04, y + h * 0.08, w * 0.05, h * 0.022, 0.6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "rgba(238,230,214,.5)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(baseX - w * 0.2 * Math.cos(tilt), baseY + w * 0.2 * Math.sin(tilt));
      ctx.lineTo(baseX + w * 0.2 * Math.cos(tilt), baseY - w * 0.2 * Math.sin(tilt)); ctx.stroke();
    };
  },`;

const KID_VISUAL = `const visuals = {
  kidCall(canvas) {
    canvas.style.background = 'center / contain no-repeat url("/products/kid-call/kid-call.svg")';
    return () => {};
  },`;

const WOOL_VISUAL = `const visuals = {
  woolRidge(canvas) {
    canvas.style.background = 'center / contain no-repeat url("/products/wool-ridge/ridge.svg")';
    return () => {};
  },`;

const VISUAL = `import { drawDrumline } from "/products/drumline/hero.js";
const visuals = {
  // An ant drums on a wooden strip; the trace shows the burst the detector names.
  vibration(canvas) {
    const ctx = canvas.getContext("2d");
    return (t) => drawDrumline(ctx, canvas.width, canvas.height, t);
  },`;

function withHeaders(original, contentType) {
  const h = new Headers(original.headers);
  h.set("content-type", contentType);
  h.delete("content-length");
  h.delete("etag");
  h.set("cache-control", "public, max-age=300");
  return h;
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/data/products.json") {
      const res = await fetch(request);
      if (!res.ok) return res;
      const text = await res.text();
      try {
        const data = JSON.parse(text);
        if (Array.isArray(data.products) && !data.products.some((p) => p.id === "drumline")) {
          data.products.push(DRUMLINE);
        }
        if (Array.isArray(data.products) && !data.products.some(p =>
          p.id === WOOL_RIDGE.id || ["/products/wool-ridge", "/products/wool-ridge/"].includes(p.url)
        )) {
          data.products.push(WOOL_RIDGE);
        }
        if (Array.isArray(data.products) && !data.products.some(p =>
          p.id === KID_CALL.id || String(p.url || "").replace(/\/+$/, "") === "/products/kid-call"
        )) {
          data.products.push(KID_CALL);
        }
        if (Array.isArray(data.products)) {
          for (const item of PLANT_SENSES) {
            if (!data.products.some(p => p.id === item.id || String(p.url || "").replace(/\/+$/, "") === `/products/${item.id}`)) {
              data.products.push(item);
            }
          }
        }
        return new Response(JSON.stringify(data, null, 2), { status: 200, headers: withHeaders(res, "application/json; charset=utf-8") });
      } catch {
        return new Response(text, { status: res.status, headers: res.headers });
      }
    }

    if (url.pathname === "/assets/js/home.js") {
      const res = await fetch(request);
      if (!res.ok) return res;
      let js = await res.text();
      if (!js.includes("drawDrumline") && js.includes("const visuals = {")) {
        js = js.replace("const visuals = {", VISUAL);
      }
      if (!js.includes("woolRidge(canvas)") && js.includes("const visuals = {")) {
        js = js.replace("const visuals = {", WOOL_VISUAL);
      }
      if (!js.includes("kidCall(canvas)") && js.includes("const visuals = {")) {
        js = js.replace("const visuals = {", KID_VISUAL);
      }
      if (!js.includes("plantSense(canvas)") && js.includes("const visuals = {")) {
        js = js.replace("const visuals = {", PLANT_VISUAL);
      }
      return new Response(js, { status: 200, headers: withHeaders(res, "text/javascript; charset=utf-8") });
    }

    return fetch(request);
  },
};
