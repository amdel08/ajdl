/* ============================================
   CONTOUR — data
   ============================================ */
const ROUTES = [
  { id:1, name:"Ridgeline Traverse", loc:"Blue Hollow Range", difficulty:"hard", distanceKm:18.4, gainM:1120, time:"6-7 hr" },
  { id:2, name:"Cedar Creek Loop", loc:"Cedar Creek State Forest", difficulty:"easy", distanceKm:5.2, gainM:140, time:"1.5 hr" },
  { id:3, name:"Mirror Lake Out-and-Back", loc:"Silverpeak Wilderness", difficulty:"moderate", distanceKm:11.6, gainM:480, time:"3.5 hr" },
  { id:4, name:"Windgap Pass", loc:"Northfell Range", difficulty:"hard", distanceKm:22.1, gainM:1430, time:"8 hr" },
  { id:5, name:"Hollow Bend River Path", loc:"Riverside Greenway", difficulty:"easy", distanceKm:6.8, gainM:60, time:"1.5 hr" },
  { id:6, name:"Thistledown Summit", loc:"Thistledown Provincial Park", difficulty:"moderate", distanceKm:13.9, gainM:610, time:"4.5 hr" },
];

const CLUBS = [
  { id:1, name:"Daybreak Run Collective", type:"run", initials:"DR", members:312, next:"Tue 6:15 AM · Riverside Loop", desc:"Early sunrise runs before work. All paces welcome, coffee after.", tags:["5K","road","beginner-friendly"] },
  { id:2, name:"Northfell Ridge Walkers", type:"hike", initials:"NR", members:158, next:"Sat 8:00 AM · Windgap Trailhead", desc:"Weekend day hikes into the alpine, usually 10-20km with a summit.", tags:["intermediate","alpine","weekend"] },
  { id:3, name:"Trailburner Track Club", type:"run", initials:"TB", members:441, next:"Thu 7:00 PM · City Stadium", desc:"Structured speed sessions and tempo runs for racers training up.", tags:["speedwork","competitive"] },
  { id:4, name:"Cedar & Stone Hiking Society", type:"hike", initials:"CS", members:203, next:"Sun 9:30 AM · Cedar Creek Lot B", desc:"Slow-paced nature walks with a naturalist along for the route.", tags:["family-friendly","easy","nature"] },
  { id:5, name:"Ironline Strength Club", type:"gym", initials:"IL", members:267, next:"Mon/Wed/Fri 6:00 PM · Ironline Gym", desc:"Coached strength sessions — squat, bench, deadlift progressions.", tags:["strength","coached","all-levels"] },
  { id:6, name:"Silverpeak Backpackers", type:"hike", initials:"SP", members:127, next:"Sat 7:00 AM · Mirror Lake TH", desc:"Overnight and multi-day trips deeper into the wilderness.", tags:["overnight","advanced"] },
  { id:7, name:"Forge & Barbell Crew", type:"gym", initials:"FB", members:189, next:"Daily 5:30 AM · Forge Fitness", desc:"Early lifting crew — CrossFit-style conditioning plus barbell work.", tags:["conditioning","early AM"] },
  { id:8, name:"Midnight Milers", type:"run", initials:"MM", members:96, next:"Fri 9:00 PM · Old Mill Bridge", desc:"After-dark long runs through the city, headlamps mandatory.", tags:["long run","night"] },
];

const GEAR = {
  "day-hike": [
    "Trail map / offline GPS route","Water — 1.5L minimum","Trail snacks or lunch","Rain shell","Sun hat & sunscreen",
    "First-aid kit","Headlamp","Trekking poles","Extra socks","Trash bag (pack it out)"
  ],
  "trail-run": [
    "Handheld or vest with bladder","Electrolyte tabs","Trail shoes with grip","Light windbreaker","Buff or cap",
    "ID + emergency card","Phone with route saved","Gel or chews for 90min+","Blister tape"
  ],
  "overnight": [
    "Tent or bivy","Sleeping bag (rated to temp)","Sleeping pad","Backpacking stove & fuel","2+ days of food",
    "Water filter or purification","Bear canister (where required)","Extra layers","Repair kit & duct tape",
    "Map, compass, permit","Headlamp + spare batteries","Trowel & waste bags"
  ],
  "gym-day": [
    "Lifting shoes or flat-sole trainers","Lifting belt","Wrist wraps","Chalk or grip aid","Shaker with pre-workout",
    "Water bottle","Towel","Lifting straps","Foam roller","Change of clothes"
  ]
};

const PRODUCTS = [
  { id:1, name:"Contour Trail Cap", cat:"outdoor", catLabel:"Outdoor", price:34, color:"#C0693B" },
  { id:2, name:"Ridgeline Softshell", cat:"outdoor", catLabel:"Outdoor", price:118, color:"#2C4A3B" },
  { id:3, name:"32oz Trail Bottle", cat:"outdoor", catLabel:"Hydration", price:22, color:"#8FA383" },
  { id:4, name:"Contour Route Tee", cat:"apparel", catLabel:"Apparel", price:34, color:"#A3532B" },
  { id:5, name:"Merino Trail Socks", cat:"apparel", catLabel:"Apparel", price:18, color:"#1D3229" },
  { id:6, name:"Waypoint Daypack 20L", cat:"outdoor", catLabel:"Packs", price:96, color:"#6E8F5C" },
  { id:7, name:"Trekking Pole Pair", cat:"outdoor", catLabel:"Equipment", price:74, color:"#C0693B" },
  { id:8, name:"Topo Print Buff", cat:"running", catLabel:"Running", price:16, color:"#8FA383" },
  { id:9, name:"Featherline Running Vest", cat:"running", catLabel:"Running", price:88, color:"#C0693B" },
  { id:10, name:"Speedline Racing Shorts", cat:"running", catLabel:"Running", price:42, color:"#2C4A3B" },
  { id:11, name:"Reflective Night Runner Vest", cat:"running", catLabel:"Running", price:36, color:"#8A3B2A" },
  { id:12, name:"Contour Lifting Belt", cat:"gym", catLabel:"Gym & training", price:58, color:"#1D3229" },
  { id:13, name:"Adjustable Dumbbell Set", cat:"gym", catLabel:"Gym & training", price:210, color:"#6E8F5C" },
  { id:14, name:"Resistance Band Kit", cat:"gym", catLabel:"Gym & training", price:29, color:"#A3532B" },
  { id:15, name:"Chalk & Grip Bundle", cat:"gym", catLabel:"Gym & training", price:14, color:"#8FA383" },
  { id:16, name:"Ironline Gym Duffel", cat:"gym", catLabel:"Gym & training", price:64, color:"#C0693B" },
];

const SPOTLIGHT = { name:"Trail-to-Rack Hybrid Jacket", tag:"Featured in the trail-to-gym drop", desc:"Softshell warmth for the ridgeline, cut close enough to lift in. Water-resistant, four-way stretch.", price:132, color:"#2C4A3B" };

const FEED_POSTS = [
  { id:1, user:"Mara T.", type:"run", initials:"MT", color:"#C0693B", time:"2h ago", caption:"Sunrise 10K along the river before the heat kicks in. Legs felt fresh today.", stat1l:"distance", stat1v:"10.2 km", stat2l:"pace", stat2v:"4:52/km", likes:38, comments:6 },
  { id:2, user:"Owen K.", type:"hike", initials:"OK", color:"#2C4A3B", time:"5h ago", caption:"Finally bagged Windgap Pass. Wind at the top was brutal but the view earned it.", stat1l:"distance", stat1v:"22.1 km", stat2l:"elevation", stat2v:"1,430 m", likes:71, comments:14 },
  { id:3, user:"Priya S.", type:"gym", initials:"PS", color:"#8FA383", time:"7h ago", caption:"New deadlift PR this morning. Ironline crew hyping me up the whole set.", stat1l:"lift", stat1v:"142.5 kg", stat2l:"reps", stat2v:"1", likes:54, comments:9 },
  { id:4, user:"Devon R.", type:"run", initials:"DR", color:"#A3532B", time:"1d ago", caption:"Midnight Milers long run — 18K through the city with headlamps on.", stat1l:"distance", stat1v:"18.0 km", stat2l:"time", stat2v:"1:32:14", likes:29, comments:4 },
  { id:5, user:"Jules F.", type:"hike", initials:"JF", color:"#6E8F5C", time:"1d ago", caption:"Slow Sunday loop at Cedar Creek with the Hiking Society — dog approved.", stat1l:"distance", stat1v:"5.2 km", stat2l:"elevation", stat2v:"140 m", likes:22, comments:3 },
  { id:6, user:"Sam W.", type:"gym", initials:"SW", color:"#1D3229", time:"2d ago", caption:"Forge & Barbell 5:30 AM session. Conditioning block nearly finished me.", stat1l:"session", stat1v:"52 min", stat2l:"calories", stat2v:"612", likes:41, comments:7 },
];

/* ============================================
   Helpers
   ============================================ */
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];

let unit = "km";
const km2mi = km => (km * 0.621371).toFixed(1);
const m2ft = m => Math.round(m * 3.28084).toLocaleString();
function formatDistance(km){ return unit === "km" ? `${km} km` : `${km2mi(km)} mi`; }
function formatGain(m){ return unit === "km" ? `${m.toLocaleString()} m` : `${m2ft(m)} ft`; }

function sparkline(seed, difficulty){
  let pts = [];
  const step = 20;
  const amp = difficulty === "hard" ? 34 : difficulty === "moderate" ? 20 : 10;
  for(let i=0;i<8;i++){
    const x = i * step;
    const y = 70 - Math.abs(Math.sin(i + seed) * amp) - (i * (amp/10));
    pts.push(`${x},${Math.max(8, y)}`);
  }
  return pts.join(" ");
}
function topoRings(seed){
  const paths = [];
  for(let i=0;i<3;i++){
    const r = 20 + i*14 + (seed%5);
    paths.push(`<circle class="topo" cx="${30 + seed*6 % 40}" cy="40" r="${r}" />`);
  }
  return paths.join("");
}
const activityIcon = type => type === "run" ? "run-icon" : type === "hike" ? "hike-icon" : "gym-icon";

/* ============================================
   Cart
   ============================================ */
let cartCount = 0;
function addToCart(){
  cartCount += 1;
  $("#cartCount").textContent = cartCount;
}

/* ============================================
   Render: Shop spotlight (hero)
   ============================================ */
function renderSpotlight(){
  const el = $("#spotlightCard");
  el.innerHTML = `
    <div class="spotlight-img" style="background:${SPOTLIGHT.color}1A">
      <svg viewBox="0 0 24 24" fill="none" stroke="${SPOTLIGHT.color}" stroke-width="1.4"><use href="#peak-icon"/></svg>
    </div>
    <div class="spotlight-body">
      <p class="spotlight-tag">${SPOTLIGHT.tag}</p>
      <h3>${SPOTLIGHT.name}</h3>
      <p>${SPOTLIGHT.desc}</p>
      <div class="spotlight-foot">
        <span class="spotlight-price">$${SPOTLIGHT.price}</span>
        <button class="btn btn-primary" id="spotlightAdd" type="button">Add to bag</button>
      </div>
    </div>
  `;
  $("#spotlightAdd").addEventListener("click", addToCart);
}

/* ============================================
   Render: Shop grid
   ============================================ */
let shopExpanded = false;
const SHOP_COLLAPSE_COUNT = 8;

function renderShop(filter="all"){
  const grid = $("#shopGrid");
  const list = PRODUCTS.filter(p => filter === "all" || p.cat === filter);
  const visible = shopExpanded ? list : list.slice(0, SHOP_COLLAPSE_COUNT);

  grid.innerHTML = visible.map(p => `
    <article class="product-card" data-id="${p.id}">
      <div class="product-img" style="background:${p.color}1A">
        <svg viewBox="0 0 24 24" fill="none" stroke="${p.color}" stroke-width="1.6"><use href="#peak-icon"/></svg>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-cat">${p.catLabel}</p>
        <div class="product-foot">
          <span class="product-price">$${p.price}</span>
          <button class="add-btn" type="button" aria-label="Add ${p.name} to bag">+</button>
        </div>
      </div>
    </article>
  `).join("");

  $("#shopMoreBtn").style.display = list.length > SHOP_COLLAPSE_COUNT && !shopExpanded ? "inline-flex" : "none";
}

/* ============================================
   Render: Social feed
   ============================================ */
function renderFeed(filter="all"){
  const grid = $("#feedGrid");
  const list = FEED_POSTS.filter(p => filter === "all" || p.type === filter);
  grid.innerHTML = list.map(p => `
    <article class="feed-card" data-id="${p.id}">
      <div class="feed-card-head">
        <div class="feed-avatar" style="background:${p.color}">${p.initials}</div>
        <div class="feed-who">
          <div class="feed-name">${p.user}</div>
          <div class="feed-time">${p.time}</div>
        </div>
        <div class="feed-activity-icon"><svg><use href="#${activityIcon(p.type)}"/></svg></div>
      </div>
      <div class="feed-visual" style="background:${p.color}14">
        <svg viewBox="0 0 160 80" preserveAspectRatio="none">
          ${topoRings(p.id)}
          <polyline class="trail-path" style="stroke:${p.color}" points="${sparkline(p.id, p.type === 'gym' ? 'moderate' : 'hard')}" />
        </svg>
      </div>
      <p class="feed-caption">${p.caption}</p>
      <div class="feed-stats">
        <span><span class="fs-val">${p.stat1v}</span>${p.stat1l}</span>
        <span><span class="fs-val">${p.stat2v}</span>${p.stat2l}</span>
      </div>
      <div class="feed-actions">
        <button class="feed-action like-btn" type="button" data-likes="${p.likes}">
          <svg><use href="#heart-icon"/></svg><span>${p.likes}</span>
        </button>
        <button class="feed-action" type="button">
          <svg><use href="#comment-icon"/></svg><span>${p.comments}</span>
        </button>
      </div>
    </article>
  `).join("");
}

/* ============================================
   Render: Routes
   ============================================ */
function renderRoutes(filter="all"){
  const grid = $("#routeGrid");
  const list = ROUTES.filter(r => filter === "all" || r.difficulty === filter);
  grid.innerHTML = list.map(r => `
    <article class="route-card" data-difficulty="${r.difficulty}">
      <div class="route-map">
        <span class="difficulty-badge ${r.difficulty}">${r.difficulty}</span>
        <svg viewBox="0 0 160 80" preserveAspectRatio="none">
          ${topoRings(r.id)}
          <polyline class="trail-path" points="${sparkline(r.id, r.difficulty)}" />
        </svg>
      </div>
      <div class="route-body">
        <h3>${r.name}</h3>
        <p class="route-loc">${r.loc}</p>
        <div class="route-stats">
          <span><span class="rs-val">${formatDistance(r.distanceKm)}</span>distance</span>
          <span><span class="rs-val">${formatGain(r.gainM)}</span>gain</span>
          <span><span class="rs-val">${r.time}</span>time</span>
        </div>
      </div>
    </article>
  `).join("");
}

/* ============================================
   Render: Clubs & gyms
   ============================================ */
const clubColor = type => type === "run" ? "var(--clay)" : type === "gym" ? "var(--ink)" : "var(--forest)";

function renderClubs(filter="all"){
  const grid = $("#clubGrid");
  const list = CLUBS.filter(c => filter === "all" || c.type === filter);
  grid.innerHTML = list.map(c => `
    <article class="club-card" data-type="${c.type}">
      <div class="club-avatar" style="background:${clubColor(c.type)}">${c.initials}</div>
      <div class="club-info">
        <h3>${c.name}</h3>
        <p class="club-meta">${c.members} members &middot; ${c.next}</p>
        <p class="club-desc">${c.desc}</p>
        <div class="club-tags">${c.tags.map(t => `<span>${t}</span>`).join("")}</div>
      </div>
    </article>
  `).join("");
}

/* ============================================
   Gear checklist (persisted via localStorage)
   ============================================ */
function gearStorageKey(listKey){ return `contour-gear-${listKey}`; }
function getCheckedSet(listKey){
  try{ const raw = localStorage.getItem(gearStorageKey(listKey)); return raw ? new Set(JSON.parse(raw)) : new Set(); }
  catch(e){ return new Set(); }
}
function saveCheckedSet(listKey, set){
  try{ localStorage.setItem(gearStorageKey(listKey), JSON.stringify([...set])); }
  catch(e){ /* storage unavailable */ }
}
function renderGear(listKey){
  const items = GEAR[listKey];
  const checked = getCheckedSet(listKey);
  const list = $("#gearList");
  list.innerHTML = items.map((item, i) => {
    const id = `gear-${listKey}-${i}`;
    const isChecked = checked.has(i);
    return `
      <li class="${isChecked ? 'is-checked' : ''}" data-index="${i}">
        <input type="checkbox" id="${id}" ${isChecked ? 'checked' : ''}>
        <label for="${id}">${item}</label>
      </li>
    `;
  }).join("");
  updateGearProgress(listKey);
}
function updateGearProgress(listKey){
  const total = GEAR[listKey].length;
  const checked = getCheckedSet(listKey).size;
  const pct = total ? Math.round((checked/total) * 100) : 0;
  $("#gearProgressFill").style.width = `${pct}%`;
  $("#gearProgressLabel").textContent = `${checked} of ${total}`;
}

/* ============================================
   Interactivity
   ============================================ */
function initShopFilters(){
  $$("#shopFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("#shopFilters .chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      shopExpanded = false;
      renderShop(btn.dataset.filter);
    });
  });
  $("#shopMoreBtn").addEventListener("click", () => {
    shopExpanded = true;
    const activeFilter = $("#shopFilters .chip.is-active")?.dataset.filter || "all";
    renderShop(activeFilter);
  });
}

function initFeedFilters(){
  $$("#feedFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("#feedFilters .chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderFeed(btn.dataset.filter);
    });
  });
}

function initRouteFilters(){
  $$("#routeFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("#routeFilters .chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderRoutes(btn.dataset.filter);
    });
  });
}

function initClubFilters(){
  $$("#clubFilters .chip").forEach(btn => {
    btn.addEventListener("click", () => {
      $$("#clubFilters .chip").forEach(b => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      renderClubs(btn.dataset.filter);
    });
  });
}

let activeGearTab = "day-hike";
function initGearTabs(){
  $$("#gearTabs .gear-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      $$("#gearTabs .gear-tab").forEach(t => { t.classList.remove("is-active"); t.setAttribute("aria-selected","false"); });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected","true");
      activeGearTab = tab.dataset.gear;
      renderGear(activeGearTab);
    });
  });
  $("#gearList").addEventListener("change", (e) => {
    if(e.target.matches('input[type="checkbox"]')){
      const li = e.target.closest("li");
      const index = Number(li.dataset.index);
      const checked = getCheckedSet(activeGearTab);
      if(e.target.checked){ checked.add(index); li.classList.add("is-checked"); }
      else{ checked.delete(index); li.classList.remove("is-checked"); }
      saveCheckedSet(activeGearTab, checked);
      updateGearProgress(activeGearTab);
    }
  });
  $("#gearReset").addEventListener("click", () => {
    saveCheckedSet(activeGearTab, new Set());
    renderGear(activeGearTab);
  });
}

function initMobileNav(){
  const toggle = $("#navToggle");
  const nav = $(".main-nav");
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

function initForms(){
  $("#signupForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = e.target.querySelector("button");
    const original = btn.textContent;
    btn.textContent = "Subscribed ✓";
    btn.disabled = true;
    setTimeout(() => { btn.textContent = original; btn.disabled = false; e.target.reset(); }, 2600);
  });
}

function initShopCart(){
  $("#shopGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".add-btn");
    if(!btn) return;
    addToCart();
    btn.textContent = "✓";
    btn.style.background = "var(--forest)";
    btn.style.color = "#fff";
    setTimeout(() => { btn.textContent = "+"; btn.style.background = ""; btn.style.color = ""; }, 1200);
  });
  $("#cartBtn").addEventListener("click", () => {
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
  });
}

function initFeedActions(){
  $("#feedGrid").addEventListener("click", (e) => {
    const btn = e.target.closest(".like-btn");
    if(!btn) return;
    const span = btn.querySelector("span");
    const base = Number(btn.dataset.likes);
    const isLiked = btn.classList.toggle("liked");
    span.textContent = isLiked ? base + 1 : base;
  });
}

function initComposer(){
  const input = $("#composerInput");
  const btn = $("#composerBtn");
  function post(){
    const text = input.value.trim();
    if(!text) return;
    FEED_POSTS.unshift({
      id: Date.now(), user: "You", type: "run", initials: "YOU", color: "#2C4A3B",
      time: "just now", caption: text, stat1l: "distance", stat1v: "—", stat2l: "time", stat2v: "—",
      likes: 0, comments: 0
    });
    input.value = "";
    const activeFilter = $("#feedFilters .chip.is-active")?.dataset.filter || "all";
    renderFeed(activeFilter);
  }
  btn.addEventListener("click", post);
  input.addEventListener("keydown", (e) => { if(e.key === "Enter") post(); });
}

function animateStats(){
  $$("#heroStats .stat-num").forEach(el => {
    const raw = el.textContent.trim();
    const match = raw.match(/^([\d,.]+)(K?)$/i);
    if(!match) return;
    const suffix = match[2];
    const target = parseFloat(match[1].replace(/,/g,""));
    const duration = 900;
    const start = performance.now();
    function tick(now){
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = (suffix ? val.toFixed(1).replace(/\.0$/,"") : Math.round(val).toLocaleString()) + suffix;
      if(progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

/* ============================================
   Init
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  renderSpotlight();
  renderShop();
  renderFeed();
  renderClubs();
  renderRoutes();
  renderGear(activeGearTab);

  initShopFilters();
  initFeedFilters();
  initClubFilters();
  initRouteFilters();
  initGearTabs();
  initMobileNav();
  initForms();
  initShopCart();
  initFeedActions();
  initComposer();
  animateStats();
});
