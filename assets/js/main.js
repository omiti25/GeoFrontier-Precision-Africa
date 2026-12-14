/* ==========================================================================
   GeoFrontier Precision Africa | Core Navigation, 7-Division Quote Desk,
   Dual-Host Form Engine & Interactive Client Desk Chatbot
   ========================================================================== */
(function () {
  const QUOTE_KEY = "geofrontier_quote_basket_v1";
  const DIV_QUOTE_KEY = "geofrontier_selected_divisions_v1";

  /* ---------- Authoritative 7 Divisions Directory (Powers Quote Drawer, Chatbot & MD Proposal Gate) ---------- */
  const DIVISIONS = [
    {
      id: "div1",
      num: "01",
      shortName: "RTK & Equipment Sales",
      name: "RTK GNSS, Total Stations & Equipment Sales",
      lead: "our Equipment Procurement & Survey Technologies Desk",
      deskLabel: "Equipment Procurement & Survey Technologies Desk",
      page: "rtk-shop.html",
      pageLabel: "Open RTK & Tools Shop",
      docxTemplate: "DIV-01-RTK-GNSS-and-Survey-Equipment-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-01-RTK-GNSS-and-Survey-Equipment-Proposal-RFP-2026.pdf",
      summary:
        "We supply bench-checked GNSS/RTK receivers (FOIF A90, Stonex S9II/S900A, SOUTH Galaxy G3/G7, CHCNAV i83/i93, Hi-Target vRTK/V200, APEKS Visual/Laser RTK, Trimble R980, Leica GS18 T), robotic and mechanical Total Stations, DSZ1-A high-precision automatic optical levels, rugged Android survey controllers, enterprise mapping drones, and genuine OEM batteries, poles, and spare parts across Kenya and East Africa.",
      pricing: "FOIF A90 KES 710K–850K | Stonex S9II KES 650K–1.2M | SOUTH Galaxy KES 700K–1.2M | Hi-Target vRTK KES 1.0M–1.6M | APEKS Visual RTK KES 350K–600K+ | DSZ1-A Auto Level KES 65K–110K | Android Controllers KES 83K–115K | Garmin GPS from KES 19,800.",
      deliverables: "Pre-delivery Nairobi bench verification, calibration certificate, OEM warranty pack, SurvX/controller setup, and hands-on field commissioning.",
      qualifyPrompt:
        "To narrow down the exact proforma quote or customized RFP for you, which hardware category do you need?",
      subChips: [
        { label: "GNSS / RTK Base & Rover Set", query: "I want a quote for an RTK GNSS Base and Rover receiver set" },
        { label: "Total Station", query: "I want a quote for a Total Station" },
        { label: "OEM Batteries & Spares", query: "I need OEM RTK batteries, poles or spare parts" },
        { label: "2026 Price Catalog (PDF)", action: "catalog" },
        { label: "Request Formal Equipment Proposal / RFP", action: "proposal", topic: "RTK & Survey Equipment Supply Proposal & Proforma Quotation" }
      ]
    },
    {
      id: "div2",
      num: "02",
      shortName: "Calibration & Repairs Lab",
      name: "Accredited Calibration & Repairs Lab",
      lead: "our Instrumentation Calibration & Repairs Specialist",
      deskLabel: "Instrumentation Calibration & Repairs Specialist",
      page: "calibration.html",
      pageLabel: "Open Calibration Lab",
      docxTemplate: "DIV-02-Calibration-Lab-and-Instrument-Servicing-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-02-Calibration-Lab-and-Instrument-Servicing-Proposal-RFP-2026.pdf",
      summary:
        "Our Nairobi Calibration & Repairs Lab handles GNSS baseline validation, IMU tilt alignment, UHF radio tuning, optical Total Station collimation, firmware servicing, hardware fault diagnostics, and traceable calibration certificates for SOUTH, Trimble, Leica, CHCNAV, and Hi-Target fleets.",
      pricing: "RTK Calibration & Certification from KES 14,000 | Total Station Collimation from KES 18,000 | Standard turnaround 24–48 hours.",
      deliverables: "Baseline accuracy report, IMU/collimation certificate, firmware & radio health check, OEM repair SLA, and annual fleet service contract option.",
      qualifyPrompt:
        "To route your instrument cleanly to our Calibration & Repairs Lab, what service do you need?",
      subChips: [
        { label: "RTK Calibration & Certificate", query: "I want to book RTK calibration and traceable certification" },
        { label: "Total Station Collimation", query: "I want to book Total Station collimation and servicing" },
        { label: "Hardware Fault / Repair", query: "My surveying instrument has a hardware fault and needs repair diagnostics" },
        { label: "Request Lab Calibration Proposal / SLA", action: "proposal", topic: "RTK / Total Station Lab Calibration & Fleet Maintenance Proposal" }
      ]
    },
    {
      id: "div3",
      num: "03",
      shortName: "Drone Hub & Pilot Training",
      name: "Enterprise Drone Hub & KCAA Pilot Training",
      lead: "our Enterprise Drone Hub & Commercial Pilot Operations Specialist",
      deskLabel: "Enterprise Drone Hub & Commercial Pilot Operations",
      page: "drone-hub.html",
      pageLabel: "Open Drone Hub",
      docxTemplate: "DIV-03-Enterprise-Drone-Hub-and-KCAA-Training-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-03-Enterprise-Drone-Hub-and-KCAA-Training-Proposal-RFP-2026.pdf",
      summary:
        "We supply and support commercial RTK/PPK mapping drones (DJI Matrice 4E, Matrice 350/400 RTK, Mavic 3M, WingtraOne GEN II), alongside airframe flight testing, gimbal calibration, and hands-on 5-day and 2-week KCAA-aligned pilot and autonomous photogrammetry training cohorts.",
      pricing: "DJI Matrice 4E from KES 678,000 | Enterprise RTK UAV Fleets on Quote | Commercial UAV Mapping & Pilot Cohorts from KES 130,000 (excl. KCAA/medical fees).",
      deliverables: "Airframe supply & pre-flight calibration, RTK base integration, KCAA-aligned operational SOPs, hands-on flight checkouts, and processing workflow transfer.",
      qualifyPrompt:
        "How can our Drone Hub assist you today?",
      subChips: [
        { label: "Buy Enterprise Mapping Drone", query: "I want specs and pricing for DJI Matrice or WingtraOne mapping drones" },
        { label: "5-Day / 2-Week Pilot Training", query: "I want details on KCAA-aligned drone pilot training cohorts" },
        { label: "Airframe Testing & Calibration", query: "I need enterprise drone airframe testing or gimbal calibration" },
        { label: "Request Drone Hub Proposal / RFP", action: "proposal", topic: "Enterprise Drone Supply & KCAA Pilot Training Proposal" }
      ]
    },
    {
      id: "div4",
      num: "04",
      shortName: "Advanced GIS Academy",
      name: "GeoFrontier GIS Academy",
      lead: "our Advanced GIS Academy & Capacity Building Lead",
      deskLabel: "Advanced GIS Academy & Capacity Building Desk",
      page: "training.html",
      pageLabel: "Open GIS Academy",
      docxTemplate: "DIV-04-Advanced-GIS-and-Remote-Sensing-Academy-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-04-Advanced-GIS-and-Remote-Sensing-Academy-Proposal-RFP-2026.pdf",
      summary:
        "We deliver eleven (11) practical 5-day and 2-week technical training programmes covering QGIS & ArcGIS Pro, Python & PostGIS automation, UAV Photogrammetry, Google Earth Engine & Satellite Remote Sensing, RTK Field Surveying, Water Utility GIS, LIMS/EDAMS, and Track 11: EIA/ESIA, EA & Climate GIS.",
      pricing: "5-Day Intensive Tracks KES 35,000–65,000 | 2-Week KES 70,000–115,000 | 2-Week Executive & Institutional Custom Cohorts on Proposal.",
      deliverables: "Full curriculum syllabus, real Kenyan geospatial lab datasets, hands-on instructor delivery (Nairobi/Onsite/Hybrid), post-course technical support, and completion certificates.",
      qualifyPrompt:
        "Which training track or cohort format are you looking at?",
      subChips: [
        { label: "QGIS, ArcGIS Pro & PostGIS", query: "Tell me about QGIS, ArcGIS Pro, Python and PostGIS training" },
        { label: "Earth Observation & GEE", query: "Tell me about Remote Sensing and Google Earth Engine training" },
        { label: "Track 11: EIA/ESIA & Climate GIS", query: "Tell me about Track 11 EIA, ESIA, EA and Climate GIS training" },
        { label: "Institutional / Group Cohort Proposal", action: "proposal", topic: "Advanced GIS Academy Training & Institutional Cohort Proposal" }
      ]
    },
    {
      id: "div5",
      num: "05",
      shortName: "GIS, LIMS & Cartography",
      name: "Enterprise GIS, LIMS/EDAMS & Precision Cartography",
      lead: "our Chief GIS & Spatial Systems Engineer",
      deskLabel: "Chief GIS & Spatial Systems Engineer",
      page: "climate-environmental.html#gis-cartography",
      pageLabel: "Open GIS & Systems",
      docxTemplate: "DIV-05-Enterprise-GIS-Spatial-Planning-and-LIMS-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-05-Enterprise-GIS-Spatial-Planning-and-LIMS-Proposal-RFP-2026.pdf",
      summary:
        "We design and deploy enterprise GIS platforms, PostGIS spatial databases, county and municipal spatial plans, LIMS and EDAMS utility/land integrations, mobile QField field-capture workflows, interactive Web GIS portals, and publication-grade cartographic mapping.",
      pricing: "Scoped per institution or county deliverables with a formal Technical & Financial Proposal in KES.",
      deliverables: "Spatial database architecture (PostGIS), interactive Web GIS portal, mobile QField data collection pipelines, county/municipal spatial plan outputs, and staff handover.",
      qualifyPrompt:
        "Which spatial system or GIS engineering deliverable does your organization need?",
      subChips: [
        { label: "Web GIS Portal & PostGIS", query: "We need an enterprise Web GIS portal and PostGIS spatial database" },
        { label: "County / Municipal Spatial Plan", query: "We need support for a municipal or county spatial plan" },
        { label: "LIMS / EDAMS Integration", query: "We need LIMS or EDAMS GIS integration" },
        { label: "Request GIS Engineering Proposal / RFP", action: "proposal", topic: "Enterprise GIS, LIMS/EDAMS & Spatial Planning Technical Proposal" }
      ]
    },
    {
      id: "div6",
      num: "06",
      shortName: "UAV Mapping, LiDAR & EO",
      name: "Aerial Photogrammetry, Corridor Mapping & LiDAR",
      lead: "our Chief Remote Sensing & Photogrammetry Expert",
      deskLabel: "Chief Remote Sensing & Photogrammetry Expert",
      page: "drone-hub.html#sample-drone-data",
      pageLabel: "Open Mapping & Sample Data",
      docxTemplate: "DIV-06-UAV-Corridor-Mapping-LiDAR-and-Photogrammetry-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-06-UAV-Corridor-Mapping-LiDAR-and-Photogrammetry-Proposal-RFP-2026.pdf",
      summary:
        "We execute high-precision drone mapping and satellite Earth Observation surveys—delivering centimeter-accuracy corridor mapping for roads, highways, pipelines, and economic zones, forest cover and REDD+ monitoring, classified LiDAR point clouds, topographic terrain models (DSM/DTM), and volumetric mine or construction audits.",
      pricing: "UAV Corridor, Topographic & Volumetric Surveys from KES 150,000 depending on area (ha/km) and accuracy deliverables.",
      deliverables: "RTK/PPK-controlled orthomosaics (GeoTIFF), classified LAS/LAZ point clouds, DSM/DTM & CAD contours, GCP accuracy QA report, and volumetric/corridor profiles.",
      qualifyPrompt:
        "What type of aerial mapping or Earth Observation survey are you planning?",
      subChips: [
        { label: "Road / Highway Corridor Mapping", query: "We need drone corridor mapping for a road, highway or pipeline" },
        { label: "Forest Cover & REDD+ Mapping", query: "We need forest cover monitoring or REDD+ satellite/drone mapping" },
        { label: "LiDAR, DTM & Mine Volumetrics", query: "We need LiDAR point clouds, DTM contours or mine volumetric surveys" },
        { label: "Request UAV / LiDAR Survey Proposal", action: "proposal", topic: "UAV Corridor Mapping, Photogrammetry & LiDAR Survey Proposal" }
      ]
    },
    {
      id: "div7",
      num: "07",
      shortName: "EIA/ESIA, Climate & Water GIS",
      name: "EIA/ESIA, NEMA Audits, Climate Risk & Digital Water Informatics",
      lead: "our Head of Environmental Due Diligence, ESIA & Climate Risk (NEMA Lead Expert)",
      deskLabel: "Environmental Due Diligence, ESIA & Climate Risk (NEMA Lead Expert)",
      page: "climate-environmental.html",
      pageLabel: "Open Climate, EIA & Water",
      docxTemplate: "DIV-07-NEMA-EIA-ESIA-Climate-Risk-and-Water-GIS-Proposal-RFP-2026.docx",
      pdfTemplate: "DIV-07-NEMA-EIA-ESIA-Climate-Risk-and-Water-GIS-Proposal-RFP-2026.pdf",
      summary:
        "We deliver full EMCA/NEMA-compliant Environmental Impact Assessments (EIA/ESIA), Strategic Environmental Assessments (SEA), annual Environmental Audits (EA), Climate Change Risk Assessments & Adaptation Planning, GHG/REDD+/Carbon Markets (2024 Regs) & ESG advisory, plus serverless PostGIS + Mapbox Vector Tile Digital Water Utility Informatics (DMA/NRW).",
      pricing: "NEMA Project Briefs from KES 120,000 | Full EIA/ESIA KES 350,000–2.5M+ | Climate Risk & Water Utility GIS on Technical Proposal.",
      deliverables: "NEMA-registered Lead Expert (Reg. No. 1857) EIA/ESIA/EA submission dossier, EMP, climate hazard & vulnerability GIS atlas, carbon/ESG baseline, or PostGIS/MVT DMA water utility platform.",
      qualifyPrompt:
        "Which climate, EIA, or water informatics specialist area would you like clarification or a customized proposal/RFP on?",
      subChips: [
        { label: "Climate Risk Assessment Proposal", action: "proposal", topic: "Climate Change Risk Assessment & Adaptation Planning Proposal" },
        { label: "NEMA EIA / ESIA or Audit", query: "Tell me about NEMA EIA, ESIA, SEA and Environmental Audit compliance" },
        { label: "Digital Water Utility GIS (NRW/DMA)", query: "Tell me about Digital Water Utility Informatics, PostGIS and NRW analytics" },
        { label: "Carbon Markets, REDD+ & ESG", query: "Tell me about GHG inventories, Kenya Carbon Markets 2024 and ESG advisory" },
        { label: "Request EIA / ESIA / Water RFP Proposal", action: "proposal", topic: "EIA/ESIA, NEMA Audit & Digital Water Utility Proposal" }
      ]
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Accessible Desktop Dropdown Navigation ---------- */
  const navItems = document.querySelectorAll(".nav-item[data-dropdown]");
  navItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const wasOpen = item.classList.contains("open");
      navItems.forEach((n) => {
        n.classList.remove("open");
        const t = n.querySelector(".nav-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
      if (!wasOpen) {
        item.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav-item")) {
      navItems.forEach((n) => {
        n.classList.remove("open");
        const t = n.querySelector(".nav-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------- Mobile Drawer Navigation ---------- */
  const mobileToggle = document.getElementById("mobileToggle");
  const mobileNav = document.getElementById("mobileNav");

  function closeMobileNav() {
    if (mobileNav) mobileNav.classList.remove("open");
    if (mobileToggle) mobileToggle.setAttribute("aria-expanded", "false");
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      mobileToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });
  }

  /* ---------- Toast Notification ---------- */
  let toastTimer = null;
  function showToast(msg) {
    let toast = document.getElementById("gfToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "gfToast";
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  /* ---------- Persistent Quote Basket + 7-Division Proposal Selector ---------- */
  function getBasket() {
    try {
      return JSON.parse(localStorage.getItem(QUOTE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveBasket(items) {
    localStorage.setItem(QUOTE_KEY, JSON.stringify(items));
    renderBasket();
  }

  function getSelectedDivisions() {
    try {
      return JSON.parse(localStorage.getItem(DIV_QUOTE_KEY) || "[]");
    } catch {
      return [];
    }
  }

  function saveSelectedDivisions(divIds) {
    localStorage.setItem(DIV_QUOTE_KEY, JSON.stringify(divIds));
    renderBasket();
    renderDrawerDivisions();
  }

  function toggleDivisionForQuote(divId) {
    const current = getSelectedDivisions();
    const idx = current.indexOf(divId);
    const divObj = DIVISIONS.find((d) => d.id === divId);
    if (idx >= 0) {
      current.splice(idx, 1);
      if (divObj) showToast(`Removed ${divObj.shortName} from Quote`);
    } else {
      current.push(divId);
      if (divObj) showToast(`Added Division ${divObj.num}: ${divObj.shortName} to Quote`);
    }
    saveSelectedDivisions(current);
  }

  function addToBasket(name, category, price) {
    const items = getBasket();
    if (!items.some((it) => it.name === name)) {
      items.push({ name, category, price });
      saveBasket(items);
      showToast(`Added "${name}" to your Quote Basket`);
    } else {
      showToast(`"${name}" is already in your Quote Basket`);
    }
  }

  function removeFromBasket(index) {
    const items = getBasket();
    items.splice(index, 1);
    saveBasket(items);
  }

  function renderDrawerDivisions() {
    const host = document.getElementById("quoteDivisionsList");
    if (!host) return;
    const selectedIds = getSelectedDivisions();
    host.innerHTML = "";

    DIVISIONS.forEach((div) => {
      const isSelected = selectedIds.includes(div.id);
      const row = document.createElement("div");
      row.className = "quote-division-row" + (isSelected ? " selected" : "");
      row.innerHTML = `
        <button type="button" class="quote-div-pick" data-pick-div="${div.id}" aria-pressed="${isSelected}">
          <span class="quote-div-num">${isSelected ? "&#10003;" : div.num}</span>
          <span class="quote-div-label">
            <strong>${escapeHtml(div.shortName)}</strong>
            <small>${isSelected ? "Selected for quote &bull; tap to remove" : "Tap to request quote / proposal"}</small>
          </span>
        </button>
        <a class="quote-div-visit" href="${div.page}">Visit &rarr;</a>
      `;
      host.appendChild(row);
    });

    host.querySelectorAll("[data-pick-div]").forEach((btn) => {
      btn.addEventListener("click", () => {
        toggleDivisionForQuote(btn.dataset.pickDiv);
      });
    });
  }

  function upgradeQuoteDrawerWithDivisions() {
    const drawer = document.getElementById("quoteDrawer");
    if (!drawer) return;
    const heading = drawer.querySelector(".drawer-header h3");
    if (heading) heading.textContent = "Request a Quote Across All 7 Divisions";

    const body = drawer.querySelector(".drawer-body");
    if (!body || document.getElementById("quoteDivisionsBox")) return;

    const divBox = document.createElement("div");
    divBox.id = "quoteDivisionsBox";
    divBox.className = "quote-divisions-box";
    divBox.innerHTML = `
      <div class="quote-divisions-head">
        <strong>Pick Any Division for Quote</strong>
        <span>Or Visit Page &rarr;</span>
      </div>
      <div class="quote-divisions-list" id="quoteDivisionsList"></div>
    `;
    body.insertBefore(divBox, body.firstChild);

    const emptyEl = document.getElementById("quoteBasketEmpty");
    if (emptyEl) {
      emptyEl.innerHTML =
        'Pick one or more divisions above, or add specific hardware from the <a href="rtk-shop.html" style="color:var(--sky-700); font-weight:600; text-decoration:underline;">RTK &amp; Tools Shop</a>, then submit below.';
    }

    renderDrawerDivisions();
  }

  function renderBasket() {
    const items = getBasket();
    const divIds = getSelectedDivisions();
    const selectedDivs = DIVISIONS.filter((d) => divIds.includes(d.id));
    const totalCount = items.length + selectedDivs.length;

    document.querySelectorAll(".quote-count").forEach((el) => {
      el.textContent = String(totalCount);
    });

    const listEl = document.getElementById("quoteBasketList");
    const hiddenField = document.getElementById("quoteBasketItemsField");
    const emptyEl = document.getElementById("quoteBasketEmpty");

    const parts = [];
    selectedDivs.forEach((d) => parts.push(`${d.name} [Lead: ${d.lead}]`));
    items.forEach((it) => parts.push(`${it.name} (${it.category} - ${it.price})`));

    if (hiddenField) {
      hiddenField.value = parts.length ? parts.join(" | ") : "General Equipment & Services Inquiry";
    }

    if (!listEl) return;
    listEl.innerHTML = "";

    if (items.length === 0 && selectedDivs.length === 0) {
      if (emptyEl) emptyEl.style.display = "block";
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";

    items.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "quote-item";
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <span>${escapeHtml(item.category)} &bull; ${escapeHtml(item.price)}</span>
        </div>
        <button type="button" class="quote-remove" data-remove-idx="${idx}">Remove</button>
      `;
      listEl.appendChild(row);
    });

    listEl.querySelectorAll(".quote-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromBasket(Number(btn.dataset.removeIdx));
      });
    });
  }

  const drawer = document.getElementById("quoteDrawer");
  const backdrop = document.getElementById("drawerBackdrop");

  function openQuoteDrawer() {
    if (drawer) drawer.classList.add("open");
    if (backdrop) backdrop.classList.add("open");
    renderDrawerDivisions();
    renderBasket();
  }

  function closeQuoteDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
  }

  document.querySelectorAll("[data-open-quote]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openQuoteDrawer();
    });
  });

  if (backdrop) backdrop.addEventListener("click", closeQuoteDrawer);
  const closeDrawerBtn = document.getElementById("closeQuoteDrawer");
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeQuoteDrawer);

  document.querySelectorAll("[data-add-quote]").forEach((btn) => {
    btn.addEventListener("click", () => {
      addToBasket(
        btn.dataset.addQuote,
        btn.dataset.quoteCategory || "Geospatial Equipment",
        btn.dataset.quotePrice || "Request Quote"
      );
    });
  });

  upgradeQuoteDrawerWithDivisions();
  renderBasket();

  /* ---------- Interactive Catalog Filter Pills + Live Search ---------- */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSelector = group.dataset.filterGroup;
    const pills = group.querySelectorAll(".filter-pill");
    const cards = Array.from(document.querySelectorAll(targetSelector));
    const searchInput = group.querySelector("#catalogSearchInput");
    const countEl = group.querySelector("#catalogResultCount");

    let activeFilter = "all";
    let activeBrand = "";

    function applyCatalogFilters() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visible = 0;
      cards.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const brand = (card.dataset.brand || "").toLowerCase();
        const catMatch = activeBrand
          ? brand === activeBrand
          : activeFilter === "all" || cats.includes(activeFilter) || brand === activeFilter.toLowerCase();
        const textMatch = !q || card.textContent.toLowerCase().includes(q);
        const show = catMatch && textMatch;
        card.style.display = show ? "" : "none";
        if (show) visible++;
      });
      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} items`;
      }
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeFilter = pill.dataset.filter || "all";
        activeBrand = "";
        applyCatalogFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyCatalogFilters);
    }

    const urlBrand = new URLSearchParams(window.location.search).get("brand");
    if (urlBrand) {
      const targetBrand = urlBrand.toLowerCase();
      const matched = cards.filter((c) => (c.dataset.brand || "").toLowerCase() === targetBrand).length;
      if (matched > 0) {
        activeBrand = targetBrand;
        pills.forEach((p) => p.classList.remove("active"));
        showToast(`Showing ${urlBrand.toUpperCase()} equipment | click "All Equipment" to reset`);
      }
    }
    applyCatalogFilters();
  });

  /* ---------- Syllabus & FAQ Accordions ---------- */
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });
  });

  /* ---------- Shared Dual-Host Submission Helper (FormSubmit + Netlify) ---------- */
  async function submitLeadPayload(payload) {
    const isNetlifyHost = /\.netlify\.app$/i.test(window.location.hostname);
    if (isNetlifyHost) {
      const body = new URLSearchParams(payload).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body
      });
      return res.ok;
    }

    const formLabel = payload["form-name"] || "Website Inquiry";
    const refTag = payload.proposal_ref ? `[${payload.proposal_ref}] ` : "";
    const sendBody = Object.assign({}, payload, {
      approval_gate:
        "MANDATORY MD/CEO REVIEW BEFORE CLIENT DISPATCH — Nothing is released to the client until reviewed and sent from the Managing Director's Desk.",
      _subject: `[MD APPROVAL REQUIRED] ${refTag}${formLabel} | ${payload.organization || payload.name || "Client"}`,
      _template: "table",
      _captcha: "false",
      _autoresponse:
        `Thank you for contacting GeoFrontier Precision Africa (Nairobi, Kenya). ${payload.proposal_ref ? "Reference: " + payload.proposal_ref + ". " : ""}Your inquiry has been logged and routed directly to our Managing Director & Technical Desk for mandatory review and approval. No unverified quote is auto-dispatched; our executive desk will review your scope and release your formal KES technical/financial proposal or RFP response within 1 business day. Direct Desk / WhatsApp: +254 715 789 681 | Email: info@geofrontierprecision.co.ke | Web: https://geofrontierprecision.co.ke`
    });
    if (payload.email) sendBody._replyto = payload.email;

    const res = await fetch("https://formsubmit.co/ajax/omitijoseph@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(sendBody)
    });
    return res.ok;
  }

  /* ---------- Dual-Host Form AJAX Submission Handler ---------- */
  document.querySelectorAll("form[data-netlify-ajax]").forEach((form) => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const statusEl = form.querySelector(".form-status");
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalLabel = submitBtn ? submitBtn.textContent : "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting Request...";
      }

      const formData = new FormData(form);
      const payload = {};
      formData.forEach((v, k) => {
        if (k !== "bot-field") payload[k] = v;
      });

      try {
        const ok = await submitLeadPayload(payload);
        if (ok) {
          if (statusEl) {
            statusEl.className = "form-status success";
            statusEl.textContent =
              "Request received. Our Nairobi technical & procurement team will respond with your formal quotation or proposal within 1 business day.";
          }
          form.reset();
          if (form.dataset.clearBasket === "true") {
            saveBasket([]);
            saveSelectedDivisions([]);
          }
          showToast("Inquiry submitted successfully");
        } else {
          throw new Error("Form endpoint returned non-OK status");
        }
      } catch (err) {
        if (statusEl) {
          const nameVal = formData.get("name") || "Client";
          const orgVal = formData.get("organization") || "";
          const formLabel = formData.get("form-name") || "Website Inquiry";
          const waMsg = encodeURIComponent(
            `Hello GeoFrontier Precision Africa, I am ${nameVal}${orgVal ? " (" + orgVal + ")" : ""} submitting a ${formLabel}.`
          );
          statusEl.className = "form-status error";
          statusEl.innerHTML =
            `Could not submit automatically right now. <a href="https://wa.me/254715789681?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="color:inherit; text-decoration:underline; font-weight:700;">Send directly via WhatsApp (+254 715 789 681) &rarr;</a>`;
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      }
    });
  });

  /* ---------- Dynamic Contact Hydration from site-config.js ---------- */
  const cfg = window.GEOFRONTIER_CONFIG || {
    email: "info@geofrontierprecision.co.ke",
    phone1Display: "+254 715 789 681",
    phone1Href: "tel:+254715789681",
    phone2Display: "+254 712 943 636",
    phone2Href: "tel:+254712943636",
    whatsappNumber: "254715789681"
  };

  document.querySelectorAll("[data-cfg='email']").forEach((el) => {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.href = `mailto:${cfg.email}`;
  });
  document.querySelectorAll("[data-cfg='phone'], [data-cfg='phone1']").forEach((el) => {
    el.textContent = cfg.phone1Display;
    if (el.tagName === "A") el.href = cfg.phone1Href;
  });
  document.querySelectorAll("[data-cfg='phone2']").forEach((el) => {
    el.textContent = cfg.phone2Display;
    if (el.tagName === "A") el.href = cfg.phone2Href;
  });
  document.querySelectorAll("[data-cfg='whatsapp']:not(.whatsapp-fab)").forEach((el) => {
    if (el.tagName === "A") {
      el.href = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
        "Hello GeoFrontier Precision Africa, I would like to inquire about your geospatial equipment, calibration lab, drone hub, GIS academy, or EIA/Climate advisory."
      )}`;
    }
  });

  /* ---------- Interactive Client Desk Chatbot (Inline Qualification + Automated Proposal + Smart Handoff) ---------- */
  function initClientDeskChatbot() {
    const fab = document.querySelector(".whatsapp-fab");
    if (!fab || document.getElementById("gfChatPanel")) return;

    // Convert the floating Client Desk pill into an inline chatbot launcher (never jumps directly to WhatsApp)
    const launcher = document.createElement("button");
    launcher.type = "button";
    launcher.id = "gfChatLauncher";
    launcher.className = "whatsapp-fab gf-chat-launcher";
    launcher.setAttribute("aria-label", "Open GeoFrontier Precision Africa Client Desk Assistant");
    launcher.setAttribute("aria-expanded", "false");
    launcher.innerHTML = `
      <span class="gf-chat-online-dot" aria-hidden="true"></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      <span>Client Desk</span>
    `;
    fab.parentNode.replaceChild(launcher, fab);

    const panel = document.createElement("section");
    panel.id = "gfChatPanel";
    panel.className = "gf-chat-panel";
    panel.setAttribute("aria-label", "GeoFrontier Precision Africa Client Desk Assistant");
    panel.setAttribute("aria-hidden", "true");
    panel.innerHTML = `
      <header class="gf-chat-header">
        <div class="gf-chat-brand">
          <img class="gf-chat-avatar" src="assets/images/geofrontier-logo-mark.png" alt="GeoFrontier Precision Africa" />
          <div class="gf-chat-title">
            <strong>GeoFrontier Client Desk</strong>
            <span><span class="gf-chat-online-dot" style="width:7px;height:7px;box-shadow:none;"></span> Interactive Division &amp; Proposal Assistant</span>
          </div>
        </div>
        <div class="gf-chat-head-actions">
          <a class="gf-chat-icon-btn" href="tel:+254715789681" title="Call +254 715 789 681" aria-label="Call GeoFrontier Precision Africa">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
          <button type="button" class="gf-chat-icon-btn" id="gfChatReset" title="Restart conversation" aria-label="Restart conversation">&#8635;</button>
          <button type="button" class="gf-chat-icon-btn" id="gfChatClose" title="Close chat" aria-label="Close chat">&times;</button>
        </div>
      </header>
      <div class="gf-chat-messages" id="gfChatMessages" role="log" aria-live="polite"></div>
      <form class="gf-chat-form" id="gfChatForm" autocomplete="off">
        <input class="gf-chat-input" id="gfChatInput" type="text" placeholder="Ask about our 7 divisions, prices, or request a proposal..." aria-label="Type your message" />
        <button type="submit" class="gf-chat-send" aria-label="Send message">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </form>
      <div class="gf-chat-foot">
        <span>Instant guidance &bull; Routes to our Technical &amp; Executive Desk</span>
        <a href="index.html#inquiry-hub">Contact Us &rarr;</a>
      </div>
    `;
    document.body.appendChild(panel);

    const msgBox = document.getElementById("gfChatMessages");
    const chatForm = document.getElementById("gfChatForm");
    const chatInput = document.getElementById("gfChatInput");
    const closeBtn = document.getElementById("gfChatClose");
    const resetBtn = document.getElementById("gfChatReset");

    const chatState = {
      started: false,
      activeDivision: null,
      history: []
    };

    function scrollBottom() {
      msgBox.scrollTop = msgBox.scrollHeight;
    }

    function addMessage(sender, htmlContent, opts) {
      const bubble = document.createElement("div");
      bubble.className = "gf-msg " + sender;
      bubble.innerHTML = htmlContent;
      msgBox.appendChild(bubble);

      if (opts && opts.links && opts.links.length) {
        const linkRow = document.createElement("div");
        linkRow.className = "gf-chat-links";
        opts.links.forEach((lk) => {
          if (lk.href) {
            const a = document.createElement("a");
            a.className = "gf-chat-link-btn" + (lk.wa ? " wa" : "");
            a.href = lk.href;
            if (lk.external) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
            a.textContent = lk.label;
            linkRow.appendChild(a);
          } else if (lk.onClick) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "gf-chat-link-btn" + (lk.wa ? " wa" : "");
            b.textContent = lk.label;
            b.addEventListener("click", lk.onClick);
            linkRow.appendChild(b);
          }
        });
        bubble.appendChild(linkRow);
      }

      if (opts && opts.chips && opts.chips.length) {
        const chipRow = document.createElement("div");
        chipRow.className = "gf-chat-chips";
        opts.chips.forEach((ch) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "gf-chip" + (ch.green ? " green" : "");
          btn.textContent = ch.label;
          btn.addEventListener("click", () => handleChipClick(ch));
          chipRow.appendChild(btn);
        });
        msgBox.appendChild(chipRow);
      }

      scrollBottom();
    }

    function buildWhatsAppEscalationUrl(topicNote) {
      const divName = chatState.activeDivision ? chatState.activeDivision.name : "General GeoFrontier Inquiry";
      const recentUserNotes = chatState.history
        .filter((h) => h.role === "user")
        .slice(-3)
        .map((h) => h.text)
        .join(" | ");
      const summary = [
        "Hello GeoFrontier Precision Africa Client Desk,",
        `Division: ${divName}`,
        topicNote ? `Request: ${topicNote}` : "",
        recentUserNotes ? `Client Chat Summary: ${recentUserNotes}` : ""
      ]
        .filter(Boolean)
        .join("\n");
      return `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(summary)}`;
    }

    function generateProposalRef(divObj) {
      const yr = new Date().getFullYear();
      const rand = String(Math.floor(1000 + Math.random() * 9000));
      return `GF-RFP-${yr}-D${divObj ? divObj.num : "00"}-${rand}`;
    }

    function renderAutomatedProposalCard(divObj, prefilledTopic, defaultDocType) {
      const targetDiv = divObj || chatState.activeDivision || DIVISIONS[0];
      const topic = prefilledTopic || `${targetDiv.shortName} — Technical & Financial Proposal`;
      const docType = defaultDocType || "Technical & Financial Proposal";

      const card = document.createElement("div");
      card.className = "gf-chat-proposal-card";
      const divOptions = DIVISIONS.map(
        (d) =>
          `<option value="${escapeHtml(d.name)}" ${d.id === targetDiv.id ? "selected" : ""}>Division ${d.num}: ${escapeHtml(d.shortName)}</option>`
      ).join("");

      const docOptions = [
        "Technical & Financial Proposal",
        "Customized RFP / Tender Response",
        "Formal KES Proforma Quotation",
        "Calibration / Training Schedule & SLA"
      ]
        .map((t) => `<option value="${escapeHtml(t)}" ${t === docType ? "selected" : ""}>${escapeHtml(t)}</option>`)
        .join("");

      card.innerHTML = `
        <h4>Proposal &amp; Customized RFP Request (MD Review Gate)</h4>
        <p>Pre-drafted from our <strong>Division ${targetDiv.num}</strong> pack and routed to our <strong>Managing Director &amp; Technical Desk</strong> for mandatory approval before release.</p>
        <form class="gf-inline-proposal-form">
          <select name="division" aria-label="Select Division">${divOptions}</select>
          <select name="document_type" aria-label="Document Type">${docOptions}</select>
          <input name="proposal_topic" type="text" required value="${escapeHtml(topic)}" placeholder="Proposal / RFP Subject" />
          <input name="name" type="text" required placeholder="Your Full Name *" />
          <input name="organization" type="text" required placeholder="Organization / County / NGO *" />
          <input name="email" type="email" required placeholder="Your Email Address *" />
          <input name="phone" type="tel" required placeholder="Phone / WhatsApp (+254...) *" />
          <textarea name="details" rows="2" placeholder="RFP deadline, project site, acreage/km, equipment model, or deliverables..."></textarea>
          <button type="submit" class="btn btn-green btn-sm" style="width:100%;">Route to MD Desk for Proposal Approval</button>
          <div class="form-status" style="margin-top:6px; font-size:0.75rem;"></div>
        </form>
      `;
      msgBox.appendChild(card);
      scrollBottom();

      const inlineForm = card.querySelector(".gf-inline-proposal-form");
      inlineForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = inlineForm.querySelector('button[type="submit"]');
        const statusEl = inlineForm.querySelector(".form-status");
        btn.disabled = true;
        btn.textContent = "Routing to MD Approval Queue...";

        const fd = new FormData(inlineForm);
        const chosenDivName = fd.get("division") || targetDiv.name;
        const matchedDiv = DIVISIONS.find((d) => d.name === chosenDivName) || targetDiv;
        const chosenDocType = fd.get("document_type") || docType;
        const proposalRef = generateProposalRef(matchedDiv);
        const chatContext = chatState.history
          .slice(-6)
          .map((h) => `${h.role.toUpperCase()}: ${h.text}`)
          .join(" || ");

        const preDraftedSummary = [
          `PROPOSAL REF: ${proposalRef}`,
          `DOCUMENT TYPE: ${chosenDocType}`,
          `DIVISION: ${matchedDiv.name}`,
          `DESKTOP WORD TEMPLATE (.docx): GeoFrontier-7-Division-Proposals-and-RFPs\\Editable-Word-DOCX\\${matchedDiv.docxTemplate}`,
          `DESKTOP BRANDED PDF (.pdf): GeoFrontier-7-Division-Proposals-and-RFPs\\Branded-PDF-Templates\\${matchedDiv.pdfTemplate}`,
          `2026 GUIDE PRICING: ${matchedDiv.pricing}`,
          `STANDARD DELIVERABLES: ${matchedDiv.deliverables}`,
          `NEXT ACTION FOR MD: Review client scope below, open the matching .docx template or MD Proposal Studio on your Desktop, adjust KES totals/terms if needed, and reply directly to ${fd.get("email")} or WhatsApp ${fd.get("phone")}.`
        ].join("\n");

        const payload = {
          "form-name": `Client Desk ${chosenDocType}`,
          proposal_ref: proposalRef,
          approval_status: "PENDING MD/CEO REVIEW & SIGN-OFF",
          document_type: chosenDocType,
          division: chosenDivName,
          assigned_specialist: matchedDiv.lead,
          recommended_word_template: matchedDiv.docxTemplate,
          recommended_pdf_template: matchedDiv.pdfTemplate,
          proposal_topic: fd.get("proposal_topic") || topic,
          name: fd.get("name"),
          organization: fd.get("organization"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: fd.get("details") || topic,
          pre_drafted_dossier_brief: preDraftedSummary,
          chat_summary: chatContext || "Initiated directly from Client Desk Chatbot"
        };

        try {
          const ok = await submitLeadPayload(payload);
          if (ok) {
            statusEl.className = "form-status success";
            statusEl.textContent = `Queued for MD Approval (${proposalRef}). Formal approved proposal will be dispatched within 1 business day.`;
            inlineForm.querySelectorAll("input, select, textarea, button").forEach((el) => {
              el.disabled = true;
            });
            addMessage(
              "bot",
              `<strong>Proposal Dossier Queued for Executive Review (${escapeHtml(proposalRef)})</strong><br/>Your <strong>${escapeHtml(chosenDocType)}</strong> request for <strong>${escapeHtml(payload.proposal_topic)}</strong> has been matched to our <strong>Division ${matchedDiv.num}</strong> package and routed directly to our <strong>Managing Director &amp; Technical Desk</strong> for mandatory review and approval before release. You will receive your formally approved proposal within 1 business day.`,
              {
                links: [
                  {
                    label: "Follow Up with Executive Desk on WhatsApp (+254 715 789 681)",
                    href: buildWhatsAppEscalationUrl(
                      `Ref ${proposalRef} | ${chosenDocType}: ${payload.proposal_topic} | Client: ${payload.name} (${payload.organization})`
                    ),
                    external: true,
                    wa: true
                  },
                  { label: matchedDiv.pageLabel + " →", href: matchedDiv.page }
                ]
              }
            );
          } else {
            throw new Error("Non-OK response");
          }
        } catch {
          statusEl.className = "form-status error";
          statusEl.innerHTML = `Could not submit automatically. <a href="${buildWhatsAppEscalationUrl(
            `${proposalRef} | ${fd.get("proposal_topic")}`
          )}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:700;">Send directly to MD Desk via WhatsApp &rarr;</a>`;
          btn.disabled = false;
          btn.textContent = "Retry Routing to MD Desk";
        }
      });
    }

    function showDivisionChips() {
      const chips = DIVISIONS.map((d) => ({
        label: `${d.num} • ${d.shortName}`,
        divId: d.id
      }));
      chips.push({ label: "Request Automated Proposal", action: "proposal", green: true });
      chips.push({ label: "Request Customized RFP / Tender", action: "rfp", green: true });
      chips.push({ label: "2026 Price Catalog (PDF)", action: "catalog", green: true });
      return chips;
    }

    function startConversation() {
      msgBox.innerHTML = "";
      chatState.started = true;
      chatState.activeDivision = null;
      chatState.history = [];

      addMessage(
        "bot",
        "<strong>Hey! How are you doing today?</strong> Welcome to <strong>GeoFrontier Precision Africa</strong>."
      );
      addMessage(
        "bot",
        "We specialize in <strong>RTK Calibration &amp; Equipment Sales</strong>, <strong>Drone Hub &amp; UAV Mapping</strong>, <strong>Advanced GIS Academy</strong>, <strong>GIS &amp; Spatial Solutions</strong>, <strong>Water Utility Informatics</strong>, and <strong>Environmental Impact Assessments (EIA, ESIA &amp; Environmental Audits)</strong> across Kenya and East Africa."
      );
      addMessage(
        "bot",
        "Which of our <strong>seven divisions</strong> would you like assistance or clarification on today? Pick a division below or simply type what you need:",
        { chips: showDivisionChips() }
      );
    }

    function selectDivision(divObj) {
      chatState.activeDivision = divObj;
      addMessage(
        "bot",
        `<strong>${escapeHtml(divObj.name)}</strong><br/>${escapeHtml(divObj.summary)}<span class="gf-msg-meta">Specialist Desk: ${escapeHtml(divObj.deskLabel || divObj.shortName)}</span><span class="gf-msg-meta" style="color:var(--sky-700);">${escapeHtml(divObj.pricing)}</span><br/>${escapeHtml(divObj.qualifyPrompt)}`,
        {
          links: [
            { label: divObj.pageLabel + " →", href: divObj.page },
            {
              label: "Connect with Front Office / Specialist",
              wa: true,
              onClick: () => offerHumanEscalation(divObj)
            }
          ],
          chips: divObj.subChips
        }
      );
    }

    function offerHumanEscalation(divObj, customTopic) {
      const d = divObj || chatState.activeDivision;
      const leadLabel = d ? d.lead : "our Nairobi Executive Desk & Front Office";
      addMessage(
        "bot",
        `I can connect your inquiry directly to <strong>${escapeHtml(leadLabel)}</strong> with your narrowed-down requirements attached. Choose how you'd like to proceed:`,
        {
          links: [
            {
              label: "Chat Live with our Front Office on WhatsApp (+254 715 789 681)",
              href: buildWhatsAppEscalationUrl(customTopic || (d ? d.name : "Specialist Consultation")),
              external: true,
              wa: true
            },
            { label: "Email info@geofrontierprecision.co.ke", href: "mailto:info@geofrontierprecision.co.ke" },
            { label: "Call +254 715 789 681", href: "tel:+254715789681" }
          ],
          chips: [
            {
              label: "Fill Automated Proposal Form Here",
              action: "proposal",
              topic: customTopic || (d ? `${d.shortName} Technical Proposal` : "GeoFrontier Technical Proposal"),
              green: true
            },
            { label: "Browse All 7 Divisions", action: "all_divisions" }
          ]
        }
      );
    }

    function handleChipClick(chip) {
      addMessage("user", escapeHtml(chip.label));
      chatState.history.push({ role: "user", text: chip.label });

      if (chip.divId) {
        const divObj = DIVISIONS.find((d) => d.id === chip.divId);
        if (divObj) selectDivision(divObj);
        return;
      }
      if (chip.action === "all_divisions") {
        addMessage("bot", "Here are all <strong>seven divisions</strong> of GeoFrontier Precision Africa—pick one to narrow down what you need:", {
          chips: showDivisionChips()
        });
        return;
      }
      if (chip.action === "catalog") {
        addMessage(
          "bot",
          "Here is our complete <strong>2026 Equipment, Spares &amp; Services Price Catalog</strong> covering RTK GNSS receivers, Total Stations, Garmin handheld GPS, Enterprise Drones, Calibration Lab, all 11 GIS Academy tracks, Water Utility Informatics, and NEMA EIA/ESIA pricing:",
          {
            links: [
              { label: "Open Updated 2026 Full Catalog →", href: "catalog-2026.html" },
              { label: "Download Brochure Catalog (PDF) ↓", href: "GeoFrontier-Precision-Africa-Catalog-2026.pdf?v=20261207", external: true }
            ],
            chips: [
              { label: "Request Custom Proforma Quote", action: "proposal", topic: "Equipment & Services Proforma Quote", green: true },
              { label: "Browse All 7 Divisions", action: "all_divisions" }
            ]
          }
        );
        return;
      }
      if (chip.action === "proposal" || chip.action === "rfp") {
        const divObj = chatState.activeDivision || DIVISIONS[0];
        const isRfp = chip.action === "rfp";
        const defaultType = isRfp ? "Customized RFP / Tender Response" : "Technical & Financial Proposal";
        addMessage(
          "bot",
          `Certainly! Complete this request below to queue your <strong>${escapeHtml(defaultType)}</strong> for <strong>${escapeHtml(chip.topic || divObj.shortName)}</strong>. Every proposal passes through our <strong>Managing Director &amp; Technical Desk</strong> for mandatory review and final approval before release:`
        );
        renderAutomatedProposalCard(divObj, chip.topic, defaultType);
        return;
      }
      if (chip.query) {
        processUserMessage(chip.query, true);
      }
    }

    function detectDivisionFromText(q) {
      if (/\b(climate|risk assessment|adaptation|eia|esia|nema|environmental|audit|carbon|redd|ghg|esg|tcfd|water utility|nrw|dma|non-revenue|barasa|philip|division\s*7|div\s*7)\b/i.test(q)) {
        return DIVISIONS[6];
      }
      if (/\b(calibrat|repair|collimat|baseline|tilt|firmware|certificate|service|fault|broken|wakaria|kiplagat|division\s*2|div\s*2)\b/i.test(q)) {
        return DIVISIONS[1];
      }
      if (/\b(lidar|photogrammetr|orthomosaic|corridor|highway|road mapping|forest|volumetric|mine|sentinel|dtm|dsm|akoth|division\s*6|div\s*6)\b/i.test(q)) {
        return DIVISIONS[5];
      }
      if (/\b(drone|uav|matrice|wingtra|mavic|kcaa|pilot|flight|division\s*3|div\s*3)\b/i.test(q)) {
        return DIVISIONS[2];
      }
      if (/\b(train|course|academy|track|cohort|qgis|arcgis|python|workshop|certificate|5-day|5 day|2-week|2 week|wanjiru|division\s*4|div\s*4)\b/i.test(q)) {
        return DIVISIONS[3];
      }
      if (/\b(lims|edams|postgis|web gis|spatial plan|cartograph|homa bay|parcel|njoroge|division\s*5|div\s*5)\b/i.test(q)) {
        return DIVISIONS[4];
      }
      if (/\b(rtk|gnss|south|galaxy|g7|trimble|leica|chcnav|hi-target|vrtk|v200|foif|a90|stonex|s9ii|s900|apeks|apeksurv|dsz1|auto level|optical level|controller|survx|total station|rover|base station|spare|battery|buy|shop|equipment|gallery|division\s*1|div\s*1)\b/i.test(q)) {
        return DIVISIONS[0];
      }
      return null;
    }

    function processUserMessage(rawText, skipUserEcho) {
      const text = rawText.trim();
      if (!text) return;
      if (!skipUserEcho) {
        addMessage("user", escapeHtml(text));
        chatState.history.push({ role: "user", text });
      }
      const q = text.toLowerCase();

      // 1. Direct numeric selection (1..7)
      const numMatch = q.match(/^(?:division\s*|div\s*|#)?([1-7])$/);
      if (numMatch) {
        selectDivision(DIVISIONS[Number(numMatch[1]) - 1]);
        return;
      }

      // 2. Automated Proposal / Customized RFP / Quote / Booking intent
      const isProposalIntent = /\b(proposal|rfp|eoi|tor|bid|quote|quotation|proforma|rfq|tender|book|booking|schedule|enroll|enrol|consultation|hire|engage)\b/i.test(q);
      const isRfpExplicit = /\b(rfp|tender|eoi|tor|bid)\b/i.test(q);
      const detectedDiv = detectDivisionFromText(q) || chatState.activeDivision;

      if (isProposalIntent && detectedDiv) {
        chatState.activeDivision = detectedDiv;
        let customTopic = `${detectedDiv.shortName} — ${isRfpExplicit ? "Customized RFP Response" : "Technical & Financial Proposal"}`;
        if (/climate\s*risk|adaptation/i.test(q)) {
          customTopic = "Climate Change Risk Assessment & Adaptation Proposal";
        } else if (/\b(eia|esia|nema|audit)\b/i.test(q)) {
          customTopic = "NEMA EIA / ESIA or Environmental Audit Proposal";
        } else if (/\b(water|nrw|dma)\b/i.test(q)) {
          customTopic = "Digital Water Utility Informatics (PostGIS / NRW) Proposal";
        } else if (/calibrat|repair|collimat/i.test(q)) {
          customTopic = "RTK / Total Station Calibration & Repairs Booking";
        } else if (/train|course|cohort|academy/i.test(q)) {
          customTopic = "Advanced GIS Academy Training Cohort Proposal";
        } else if (/drone|uav|pilot|mapping|corridor|lidar/i.test(q)) {
          customTopic = "Enterprise Drone / UAV Mapping Proposal";
        } else if (/rtk|total station|equipment|south|trimble|leica|buy/i.test(q)) {
          customTopic = "RTK GNSS & Survey Equipment Proforma Quotation";
        }

        addMessage(
          "bot",
          `We have our pre-drafted <strong>Division ${detectedDiv.num}</strong> package ready for <strong>${escapeHtml(customTopic)}</strong>.<span class="gf-msg-meta">${escapeHtml(detectedDiv.pricing)}</span>Complete the form below to route your brief directly to our <strong>Managing Director &amp; Technical Desk</strong> for mandatory review and final approval before release:`,
          {
            links: [{ label: detectedDiv.pageLabel + " →", href: detectedDiv.page }]
          }
        );
        renderAutomatedProposalCard(detectedDiv, customTopic, isRfpExplicit ? "Customized RFP / Tender Response" : "Technical & Financial Proposal");
        return;
      }

      // 3. Catalog / Brochure
      if (/\b(catalog|catalogue|brochure|pdf|price list|pricelist)\b/i.test(q)) {
        handleChipClick({ label: "Download 2026 Price Catalog (PDF)", action: "catalog" });
        return;
      }

      // 4. Human / Team / Front Office / Contact Escalation
      if (/\b(human|person|agent|speak|talk|call|whatsapp|front\s*office|ceo|md|manager|contact|phone|email|office|location|where|nairobi|linkedin)\b/i.test(q)) {
        addMessage(
          "bot",
          "<strong>GeoFrontier Precision Africa — Nairobi HQ &amp; Front Office</strong><br/>Email: <strong>info@geofrontierprecision.co.ke</strong><br/>Executive Desk: <strong>md.ceo@geofrontierprecision.co.ke</strong><br/>Phone / WhatsApp: <strong>+254 715 789 681</strong> &bull; <strong>+254 712 943 636</strong><br/>Hours: Mon–Fri, 8:00 AM–5:30 PM EAT (Sat Lab Drop-off by appointment).",
          {
            links: [
              { label: "Chat with our Front Office on WhatsApp (+254 715 789 681)", href: buildWhatsAppEscalationUrl(text), external: true, wa: true },
              { label: "LinkedIn Page →", href: "https://www.linkedin.com/company/geofrontier-precision-africa/", external: true },
              { label: "Contact Us Section →", href: "index.html#inquiry-hub" }
            ],
            chips: [
              { label: "Submit Automated Proposal Here", action: "proposal", topic: text, green: true },
              { label: "Browse All 7 Divisions", action: "all_divisions" }
            ]
          }
        );
        return;
      }

      // 5. Climate Risk / EIA / Water Specific Deep Answers
      if (/climate\s*risk|adaptation/i.test(q)) {
        chatState.activeDivision = DIVISIONS[6];
        addMessage(
          "bot",
          "<strong>Climate Change Risk Assessments &amp; Adaptation Planning</strong><br/>Handled by our <strong>NEMA-Registered Lead Environmental &amp; Climate Risk Experts</strong>, we deliver drought, flood, and high-wind hazard reviews, climate downscaling, Climate Lens Assessments, infrastructure vulnerability mapping, and adaptation funding frameworks across Kenya and East Africa.<br/>Would you like me to generate an <strong>automated Climate Risk Assessment proposal request</strong> now?",
          {
            links: [{ label: "View Climate, EIA & Water Page →", href: "climate-environmental.html" }],
            chips: [
              { label: "Request Climate Risk Proposal Now", action: "proposal", topic: "Climate Change Risk Assessment & Adaptation Proposal", green: true },
              { label: "Connect with our Front Office on WhatsApp", query: "connect me to front office on whatsapp" }
            ]
          }
        );
        return;
      }

      if (/\b(water|nrw|dma|non-revenue)\b/i.test(q)) {
        chatState.activeDivision = DIVISIONS[6];
        addMessage(
          "bot",
          "<strong>Digital Water &amp; Water Utility Informatics</strong><br/>We deploy low-bandwidth serverless <strong>PostGIS + Mapbox Vector Tile (MVT) / MapLibre GL</strong> water utility platforms, RTK/QField field asset capture, DMA &amp; Non-Revenue Water (NRW) analytics, and EDAMS/LIMS billing linkage.<br/>Would you like a tailored utility informatics proposal or live demo?",
          {
            links: [{ label: "View Digital Water Pillar →", href: "climate-environmental.html#water-informatics" }],
            chips: [
              { label: "Request Water Utility GIS Proposal", action: "proposal", topic: "Digital Water Utility Informatics (PostGIS / NRW / DMA) Proposal", green: true },
              { label: "Connect to Specialist", query: "talk to specialist" }
            ]
          }
        );
        return;
      }

      if (/\b(carbon|redd|ghg|esg|tcfd|net-zero)\b/i.test(q)) {
        chatState.activeDivision = DIVISIONS[6];
        addMessage(
          "bot",
          "<strong>GHG Emissions, REDD+, Carbon Markets &amp; Corporate ESG</strong><br/>We deliver Scope 1–3 GHG inventories, satellite + drone REDD+ MRV verification, advisory aligned with Kenya's <strong>Climate Change (Carbon Markets) Regulations (2024)</strong>, 2050 Net-Zero pathways, and TCFD / IFRS S2 reporting.",
          {
            links: [{ label: "View Carbon & ESG Pillar →", href: "climate-environmental.html" }],
            chips: [
              { label: "Request Carbon / ESG Proposal", action: "proposal", topic: "GHG Inventory, Carbon Markets or ESG Advisory Proposal", green: true },
              { label: "Browse All 7 Divisions", action: "all_divisions" }
            ]
          }
        );
        return;
      }

      // 6. Division Detection (from any keywords)
      if (detectedDiv && !isProposalIntent) {
        selectDivision(detectedDiv);
        return;
      }

      // 7. Generic Proposal Intent without division yet
      if (isProposalIntent) {
        addMessage(
          "bot",
          "I'd be glad to set up an <strong>automated proposal or proforma quote</strong> for you! First, which of our <strong>seven divisions</strong> does your project fall under?",
          { chips: showDivisionChips() }
        );
        return;
      }

      // 8. Friendly Greetings
      if (/^(hi|hello|hey|good\s*(morning|afternoon|evening)|habari|sasa|jambo)\b/i.test(q)) {
        addMessage(
          "bot",
          "Hey! Doing great—thanks for reaching out to <strong>GeoFrontier Precision Africa</strong>. Which of our <strong>seven divisions</strong> can I guide you through today?",
          { chips: showDivisionChips() }
        );
        return;
      }

      // 9. Helpful Fallback + Escalation to Front Office / Technical Team
      addMessage(
        "bot",
        `Thanks for sharing that! To make sure I direct you to the exact right information or specialist desk at <strong>GeoFrontier Precision Africa</strong>, please pick the closest division below—or I can route your inquiry directly to <strong>our Front Office &amp; Nairobi Executive Desk</strong> right now:`,
        {
          links: [
            { label: "Continue with our Front Office on WhatsApp", href: buildWhatsAppEscalationUrl(text), external: true, wa: true }
          ],
          chips: [
            { label: "Submit Automated Request Here", action: "proposal", topic: text, green: true },
            ...DIVISIONS.slice(0, 4).map((d) => ({ label: `${d.num} • ${d.shortName}`, divId: d.id })),
            ...DIVISIONS.slice(4).map((d) => ({ label: `${d.num} • ${d.shortName}`, divId: d.id }))
          ]
        }
      );
    }

    function openChat() {
      panel.classList.add("open");
      panel.setAttribute("aria-hidden", "false");
      launcher.setAttribute("aria-expanded", "true");
      if (!chatState.started) startConversation();
      setTimeout(() => chatInput.focus(), 180);
    }

    function closeChat() {
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
      launcher.setAttribute("aria-expanded", "false");
    }

    launcher.addEventListener("click", () => {
      if (panel.classList.contains("open")) {
        closeChat();
      } else {
        openChat();
      }
    });

    closeBtn.addEventListener("click", closeChat);
    resetBtn.addEventListener("click", startConversation);

    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = chatInput.value;
      chatInput.value = "";
      processUserMessage(val, false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeChat();
      }
    });
  }

  initClientDeskChatbot();

  /* ---------- Dynamic Full-Bleed 7-Division Hero Stage ---------- */
  function initHeroShowcase() {
    const hero = document.getElementById("heroShowcase");
    if (!hero) return;

    const divIcons = {
      rtk: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/><line x1="12" y1="14" x2="12" y2="21"/></svg>',
      lab: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
      drone: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><line x1="7.8" y1="7.8" x2="10.5" y2="10.5"/><line x1="16.2" y1="7.8" x2="13.5" y2="10.5"/><line x1="7.8" y1="16.2" x2="10.5" y2="13.5"/><line x1="16.2" y1="16.2" x2="13.5" y2="13.5"/><rect x="10" y="10" width="4" height="4" rx="1"/></svg>',
      academy: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5"/></svg>',
      gis: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      lidar: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><polyline points="6 15 9.5 10.5 12.5 13.5 15.5 9.5 18 15"/></svg>',
      eia: '<svg class="gf-div-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
    };

    const slides = [
      {
        headLineA: "PRECISION <span class=\"accent-sky\">SURVEY &amp; GNSS</span>",
        headLineB: "<span class=\"accent-green\">TECHNOLOGIES</span> FOR AFRICA",
        lead: "Direct supply of FOIF A90, Stonex S9II/S900A, SOUTH Galaxy, CHCNAV i83/i93, Hi-Target vRTK/V200, APEKS Visual/Laser RTK, Trimble, Leica, Topcon &amp; Sokkia survey kits, DSZ1-A automatic optical levels, rugged Android controllers, and Garmin handheld GPS with local Nairobi calibration support.",
        ambient: "FOIF A90 &amp; Stonex S9II &bull; Hi-Target vRTK &amp; SOUTH Galaxy &bull; APEKS Visual RTK &bull; DSZ1-A optical levels",
        icon: divIcons.rtk,
        kicker: "Survey Technologies",
        badge: "Bench-Checked &bull; Kenya &amp; East Africa",
        img: "assets/images/gallery/geofrontier-surveying-equipment-lineup-hero.jpg",
        title: "RTK GNSS Boxes, Total Stations, Auto Levels, Garmin GPS &amp; Spares",
        desc: "Direct supply of FOIF A90, Stonex S9II, SOUTH Galaxy, CHCNAV i83, Hi-Target vRTK/V200, APEKS Visual/Laser RTK, Trimble, Leica &amp; Topcon/Sokkia survey kits plus DSZ1-A optical levels and Garmin handheld GPS.",
        rate: "Garmin from KES 19,800 | Auto Levels KES 65K | RTK from KES 175,000",
        href: "rtk-shop.html",
        cta: "Explore RTK &amp; Shop &rarr;"
      },
      {
        headLineA: "INSTRUMENT <span class=\"accent-sky\">CALIBRATION</span>",
        headLineB: "<span class=\"accent-green\">&amp; COLLIMATION</span> SUPPORT",
        lead: "Serial-traceable calibration certificates with RTK GNSS baseline verification, IMU tilt alignment, optical and EDM total station collimation, UHF radio tuning, and board-level OEM repairs in 24&ndash;48 hours.",
        ambient: "GNSS baseline tests &bull; IMU tilt alignment &bull; total station EDM &amp; optical checks &bull; firmware care",
        icon: divIcons.lab,
        kicker: "Calibration & Repairs Lab",
        badge: "24–48 Hr Express Turnaround",
        img: "assets/images/calibration-lab-real.jpg",
        title: "Calibration, Collimation &amp; OEM Repairs",
        desc: "Serial-traceable calibration certificates alongside in-house verification, IMU tilt alignment, UHF tuning, Total Station collimation &amp; annual fleet contracts.",
        rate: "RTK Calibration KES 14,000 / Unit",
        href: "calibration.html",
        cta: "Book Calibration &rarr;"
      },
      {
        headLineA: "ENTERPRISE <span class=\"accent-sky\">AERIAL</span>",
        headLineB: "<span class=\"accent-green\">INTELLIGENCE</span> &amp; DRONE HUB",
        lead: "Enterprise mapping, thermal, and agricultural drones &mdash; DJI Matrice 4E/4T, Mavic 3M, Autel EVO Max 4T, Matrice 350/400 RTK, Agras T50, DJI Dock 3 &amp; WingtraOne VTOL &mdash; plus Remote Pilot (RPL) training from KES 130,000.",
        ambient: "mapping &bull; inspection &bull; agriculture spraying &bull; thermal monitoring &bull; KCAA pilot readiness",
        icon: divIcons.drone,
        kicker: "Enterprise Drone Hub",
        badge: "KCAA-Aligned Pilot Training &amp; UAV QA",
        img: "assets/images/drone-hub.jpg",
        title: "Enterprise Mapping Drones &amp; Commercial Pilot Cohorts",
        desc: "DJI Matrice 4E/4T, Mavic 3 Multispectral, Matrice 350/400 RTK, Agras T50, DJI Dock 3 &amp; WingtraOne VTOL supply, airframe QA &amp; 5-day / 2-week pilot cohorts.",
        rate: "DJI Matrice 4E RTK — KES 678,000",
        href: "drone-hub.html",
        cta: "Enter Drone Hub &rarr;"
      },
      {
        headLineA: "ADVANCED <span class=\"accent-sky\">GIS, PYTHON</span>",
        headLineB: "<span class=\"accent-green\">&amp; REMOTE SENSING</span> ACADEMY",
        lead: "Eleven practical 5-day and 2-week cohorts in QGIS, ArcGIS Pro, PostGIS, Python scripting, Google Earth Engine, UAV photogrammetry, Water GIS, and EIA climate analysis &mdash; classroom, hybrid, or onsite.",
        ambient: "QGIS &amp; ArcGIS Pro &bull; PostGIS spatial databases &bull; Google Earth Engine &bull; UAV photogrammetry",
        icon: divIcons.academy,
        kicker: "GeoFrontier GIS Academy",
        badge: "11 Practical 5-Day &amp; 2-Week Tracks",
        img: "assets/images/gis-training.jpg",
        title: "Advanced GIS, Remote Sensing &amp; Geospatial AI Training",
        desc: "Hands-on classroom, hybrid &amp; onsite cohorts in QGIS, ArcGIS Pro, PostGIS/Python, Google Earth Engine, UAV Photogrammetry, Water GIS &amp; EIA Climate GIS.",
        rate: "5-Day Intensive KES 35,000 – 65,000",
        href: "training.html",
        cta: "View 11 Academy Tracks &rarr;"
      },
      {
        headLineA: "ENTERPRISE <span class=\"accent-sky\">SPATIAL &amp;</span>",
        headLineB: "<span class=\"accent-green\">DIGITAL WATER</span> UTILITY GIS",
        lead: "Low-bandwidth serverless PostGIS and Mapbox Vector Tile (MVT) pipe networks, DMA/NRW leak analytics, LIMS/EDAMS integration, and county spatial planning systems engineered for utilities and agencies.",
        ambient: "PostGIS architecture &bull; Mapbox Vector Tiles &bull; NRW leak analytics &bull; LIMS &amp; county planning",
        icon: divIcons.gis,
        kicker: "Enterprise & Water GIS",
        badge: "Serverless PostGIS &amp; Vector Tiles",
        img: "assets/images/digital-water-utility.jpg",
        title: "Enterprise GIS, LIMS/EDAMS &amp; Digital Water Utility GIS",
        desc: "Low-bandwidth serverless PostGIS and Mapbox Vector Tile (MVT) pipe networks, DMA/NRW leak analytics, LIMS/EDAMS integration &amp; municipal spatial plans.",
        rate: "Custom Utility &amp; County Proposals",
        href: "climate-environmental.html#water-informatics",
        cta: "Explore Digital Water GIS &rarr;"
      },
      {
        headLineA: "UAV CORRIDOR <span class=\"accent-sky\">MAPPING</span>",
        headLineB: "<span class=\"accent-green\">&amp; AERIAL LIDAR</span> SURVEYS",
        lead: "Centimeter-grade highway, pipeline, 100+ acre estate, and forest aerial surveys delivering GeoTIFF orthomosaics, bare-earth LiDAR DTMs, engineering contours, and quarry volumetric models.",
        ambient: "highways &amp; pipelines &bull; 100+ acre estates &bull; forest bare-earth DTMs &bull; quarry volumetrics",
        icon: divIcons.lidar,
        kicker: "UAV Corridor Mapping & LiDAR",
        badge: "Roads, Farms &amp; Forest Surveys",
        img: "assets/images/robotic-corridor-field.jpg",
        title: "Robotic Surveying, Corridor Mapping &amp; Aerial LiDAR",
        desc: "Centimeter-grade highway, pipeline, farm (100+ acres) &amp; KFS forest mapping: GeoTIFF orthomosaics, DSM/DTM contours &amp; mine volumetrics.",
        rate: "UAV Survey Missions from KES 150,000",
        href: "drone-hub.html#sample-drone-data",
        cta: "View Mapping Outputs &rarr;"
      },
      {
        headLineA: "NEMA EIA, <span class=\"accent-sky\">CLIMATE RISK</span>",
        headLineB: "<span class=\"accent-green\">&amp; ESG ADVISORY</span> SERVICES",
        lead: "EMCA EIA/ESIA, SEA, and Environmental Audits led by NEMA-registered Lead Experts, alongside multi-hazard climate risk assessments, GHG/REDD+ MRV, Kenya Carbon Markets (2024), and TCFD/IFRS S2 advisory.",
        ambient: "EMCA compliance &bull; multi-hazard climate modeling &bull; carbon markets &amp; REDD+ &bull; IFRS S2 readiness",
        icon: divIcons.eia,
        kicker: "NEMA EIA, ESIA & Climate Risk",
        badge: "NEMA-Registered Lead Experts (EMCA)",
        img: "assets/images/eia-nema-field.jpg",
        title: "Environmental Due Diligence, Climate Adaptation &amp; ESG",
        desc: "Full-cycle EIA/ESIA, SEA &amp; Environmental Audits, multi-hazard Climate Change Risk Assessments, GHG/REDD+, Kenya Carbon Markets (2024 Regs) &amp; TCFD/IFRS S2 advisory.",
        rate: "Project Briefs from KES 120,000",
        href: "climate-environmental.html",
        cta: "Explore EIA &amp; Climate &rarr;"
      }
    ];

    const bgSlides = hero.querySelectorAll(".hero-bg-slide");
    const tabs = hero.querySelectorAll(".hero-div-tab");
    const elDivIcon = document.getElementById("heroDivEyebrowIcon");
    const elDivName = document.getElementById("heroDivEyebrowText");
    const elHeadA = document.getElementById("heroDynamicLineA");
    const elHeadB = document.getElementById("heroDynamicLineB");
    const elLead = document.getElementById("heroLead");
    const elAmbient = document.getElementById("heroAmbientPhrase");
    const elKicker = document.getElementById("heroStageKicker");
    const elBadge = document.getElementById("heroStageBadge");
    const elImg = document.getElementById("heroStageImg");
    const elTitle = document.getElementById("heroStageTitle");
    const elDesc = document.getElementById("heroStageDesc");
    const elRate = document.getElementById("heroStageRate");
    const elLink = document.getElementById("heroStageLink");
    const prevBtn = document.getElementById("heroPrevBtn");
    const nextBtn = document.getElementById("heroNextBtn");
    const pauseBtn = document.getElementById("heroPauseBtn");

    function pulseReveal(el) {
      if (!el) return;
      el.classList.remove("gf-anim-enter");
      void el.offsetWidth;
      el.classList.add("gf-anim-enter");
    }

    let current = 0;
    let paused = false;
    let hoverPaused = false;
    let timer = null;
    const INTERVAL_MS = 4500;

    function restartProgressBar(activeTab) {
      if (!activeTab) return;
      const bar = activeTab.querySelector(".hero-div-progress");
      if (!bar) return;
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }

    function showSlide(idx) {
      current = (idx + slides.length) % slides.length;
      const s = slides[current];

      bgSlides.forEach((bg, i) => {
        bg.classList.toggle("active", i === current);
      });
      tabs.forEach((t, i) => {
        const isActive = i === current;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
        if (isActive) restartProgressBar(t);
      });

      if (elDivIcon) elDivIcon.innerHTML = s.icon;
      if (elDivName) elDivName.textContent = s.kicker;
      if (elHeadA) {
        elHeadA.innerHTML = s.headLineA;
        pulseReveal(elHeadA);
      }
      if (elHeadB) {
        elHeadB.innerHTML = s.headLineB;
        pulseReveal(elHeadB);
      }
      if (elLead) {
        elLead.innerHTML = s.lead;
        pulseReveal(elLead);
      }
      if (elAmbient) {
        elAmbient.innerHTML = s.ambient;
        pulseReveal(elAmbient);
      }
      if (elKicker) elKicker.innerHTML = s.icon + "<span>" + s.kicker + "</span>";
      if (elBadge) elBadge.innerHTML = s.badge;
      if (elImg) {
        elImg.src = s.img;
        elImg.alt = s.kicker;
      }
      if (elTitle) elTitle.innerHTML = s.title;
      if (elDesc) elDesc.innerHTML = s.desc;
      if (elRate) elRate.textContent = s.rate;
      if (elLink) {
        elLink.href = s.href;
        elLink.innerHTML = s.cta;
      }
    }

    function scheduleNext() {
      clearTimeout(timer);
      if (paused || hoverPaused) return;
      timer = setTimeout(() => {
        showSlide(current + 1);
        scheduleNext();
      }, INTERVAL_MS);
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        showSlide(Number(tab.dataset.gotoSlide || 0));
        scheduleNext();
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        showSlide(current - 1);
        scheduleNext();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        showSlide(current + 1);
        scheduleNext();
      });
    }
    if (pauseBtn) {
      pauseBtn.addEventListener("click", () => {
        paused = !paused;
        hero.classList.toggle("is-paused", paused);
        pauseBtn.setAttribute("aria-pressed", String(paused));
        pauseBtn.innerHTML = paused ? "&#9654;" : "&#10074;&#10074;";
        if (paused) {
          clearTimeout(timer);
        } else {
          restartProgressBar(tabs[current]);
          scheduleNext();
        }
      });
    }

    const stageCard = document.getElementById("heroStageCard");
    const divRail = document.getElementById("heroDivRail");
    [stageCard, divRail].forEach((el) => {
      if (!el) return;
      el.addEventListener("mouseenter", () => {
        hoverPaused = true;
        hero.classList.add("is-paused");
        clearTimeout(timer);
      });
      el.addEventListener("mouseleave", () => {
        hoverPaused = false;
        if (!paused) {
          hero.classList.remove("is-paused");
          scheduleNext();
        }
      });
    });

    showSlide(0);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scheduleNext();
    } else {
      paused = true;
      hero.classList.add("is-paused");
    }
  }

  /* ---------- Live Sliding 2026 Price Catalog & 7-Divisions Carousel ---------- */
  function initCatalogSlider() {
    const viewport = document.getElementById("catalogViewport");
    const track = document.getElementById("catalogTrack");
    if (!viewport || !track) return;

    const filterBtns = document.querySelectorAll("#catalogSliderFilters .cat-slide-pill");
    const prevBtn = document.getElementById("catPrevBtn");
    const nextBtn = document.getElementById("catNextBtn");
    const pauseBtn = document.getElementById("catPauseBtn");
    const cards = Array.from(track.querySelectorAll(".catalog-slide-card"));

    let isPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let isHovered = false;
    let rafId = null;
    let fractionalScroll = 0;

    function tick() {
      if (!isPaused && !isHovered) {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (maxScroll > 12) {
          fractionalScroll += 0.55;
          if (fractionalScroll >= 1) {
            const step = Math.floor(fractionalScroll);
            fractionalScroll -= step;
            if (viewport.scrollLeft + step >= maxScroll - 2) {
              viewport.scrollLeft = 0;
            } else {
              viewport.scrollLeft += step;
            }
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const target = viewport.scrollLeft <= 10 ? maxScroll : Math.max(0, viewport.scrollLeft - 322);
        viewport.scrollTo({ left: target, behavior: "smooth" });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const target = viewport.scrollLeft + 322 >= maxScroll ? 0 : viewport.scrollLeft + 322;
        viewport.scrollTo({ left: target, behavior: "smooth" });
      });
    }

    if (pauseBtn) {
      if (isPaused) {
        pauseBtn.innerHTML = "&#9654;";
        pauseBtn.setAttribute("aria-pressed", "true");
      }
      pauseBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        pauseBtn.setAttribute("aria-pressed", String(isPaused));
        pauseBtn.innerHTML = isPaused ? "&#9654;" : "&#10074;&#10074;";
      });
    }

    viewport.addEventListener("mouseenter", () => { isHovered = true; });
    viewport.addEventListener("mouseleave", () => { isHovered = false; });
    viewport.addEventListener("touchstart", () => { isHovered = true; }, { passive: true });
    viewport.addEventListener("touchend", () => { setTimeout(() => { isHovered = false; }, 2200); }, { passive: true });
    viewport.addEventListener("focusin", () => { isHovered = true; });
    viewport.addEventListener("focusout", () => { isHovered = false; });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const cat = btn.dataset.catFilter || "all";
        cards.forEach((c) => {
          const match = cat === "all" || c.dataset.slideCat === cat;
          c.style.display = match ? "" : "none";
        });
        viewport.scrollLeft = 0;
      });
    });

    rafId = requestAnimationFrame(tick);
    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* ---------- Animated KPIs, Progress Bars, Scroll Reveal & Interactive Regional Map ---------- */
  function initDynamicMetricsAndMap() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 1. Scroll Reveal
    const revealEls = document.querySelectorAll(".gf-reveal");
    if (revealEls.length) {
      if (reduced || !("IntersectionObserver" in window)) {
        revealEls.forEach((el) => el.classList.add("is-visible"));
      } else {
        const revObs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                revObs.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 }
        );
        revealEls.forEach((el) => revObs.observe(el));
      }
    }

    // 2. Animated Count-Up KPIs & Analytics Bars
    const impactSec = document.getElementById("impact-analytics");
    if (impactSec && !reduced && "IntersectionObserver" in window) {
      const counters = impactSec.querySelectorAll("[data-count-target]");
      const bars = impactSec.querySelectorAll(".analytics-fill[data-bar-width]");
      bars.forEach((b) => { b.style.width = "0%"; });

      let animated = false;
      const metricObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !animated) {
              animated = true;
              counters.forEach((el) => {
                const target = Number(el.dataset.countTarget || 0);
                const suffix = el.dataset.countSuffix || "";
                const duration = 1150;
                const start = performance.now();
                function step(now) {
                  const progress = Math.min(1, (now - start) / duration);
                  const eased = 1 - Math.pow(1 - progress, 3);
                  el.textContent = String(Math.round(target * eased)) + suffix;
                  if (progress < 1) requestAnimationFrame(step);
                }
                requestAnimationFrame(step);
              });
              bars.forEach((b, idx) => {
                setTimeout(() => {
                  b.style.width = b.dataset.barWidth || "0%";
                }, idx * 110);
              });
              metricObs.disconnect();
            }
          });
        },
        { threshold: 0.18 }
      );
      metricObs.observe(impactSec);
    }

    // 3. Real Interactive Regional Operations Map (Leaflet OSM + Esri Satellite & Country Boundaries)
    const mapWrap = document.getElementById("regionalOpsMap");
    if (!mapWrap) return;

    const HUBS = {
      nairobi: {
        label: "Nairobi HQ & Lab",
        country: "Kenya",
        coords: [-1.2921, 36.8219],
        zoom: 7,
        kicker: "Regional HQ • Calibration & Dispatch",
        title: "Nairobi Technical Lab, RTK Showroom & GIS Academy",
        img: "assets/images/calibration-lab-real.jpg",
        desc: "Local RTK GNSS baseline calibration, optical total station collimation, OEM spares supply, and executive GIS cohorts serving all 47 Kenyan counties.",
        delivery: "24–48 hour Nairobi workbench turnaround with traceable calibration certificates, pre-configured Kenya CORS setups, and nationwide dispatch.",
        href: "calibration.html",
        cta: "Explore Nairobi Lab →"
      },
      homabay: {
        label: "Homa Bay & Victory Farms",
        country: "Kenya",
        coords: [-0.5273, 34.4571],
        zoom: 8,
        kicker: "County Spatial Planning & 100+ Acre UAV Mapping",
        title: "Homa Bay County GIS Officers & Victory Farms (Homa Hills)",
        img: "assets/images/robotic-corridor-field.jpg",
        desc: "Trained Homa Bay County GIS officers, supported the Municipal Spatial Plan and 1,672-project GPS audit, and mapped over 100 acres for Victory Farms around Homa Hills.",
        delivery: "Delivered via onsite county QGIS/PostGIS workshops, field RTK control networks, and centimeter-grade UAV orthomosaics and contours.",
        href: "about.html#track-record",
        cta: "View Track Record →"
      },
      coast: {
        label: "Mombasa & Indian Ocean Coast",
        country: "Kenya Coast",
        coords: [-4.0435, 39.6682],
        zoom: 7,
        kicker: "Coastal Corridors, Water GIS & NEMA EIA",
        title: "Indian Ocean Coastline, Corridors & NEMA Due Diligence",
        img: "assets/images/eia-nema-field.jpg",
        desc: "Coastal road corridor UAV surveys, Digital Water PostGIS/MVT utility networks, and full-cycle NEMA EIA/ESIA environmental due diligence.",
        delivery: "Executed by combined UAV flight crews, PostGIS spatial engineers, and NEMA-registered Lead Environmental Experts.",
        href: "climate-environmental.html",
        cta: "Explore EIA & Water GIS →"
      },
      uganda: {
        label: "Uganda",
        country: "Uganda",
        coords: [0.3476, 32.5825],
        zoom: 7,
        kicker: "East Africa Supply & Field Engineering",
        title: "Uganda RTK Equipment Dispatch, Spares & GIS Support",
        img: "assets/images/real/equip-5.jpg",
        desc: "Supplied bench-checked RTK GNSS kits, optical total stations, genuine OEM batteries, and remote sensing technical advisory for Ugandan survey teams.",
        delivery: "Pre-calibrated in our Nairobi lab, dispatched via cross-border courier with remote NTRIP/UHF setup and warranty backstopping.",
        href: "rtk-shop.html",
        cta: "Browse RTK Stock →"
      },
      rwanda: {
        label: "Rwanda",
        country: "Rwanda",
        coords: [-1.9441, 30.0619],
        zoom: 7,
        kicker: "Enterprise GIS & Capacity Building",
        title: "Rwanda Enterprise GIS, Drone Mapping & Academy Cohorts",
        img: "assets/images/digital-water-utility.jpg",
        desc: "Supported enterprise PostGIS/Web GIS platforms, water utility spatial workflows, and practical Advanced GIS & Remote Sensing cohorts.",
        delivery: "Delivered through hands-on hybrid/onsite technical labs, serverless spatial database architectures, and live dataset exercises.",
        href: "training.html",
        cta: "View GIS Academy →"
      },
      tanzania: {
        label: "Tanzania",
        country: "Tanzania",
        coords: [-6.1630, 35.7516],
        zoom: 6,
        kicker: "Cross-Border Geodetic & Earth Observation",
        title: "Tanzania Surveying Hardware, Calibration & Remote Sensing",
        img: "assets/images/climate-risk-adaptation.jpg",
        desc: "Delivered RTK GNSS hardware, traceable instrument calibration, satellite Earth Observation workflows, and climate vulnerability assessments.",
        delivery: "Executed via bench-verified hardware supply, satellite Sentinel-2/GEE pipelines, and structured technical handover reports.",
        href: "institutional.html",
        cta: "Institutional Portal →"
      },
      zimbabwe: {
        label: "Zimbabwe",
        country: "Zimbabwe",
        coords: [-17.8292, 31.0522],
        zoom: 6,
        kicker: "Southern Africa Commercial UAV Capacity",
        title: "Commercial UAV Drone Training — Zimbabwe",
        img: "assets/images/drone-hub.jpg",
        desc: "Delivered hands-on commercial drone flight operations, RTK mission planning, and aerial photogrammetry processing training in Zimbabwe.",
        delivery: "Mobilized GeoFrontier UAV instructors onsite for live airfield flights, RTK base linking, and end-to-end orthomosaic & DTM production.",
        href: "drone-hub.html#flight-training",
        cta: "Explore Drone Training →"
      }
    };

    const btns = mapWrap.querySelectorAll(".ops-hub-btn[data-ops-hub]");
    const layerBtns = mapWrap.querySelectorAll(".ops-layer-btn[data-map-layer]");
    const resetBtn = document.getElementById("opsMapResetBtn");
    const coordEl = document.getElementById("opsCoordReadout");
    const elKicker = document.getElementById("opsSpotKicker");
    const elTitle = document.getElementById("opsSpotTitle");
    const elImg = document.getElementById("opsSpotImg");
    const elDesc = document.getElementById("opsSpotDesc");
    const elDelivery = document.getElementById("opsSpotDelivery");
    const elCta = document.getElementById("opsSpotCta");

    let mapInstance = null;
    const markers = {};

    function formatCoord(lat, lng) {
      const latDir = lat >= 0 ? "N" : "S";
      const lngDir = lng >= 0 ? "E" : "W";
      return `${Math.abs(lat).toFixed(4)}° ${latDir}, ${Math.abs(lng).toFixed(4)}° ${lngDir}`;
    }

    function updateSpotlight(key, flyToHub) {
      const data = HUBS[key];
      if (!data) return;

      btns.forEach((b) => b.classList.toggle("active", b.dataset.opsHub === key));
      if (elKicker) elKicker.textContent = data.kicker;
      if (elTitle) elTitle.textContent = data.title;
      if (elImg) {
        elImg.src = data.img;
        elImg.alt = data.title;
      }
      if (elDesc) elDesc.innerHTML = `<strong>Scope:</strong> ${escapeHtml(data.desc)}`;
      if (elDelivery) elDelivery.innerHTML = `<strong>Delivery:</strong> ${escapeHtml(data.delivery)}`;
      if (elCta) {
        elCta.href = data.href;
        elCta.textContent = data.cta;
      }
      if (coordEl) {
        coordEl.textContent = `${data.label}: ${formatCoord(data.coords[0], data.coords[1])}`;
      }

      Object.entries(markers).forEach(([k, mk]) => {
        const isActive = k === key;
        mk.setStyle({
          radius: isActive ? 9 : 7,
          fillColor: isActive ? "#0284c7" : "#0f766e",
          color: "#ffffff",
          weight: isActive ? 3 : 2,
          fillOpacity: 0.96
        });
        if (isActive) mk.bringToFront();
      });

      if (flyToHub && mapInstance) {
        mapInstance.flyTo(data.coords, data.zoom, { duration: 0.75 });
        if (markers[key]) markers[key].openPopup();
      }
    }

    const mapContainer = document.getElementById("gfRegionalLeafletMap");
    if (mapContainer && typeof window.L !== "undefined") {
      const L = window.L;
      mapInstance = L.map(mapContainer, {
        center: [-4.5, 34.8],
        zoom: 4,
        minZoom: 3,
        maxZoom: 16,
        scrollWheelZoom: false
      });

      const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap contributors"
      });

      const esriSatImagery = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 18,
          attribution: "Imagery &copy; Esri, Maxar, Earthstar Geographics"
        }
      );
      const esriBoundariesOverlay = L.tileLayer(
        "https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 18,
          attribution: "Boundaries &copy; Esri"
        }
      );
      const satelliteGroup = L.layerGroup([esriSatImagery, esriBoundariesOverlay]);

      osmLayer.addTo(mapInstance);

      const allCoords = Object.values(HUBS).map((h) => h.coords);
      const regionalBounds = L.latLngBounds(allCoords).pad(0.18);
      mapInstance.fitBounds(regionalBounds);

      Object.entries(HUBS).forEach(([key, hub]) => {
        const isPrimary = key === "nairobi";
        const marker = L.circleMarker(hub.coords, {
          radius: isPrimary ? 9 : 7,
          fillColor: isPrimary ? "#0284c7" : "#0f766e",
          color: "#ffffff",
          weight: isPrimary ? 3 : 2,
          opacity: 1,
          fillOpacity: 0.96
        }).addTo(mapInstance);

        marker.bindTooltip(hub.label, {
          direction: "top",
          offset: [0, -8]
        });
        marker.bindPopup(
          `<div class="gf-map-popup">` +
            `<img class="gf-map-popup-img" src="${hub.img}" alt="${escapeHtml(hub.title)}" />` +
            `<div class="gf-map-popup-body">` +
              `<span class="gf-map-popup-country">${escapeHtml(hub.country)}</span>` +
              `<h4>${escapeHtml(hub.title)}</h4>` +
              `<p>${escapeHtml(hub.desc)}</p>` +
              `<a class="gf-map-popup-btn" href="${hub.href}">${escapeHtml(hub.cta)}</a>` +
            `</div>` +
          `</div>`,
          { maxWidth: 264, minWidth: 248 }
        );
        marker.on("click", () => {
          updateSpotlight(key, false);
        });
        markers[key] = marker;
      });

      mapInstance.on("mousemove", (e) => {
        if (coordEl) {
          coordEl.textContent = formatCoord(e.latlng.lat, e.latlng.lng);
        }
      });

      layerBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.dataset.mapLayer;
          layerBtns.forEach((b) => {
            const active = b === btn;
            b.classList.toggle("active", active);
            b.setAttribute("aria-pressed", String(active));
          });
          if (target === "satellite") {
            if (mapInstance.hasLayer(osmLayer)) mapInstance.removeLayer(osmLayer);
            if (!mapInstance.hasLayer(satelliteGroup)) satelliteGroup.addTo(mapInstance);
          } else {
            if (mapInstance.hasLayer(satelliteGroup)) mapInstance.removeLayer(satelliteGroup);
            if (!mapInstance.hasLayer(osmLayer)) osmLayer.addTo(mapInstance);
          }
        });
      });

      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          mapInstance.closePopup();
          mapInstance.fitBounds(regionalBounds, { animate: true });
          if (coordEl) {
            coordEl.textContent = "East & Southern Africa";
          }
        });
      }
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => {
        updateSpotlight(btn.dataset.opsHub, true);
      });
    });

    updateSpotlight("nairobi", false);
  }

  /* ---------- Expandable & Filterable Verified Case Studies (#case-studies) ---------- */
  function initCaseStudies() {
    const grid = document.getElementById("csGrid");
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll(".cs-card"));
    const filterBtns = Array.from(document.querySelectorAll("[data-cs-filter]"));

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.csFilter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        cards.forEach((card) => {
          const cats = (card.dataset.csCat || "").split(/\s+/);
          const show = cat === "all" || cats.includes(cat);
          card.classList.toggle("is-hidden", !show);
        });
      });
    });

    cards.forEach((card) => {
      const btn = card.querySelector(".cs-toggle-btn");
      const panel = card.querySelector(".cs-details");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!isOpen));
        panel.hidden = isOpen;
        const label = btn.querySelector("span");
        if (label) label.textContent = isOpen ? "View Technical Brief" : "Hide Technical Brief";
      });
    });
  }

  /* ---------- Interactive 2026 KES Scope & Rate Estimator (#gfEstimator) ---------- */
  function initKesEstimator() {
    const root = document.getElementById("gfEstimator");
    if (!root) return;

    const tabs = Array.from(root.querySelectorAll("[data-est-tab]"));
    const panels = Array.from(root.querySelectorAll("[data-est-panel]"));
    const outKicker = document.getElementById("estOutKicker");
    const outTotal = document.getElementById("estOutTotal");
    const outBadge = document.getElementById("estOutBadge");
    const outBreakdown = document.getElementById("estOutBreakdown");
    const outNote = document.getElementById("estOutNote");
    const addQuoteBtn = document.getElementById("estAddQuoteBtn");
    const prefillBtn = document.getElementById("estPrefillBtn");

    const rtkNum = document.getElementById("estRtkUnits");
    const rtkRange = document.getElementById("estRtkRange");
    const rtkVal = document.getElementById("estRtkVal");
    const tsNum = document.getElementById("estTsUnits");
    const tsRange = document.getElementById("estTsRange");
    const tsVal = document.getElementById("estTsVal");
    const diagNum = document.getElementById("estDiagUnits");
    const diagVal = document.getElementById("estDiagVal");
    const calibTier = document.getElementById("estCalibTier");

    const uavType = document.getElementById("estUavType");
    const uavSize = document.getElementById("estUavSize");
    const uavRange = document.getElementById("estUavRange");
    const uavSizeLabel = document.getElementById("estUavSizeLabel");
    const uavSizeVal = document.getElementById("estUavSizeVal");
    const uavGcp = document.getElementById("estUavGcp");
    const uavContours = document.getElementById("estUavContours");
    const uavVol = document.getElementById("estUavVol");

    const trTrack = document.getElementById("estTrTrack");
    const trSeats = document.getElementById("estTrSeats");
    const trRange = document.getElementById("estTrRange");
    const trSeatsVal = document.getElementById("estTrSeatsVal");

    const fmtKes = (n) => "KES " + Math.round(n).toLocaleString("en-KE");
    let activeTab = "calib";
    let lastQuote = { name: "", category: "", price: "", serviceSelect: "", summary: "" };

    function renderRows(rows) {
      if (!outBreakdown) return;
      outBreakdown.innerHTML = rows
        .map(([label, val]) => `<li><span>${escapeHtml(label)}</span><strong>${escapeHtml(val)}</strong></li>`)
        .join("");
    }

    function recalc() {
      if (activeTab === "calib") {
        const rtk = Math.max(0, Math.min(40, parseInt(rtkNum.value, 10) || 0));
        const ts = Math.max(0, Math.min(30, parseInt(tsNum.value, 10) || 0));
        const diag = Math.max(0, Math.min(20, parseInt(diagNum.value, 10) || 0));
        rtkVal.textContent = `${rtk} unit${rtk === 1 ? "" : "s"}`;
        tsVal.textContent = `${ts} unit${ts === 1 ? "" : "s"}`;
        diagVal.textContent = `${diag} unit${diag === 1 ? "" : "s"}`;

        const pairs = Math.floor(rtk / 2);
        const singles = rtk % 2;
        const rtkCost = pairs * 25000 + singles * 14000;
        const tsCost = ts * 18000;
        const diagCost = diag * 4500;
        const calibCount = rtk + ts;
        const discountPct = calibCount >= 6 ? 20 : calibCount >= 3 ? 15 : 0;
        const calibSub = rtkCost + tsCost;
        const discountAmt = Math.round(calibSub * (discountPct / 100));
        const total = calibSub - discountAmt + diagCost;
        const tierLabel = calibTier.value === "standard" ? "2–4 Business Days" : "24–48 Hr Express";

        const rows = [];
        if (pairs > 0) rows.push([`RTK Base+Rover Pair (${pairs} × 25,000)`, fmtKes(pairs * 25000)]);
        if (singles > 0) rows.push([`Single RTK Receiver (1 × 14,000)`, fmtKes(14000)]);
        if (ts > 0) rows.push([`Total Station Collimation (${ts} × 18,000)`, fmtKes(tsCost)]);
        if (discountPct > 0) rows.push([`Fleet SLA Discount (${discountPct}%)`, `-${fmtKes(discountAmt)}`]);
        if (diag > 0) rows.push([`Diagnostics Fee (${diag} × 4,500, credited)`, fmtKes(diagCost)]);
        if (rows.length === 0) rows.push(["Select at least 1 instrument", "KES 0"]);

        outKicker.textContent = "Calibration Lab • 2026 Catalog Rate";
        outTotal.textContent = total > 0 ? fmtKes(total) : "KES 0";
        outBadge.textContent =
          discountPct > 0
            ? `${discountPct}% Fleet SLA Discount • ${tierLabel}`
            : pairs > 0
            ? `Pair Rate Applied • ${tierLabel}`
            : `Standard Rate • ${tierLabel}`;
        outNote.textContent =
          "Includes baseline / collimation check and serial-traceable calibration certificate. Excl. VAT & courier dispatch.";
        renderRows(rows);

        lastQuote = {
          name: `Calibration Estimate (${rtk} RTK, ${ts} TS${diag ? `, ${diag} Diag` : ""})`,
          category: "Calibration Lab",
          price: fmtKes(total),
          serviceSelect: "RTK Calibration, Maintenance & Repairs",
          summary: `Calibration Lab Estimate: ${rtk} RTK receiver(s), ${ts} Total Station(s), ${diag} fault diagnostic(s), Turnaround: ${tierLabel}. Indicative total: ${fmtKes(total)}${discountPct ? ` (incl. ${discountPct}% fleet SLA discount)` : ""}.`
        };
      } else if (activeTab === "uav") {
        const mode = uavType.value;
        const isCorridor = mode === "corridor";
        uavSizeLabel.textContent = isCorridor ? "Corridor Length (km)" : "Site Area (Acres)";
        const size = Math.max(1, Math.min(isCorridor ? 500 : 5000, parseInt(uavSize.value, 10) || 1));
        uavSizeVal.textContent = isCorridor ? `${size} km` : `${size} acre${size === 1 ? "" : "s"}`;

        let low = 0;
        let high = 0;
        let methodLabel = "";
        let outputs = "GeoTIFF Orthomosaic";
        let gsd = "1.5–3 cm GSD";

        if (mode === "rgb-farm") {
          methodLabel = "RGB Farm / Land Orthomosaic";
          const rateLo = size >= 200 ? 1300 : size >= 100 ? 1500 : 1800;
          const rateHi = size >= 200 ? 2200 : size >= 100 ? 2800 : 3500;
          low = Math.max(65000, size * rateLo);
          high = Math.max(95000, size * rateHi);
          outputs = "GeoTIFF Orthomosaic + Acreage Boundary";
        } else if (mode === "topo-eng") {
          methodLabel = "Engineering Topo Photogrammetry";
          const rateLo = size >= 150 ? 2200 : 2800;
          const rateHi = size >= 150 ? 3600 : 4500;
          low = Math.max(120000, size * rateLo);
          high = Math.max(165000, size * rateHi);
          outputs = "Orthomosaic + DSM/DTM + DXF";
        } else if (mode === "lidar") {
          methodLabel = "UAV LiDAR Bare-Earth DTM";
          const extra = Math.max(0, size - 10);
          low = Math.max(150000, 80000 + extra * 4500);
          high = Math.max(210000, 110000 + extra * 6000);
          outputs = "Classified LAS/LAZ + Bare-Earth DTM";
          gsd = "High-density LiDAR pts/m²";
        } else {
          methodLabel = "Road / Pipeline Corridor UAV";
          low = Math.max(150000, size * 18000);
          high = Math.max(210000, size * 30000);
          outputs = "Corridor Ortho + Alignment DTM / Profiles";
        }

        let addonLow = 0;
        let addonHigh = 0;
        const addons = [];
        if (uavGcp.checked) addons.push("RTK/GCP checkpoints");
        if (uavContours.checked) {
          addons.push("0.25–1 m DXF contours");
          if (mode === "rgb-farm") {
            addonLow += 15000;
            addonHigh += 25000;
          }
        }
        if (uavVol.checked) {
          addons.push("Cut/Fill volumetrics");
          addonLow += 20000;
          addonHigh += 40000;
        }
        low += addonLow;
        high += addonHigh;

        const estDays = isCorridor
          ? Math.max(1, Math.ceil(size / 8))
          : Math.max(1, Math.ceil(size / (mode === "lidar" ? 80 : 160)));

        outKicker.textContent = "UAV Survey • Indicative Estimate";
        outTotal.textContent = `${fmtKes(low)} – ${fmtKes(high)}`;
        outBadge.textContent = `Est. ${estDays} Field Day${estDays === 1 ? "" : "s"} • ${gsd}`;
        outNote.textContent =
          "Final quote covers KCAA/DoD clearances, terrain access, and field mobilization.";
        renderRows([
          ["Method", methodLabel],
          [isCorridor ? "Length" : "Area", uavSizeVal.textContent],
          ["Core Outputs", outputs],
          ["Options", addons.length ? addons.join(", ") : "Standard capture"]
        ]);

        lastQuote = {
          name: `${methodLabel} (${uavSizeVal.textContent})`,
          category: "UAV Survey",
          price: `${fmtKes(low)} – ${fmtKes(high)}`,
          serviceSelect: "Enterprise Drone Supply & Testing",
          summary: `UAV Mapping Scope: ${methodLabel}, Size: ${uavSizeVal.textContent}, Deliverables: ${outputs}${addons.length ? ` + ${addons.join(", ")}` : ""}. Indicative estimate: ${fmtKes(low)} – ${fmtKes(high)}.`
        };
      } else {
        const track = trTrack.value;
        const seats = Math.max(1, Math.min(50, parseInt(trSeats.value, 10) || 1));
        trSeatsVal.textContent = `${seats} trainee${seats === 1 ? "" : "s"}`;

        const isGroup = seats >= 5;
        let label = "";
        let totalText = "";
        let perSeatText = "";
        let note = "Includes curated East African datasets, practical exercises, and completion certificate.";

        if (track === "gis-online") {
          label = "5-Day GIS/RS — Live Online";
          perSeatText = "KES 25,000 / trainee";
          totalText = fmtKes(seats * 25000);
        } else if (track === "gis-hybrid") {
          label = "5-Day GIS/RS — Hybrid";
          perSeatText = "KES 35,000 / trainee";
          totalText = fmtKes(seats * 35000);
        } else if (track === "gis-lab") {
          label = "5-Day GIS/RS — Nairobi Lab";
          perSeatText = "KES 45,000 / trainee";
          totalText = fmtKes(seats * 45000);
        } else if (track === "uav-pilot") {
          label = "Commercial UAV Mapping & Pilot Cohort";
          perSeatText = "From KES 130,000 / trainee";
          totalText = `From ${fmtKes(seats * 130000)}`;
          note = "Excludes Class 3 aviation medical and statutory KCAA exam/licensing fees. Final tuition depends on rating and flight hours.";
        } else {
          label = "2-Week Executive / Institutional Cohort";
          perSeatText = "Formal Proposal (RFQ)";
          totalText = `${fmtKes(seats * 60000)} – ${fmtKes(seats * 85000)}`;
          note = "Quoted formally via Technical & Financial Proposal (includes capstone project).";
        }

        outKicker.textContent = "GeoFrontier Academy • 2026 Tuition";
        outTotal.textContent = totalText;
        outBadge.textContent = isGroup
          ? "Group RFQ Discount Eligible (5+ Trainees)"
          : "Monthly Intake • 1st & 3rd Monday";
        outNote.textContent = note;
        renderRows([
          ["Track", label],
          ["Trainees", trSeatsVal.textContent],
          ["Unit Rate", perSeatText],
          ["Group Pricing", isGroup ? "Discounted via formal RFQ" : "Standard individual rate"]
        ]);

        lastQuote = {
          name: `${label} (${seats} trainee${seats === 1 ? "" : "s"})`,
          category: track === "uav-pilot" ? "Drone Hub Training" : "GIS Academy",
          price: totalText,
          serviceSelect:
            track === "uav-pilot"
              ? "Drone Flight Training (5-Day / 2-Week)"
              : "Advanced GIS & Remote Sensing Short Course",
          summary: `Training Estimate: ${label} for ${seats} trainee(s). Indicative fee: ${totalText}${isGroup ? " (requesting 5+ group discount)" : ""}.`
        };
      }
    }

    function syncPair(numEl, rangeEl) {
      if (!numEl || !rangeEl) return;
      numEl.addEventListener("input", () => {
        rangeEl.value = Math.min(Number(rangeEl.max), Math.max(Number(rangeEl.min), Number(numEl.value) || 0));
        recalc();
      });
      rangeEl.addEventListener("input", () => {
        numEl.value = rangeEl.value;
        recalc();
      });
    }

    syncPair(rtkNum, rtkRange);
    syncPair(tsNum, tsRange);
    syncPair(uavSize, uavRange);
    syncPair(trSeats, trRange);
    [diagNum, calibTier, uavGcp, uavContours, uavVol, trTrack].forEach((el) => {
      if (el) el.addEventListener("input", recalc);
      if (el && el.tagName === "SELECT") el.addEventListener("change", recalc);
    });
    if (uavType) {
      uavType.addEventListener("change", () => {
        if (uavType.value === "corridor") {
          uavRange.max = "100";
          uavSize.value = "10";
          uavRange.value = "10";
        } else {
          uavRange.max = "500";
          if (Number(uavSize.value) <= 15) {
            uavSize.value = "50";
            uavRange.value = "50";
          }
        }
        recalc();
      });
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activeTab = tab.dataset.estTab || "calib";
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.estPanel !== activeTab;
        });
        recalc();
      });
    });

    if (addQuoteBtn) {
      addQuoteBtn.addEventListener("click", () => {
        if (!lastQuote.name) return;
        addToBasket(lastQuote.name, lastQuote.category, lastQuote.price);
        openQuoteDrawer();
      });
    }

    if (prefillBtn) {
      prefillBtn.addEventListener("click", () => {
        const hub = document.getElementById("inquiry-hub");
        const serviceEl = document.getElementById("inq-service");
        const msgEl = document.getElementById("inq-details");
        if (serviceEl && lastQuote.serviceSelect) serviceEl.value = lastQuote.serviceSelect;
        if (msgEl && lastQuote.summary) msgEl.value = lastQuote.summary;
        if (hub) hub.scrollIntoView({ behavior: "smooth" });
        showToast("Estimate added to the inquiry form below");
      });
    }

    recalc();
  }

  /* ---------- Side-by-Side Hardware Spec Comparator (rtk-shop.html) ---------- */
  function initSpecComparator() {
    const typeSel = document.getElementById("cmpType");
    const slotA = document.getElementById("cmpSlotA");
    const slotB = document.getElementById("cmpSlotB");
    const slotC = document.getElementById("cmpSlotC");
    const table = document.getElementById("gfCmpTable");
    if (!typeSel || !slotA || !slotB || !slotC || !table) return;

    const DATA = {
      rtk: {
        rows: [
          ["channels", "Channels / Engine"],
          ["constellations", "Constellations"],
          ["tilt", "IMU Tilt / Visual"],
          ["accuracy", "RTK Accuracy (H / V)"],
          ["comms", "Radio & Battery"],
          ["bestFor", "Best Suited For"],
          ["price", "2026 Catalog (KES)"]
        ],
        models: [
          {
            id: "south-g3",
            name: "SOUTH Galaxy G3 / INNO8",
            channels: "1,598-ch SoC",
            constellations: "GPS, GLONASS, Galileo, BDS-2/3, QZSS, L-Band",
            tilt: "60° cal-free IMU (optional dual-cam laser on INNO8)",
            accuracy: "8 mm + 1 ppm H | 15 mm + 1 ppm V",
            comms: "UHF + NTRIP • 15 hr • IP68 • USB-C PD",
            bestFor: "All-round cadastral, topo & county fleets",
            price: "KES 698,000 – 948,000",
            category: "RTK GNSS Receiver"
          },
          {
            id: "chcnav-i93",
            name: "CHCNAV i93 / i89 Visual RTK",
            channels: "1,408 – 1,892-ch (iStar 2.0)",
            constellations: "Full multi-constellation + PointSky L-Band",
            tilt: "200 Hz Auto IMU + dual 3D AR stakeout cameras",
            accuracy: "Centimeter RTK • ~1–2 cm visual point pickup",
            comms: "4G LTE + UHF (i93) • up to 16.5 hr (i89, 750 g)",
            bestFor: "Obstructed corners, urban corridors & AR stakeout",
            price: "KES 1,098,000 – 1,348,000",
            category: "RTK GNSS Receiver"
          },
          {
            id: "hitarget-vrtk",
            name: "Hi-Target vRTK / V200",
            channels: "1,408+ ch SoC",
            constellations: "Full multi-constellation GNSS",
            tilt: "IMU tilt + AR camera & green laser option",
            accuracy: "Centimeter RTK",
            comms: "UHF + Kenya CORS NTRIP ready",
            bestFor: "Value institutional & cadastral survey teams",
            price: "KES 1,098,000 – 1,348,000",
            category: "RTK GNSS Receiver"
          },
          {
            id: "trimble-r980",
            name: "Trimble R980 GNSS",
            channels: "672-ch Dual Maxwell 7 (ProPoint™)",
            constellations: "Full GNSS + CenterPoint RTX + IonoGuard™",
            tilt: "30° calibration-free TIP™ IMU",
            accuracy: "Static 3 mm + 0.1 ppm | RTK 8 mm + 1 ppm H",
            comms: "Dual-band 450/900 MHz UHF + 4G LTE + xFill®",
            bestFor: "Heavy canopy, geodetic control & major corridors",
            price: "Formal RFQ",
            category: "RTK GNSS Receiver"
          },
          {
            id: "foif-a90",
            name: "FOIF A90 Base & Rover RTK",
            channels: "1,408-ch (800-ch legacy)",
            constellations: "GPS, GLONASS, Galileo, BDS-2/3, QZSS, SBAS",
            tilt: "60° calibration-free IMU tilt + E-Bubble",
            accuracy: "RTK: 8 mm + 1 ppm H | Static: 2.5 mm + 0.5 ppm H",
            comms: "4G LTE + 1W internal / 35W ext UHF • Dual hot-swap • IP68",
            bestFor: "Cadastral, roadworks & reliable dual-battery Kenya fleets",
            price: "KES 710,000 – 850,000",
            category: "RTK GNSS Receiver"
          },
          {
            id: "stonex-s9ii",
            name: "Stonex S9II / S900A GNSS RTK",
            channels: "800 – 1,408-ch Multi-Constellation",
            constellations: "GPS, GLONASS, BeiDou, Galileo, QZSS, IRNSS",
            tilt: "60° IMU tilt compensation + E-Bubble",
            accuracy: "RTK: 8 mm + 1 ppm H | 15 mm + 1 ppm V",
            comms: "4G LTE + Dual-freq UHF (410–470 / 902–928 MHz) • Dual hot-swap • IP67/IP68",
            bestFor: "Engineering base+rover setups, county control & contractors",
            price: "KES 650,000 – 1,200,000",
            category: "RTK GNSS Receiver"
          },
          {
            id: "apeks-visual-laser",
            name: "APEKS AP30 / AP50 Visual & Laser RTK",
            channels: "1,408 – 1,598-ch High-Precision SoC",
            constellations: "GPS, GLONASS, Galileo, BDS-2/3, QZSS",
            tilt: "Up to 120° IMU + Dual-Camera AR Stakeout & Green Laser",
            accuracy: "RTK: 8 mm + 1 ppm H | Non-contact laser point offset",
            comms: "2W UHF radio (8–15 km) + ApekSurv controller • IP67",
            bestFor: "Fast visual/laser stakeout, obstructed corners & value kits",
            price: "KES 350,000 – 600,000+",
            category: "RTK GNSS Receiver"
          },
          {
            id: "leica-gs18t",
            name: "Leica GS18 T Rover",
            channels: "555-ch (RTKplus)",
            constellations: "Full GNSS + SmartLink global L-Band",
            tilt: "Magnetically immune, cal-free IMU tilt",
            accuracy: "Centimeter RTK + SmartLink Fill",
            comms: "Leica Captivate & Infinity ecosystem",
            bestFor: "Near rebar, vehicles, powerlines & fences",
            price: "Formal RFQ",
            category: "RTK GNSS Receiver"
          }
        ]
      },
      ts: {
        rows: [
          ["type", "Drive Type"],
          ["angle", "Angular Accuracy"],
          ["reflectorless", "Reflectorless EDM"],
          ["prism", "Single Prism Range"],
          ["features", "Key Features"],
          ["bestFor", "Best Suited For"],
          ["price", "2026 Catalog (KES)"]
        ],
        models: [
          {
            id: "south-n40",
            name: "SOUTH N40 / N6+ / CTS-A100",
            type: "Mechanical / Android Smart",
            angle: "1″ to 2″",
            reflectorless: "1,000 – 1,500 m",
            prism: "5,000 m",
            features: "0.3 s EDM, 4.0″ touchscreen, Auto Height laser / LandStar",
            bestFor: "Roads, building layouts & county offices",
            price: "KES 450,000 – 550,000",
            category: "Total Station"
          },
          {
            id: "leica-ts",
            name: "Leica TS16 / TS07",
            type: "Robotic (TS16) / Manual (TS07)",
            angle: "1″ to 5″",
            reflectorless: "Up to 1,000 m (R1000)",
            prism: "> 3,000 m",
            features: "ATRplus, DynamicLock tracking, AutoHeight laser",
            bestFor: "High-precision construction & engineering",
            price: "KES 1,250,000 – 2,400,000+",
            category: "Total Station"
          },
          {
            id: "trimble-s7",
            name: "Trimble S7 Robotic",
            type: "Robotic Imaging & Scanning",
            angle: "1″ to 5″",
            reflectorless: "800 m+ (DR Plus)",
            prism: "Up to 5,500 m",
            features: "MagDrive servos, SurePoint, ActiveTrack, VISION",
            bestFor: "Single-operator highway & monitoring surveys",
            price: "From KES 2,400,000+",
            category: "Total Station"
          },
          {
            id: "leica-ts03",
            name: "Leica FlexLine TS03",
            type: "Manual Mechanical",
            angle: "1″ / 2″ / 3″ / 5″",
            reflectorless: "500 m (R500) / 1,000 m",
            prism: "Up to 3,500 m",
            features: "Leica FlexField OS, dual-axis comp., IP66, laser plummet",
            bestFor: "Cadastral boundaries, plots & general construction",
            price: "KES 900,000 – 1,300,000",
            category: "Total Station"
          },
          {
            id: "topcon-gm50",
            name: "Topcon GM-50 / GM-100",
            type: "Manual Mechanical",
            angle: "1″ / 2″ / 5″",
            reflectorless: "Up to 500 m (GM-50) / 1,000 m (GM-100)",
            prism: "4,000 – 6,000 m",
            features: "RED-tech EDM, IP66 dust/waterproof, USB flash storage",
            bestFor: "Civil contractors, roadworks & Kenyan survey firms",
            price: "KES 750,000 – 985,000",
            category: "Total Station"
          },
          {
            id: "sokkia-im50",
            name: "Sokkia iM-50 / iM-100",
            type: "Manual Mechanical",
            angle: "1″ / 2″ / 5″",
            reflectorless: "500 m (iM-50) / 1,000 m (iM-100)",
            prism: "4,000 – 6,000 m",
            features: "Coaxial red laser EDM, TSshield, dual-axis comp., IP66",
            bestFor: "Setting out, topo surveys & county engineering teams",
            price: "KES 750,000 – 950,000",
            category: "Total Station"
          },
          {
            id: "hitarget-hts720",
            name: "Hi-Target HTS-521L10 / HTS-720",
            type: "Mechanical / Android Smart",
            angle: "2″",
            reflectorless: "Up to 1,000 m",
            prism: "3,000 – 5,000 m",
            features: "HTS-720 adds 5.5″ Android display, camera stakeout & CAD",
            bestFor: "Cost-effective cadastral & building layout crews",
            price: "KES 350,000 – 420,000",
            category: "Total Station"
          },
          {
            id: "trimble-c5",
            name: "Trimble C5 Mechanical",
            type: "Manual Mechanical",
            angle: "1″ / 2″ / 3″ / 5″",
            reflectorless: "Up to 800 m",
            prism: "Up to 5,000 m",
            features: "Nikon optics, autofocus, Trimble Access onboard, L2P",
            bestFor: "Engineering crews already on Trimble Access",
            price: "KES 1,000,000 – 1,450,000",
            category: "Total Station"
          },
          {
            id: "foif-rts102",
            name: "FOIF RTS102 / Kolida KTS-442UT",
            type: "Manual Mechanical",
            angle: "2″",
            reflectorless: "1,000 m",
            prism: "Up to 5,000 m",
            features: "Bluetooth, SD/USB transfer, fast EDM, rugged keypad",
            bestFor: "Entry-level practices, training labs & subcontract crews",
            price: "KES 350,000 – 400,000",
            category: "Total Station"
          }
        ]
      },
      gps: {
        rows: [
          ["series", "Series / Class"],
          ["gnss", "GNSS Tracking"],
          ["display", "Display & Interface"],
          ["sensors", "Sensors / Comms"],
          ["battery", "Battery / Power"],
          ["bestFor", "Best For"],
          ["price", "Indicative Kenya Price (Excl. VAT)"]
        ],
        models: [
          {
            id: "garmin-etrex10",
            name: "Garmin eTrex 10 / eTrex SE",
            series: "Entry Rugged Handheld",
            gnss: "GPS + GLONASS (SE adds multi-GNSS)",
            display: "2.2″ monochrome sunlight-readable",
            sensors: "IPX7 rugged; SE adds Bluetooth + Garmin Explore",
            battery: "2× AA (~25 hrs / up to 168 hrs SE)",
            bestFor: "Field enumerators, waypoints & basic parcel checks",
            price: "KES 19,800 – 25,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-etrex22x",
            name: "Garmin eTrex 22x",
            series: "Color Mapping Handheld",
            gnss: "GPS + GLONASS",
            display: "2.2″ color sunlight-readable (240×320)",
            sensors: "8 GB internal + microSD, TopoActive maps, IPX7",
            battery: "2× AA (up to 25 hrs)",
            bestFor: "NGO surveys, forestry plots & agricultural mapping",
            price: "KES 22,400 – 28,500",
            category: "Handheld GPS"
          },
          {
            id: "garmin-etrex32x",
            name: "Garmin eTrex 32x",
            series: "Color Mapping + ABC Sensors",
            gnss: "GPS + GLONASS",
            display: "2.2″ color sunlight-readable (240×320)",
            sensors: "3-axis tilt compass + barometric altimeter + 8 GB",
            battery: "2× AA (up to 25 hrs)",
            bestFor: "Conservation, EIA fieldwork & hilly terrain tracking",
            price: "KES 26,000 – 39,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-65s",
            name: "Garmin GPSMAP 65s",
            series: "Multi-Band Survey/GIS Handheld",
            gnss: "Multi-band (L1/L5) + Multi-GNSS (GPS/GLO/GAL/QZSS)",
            display: "2.6″ color transflective, button-operated",
            sensors: "3-axis compass, barometric altimeter, 16 GB, BT",
            battery: "2× AA (up to 16 hrs)",
            bestFor: "Under-canopy forestry, counties & water utility assets",
            price: "KES 46,500 – 58,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-67",
            name: "Garmin GPSMAP 67",
            series: "Pro Multi-Band Long-Endurance",
            gnss: "Multi-band + Multi-GNSS (GPS/GLO/GAL/QZSS/IRNSS)",
            display: "3.0″ color sunlight-readable, rugged buttons",
            sensors: "ABC sensors, Wi-Fi/BT, LED flashlight, MIL-STD-810",
            battery: "Internal Li-Ion (up to 180 hrs GPS mode)",
            bestFor: "Multi-day GIS campaigns & remote corridor reconnaissance",
            price: "KES 80,000 – 83,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-67i",
            name: "Garmin GPSMAP 67i (inReach)",
            series: "Pro Multi-Band + Satellite SOS",
            gnss: "Multi-band + Multi-GNSS",
            display: "3.0″ color sunlight-readable, rugged buttons",
            sensors: "Two-way Iridium inReach SOS & messaging + ABC sensors",
            battery: "Internal Li-Ion (up to 165 hrs w/ inReach tracking)",
            bestFor: "Off-grid northern Kenya, parks & remote EIA teams",
            price: "KES 80,000 – 85,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-montana700",
            name: "Garmin Montana 700",
            series: "Large Touchscreen Field GPS",
            gnss: "GPS + Galileo (+ GLONASS)",
            display: "5.0″ glove-friendly dual-orientation touchscreen",
            sensors: "ABC sensors, 16 GB + microSD, IPX7 / MIL-STD-810",
            battery: "Rechargeable Li-Ion (up to 18 hrs) or AA pack",
            bestFor: "Vehicle-mounted & field map inspection workflows",
            price: "KES 75,000 – 83,000",
            category: "Handheld GPS"
          },
          {
            id: "garmin-montana700i",
            name: "Garmin Montana 700i / 750i",
            series: "Flagship Touchscreen + inReach",
            gnss: "GPS + Galileo (+ GLONASS)",
            display: "5.0″ glove-friendly touchscreen (750i adds 8 MP cam)",
            sensors: "Two-way inReach satellite SOS + messaging + City Nav",
            battery: "Rechargeable Li-Ion (up to 18 hrs GPS mode)",
            bestFor: "Institutional expeditions, wildlife & remote security",
            price: "KES 92,000 – 115,000+",
            category: "Handheld GPS"
          }
        ]
      }
    };

    function populateSelectors(kind) {
      const models = DATA[kind].models;
      [slotA, slotB, slotC].forEach((sel, idx) => {
        sel.innerHTML = models
          .map((m, i) => `<option value="${m.id}" ${i === idx % models.length ? "selected" : ""}>${escapeHtml(m.name)}</option>`)
          .join("");
      });
      renderTable(kind);
    }

    function renderTable(kind) {
      const cfgGroup = DATA[kind];
      const picks = [slotA.value, slotB.value, slotC.value]
        .map((id) => cfgGroup.models.find((m) => m.id === id))
        .filter(Boolean);

      const thead = table.querySelector("thead");
      const tbody = table.querySelector("tbody");
      thead.innerHTML = `<tr><th>Specification</th>${picks.map((m) => `<th class="col-head">${escapeHtml(m.name)}</th>`).join("")}</tr>`;
      tbody.innerHTML =
        cfgGroup.rows
          .map(
            ([key, label]) =>
              `<tr><td class="spec-label">${escapeHtml(label)}</td>${picks
                .map((m) => `<td>${key === "price" ? `<strong>${escapeHtml(m[key])}</strong>` : escapeHtml(m[key])}</td>`)
                .join("")}</tr>`
          )
          .join("") +
        `<tr><td class="spec-label">Action</td>${picks
          .map(
            (m) =>
              `<td><button type="button" class="btn btn-primary btn-sm" data-cmp-quote="${escapeHtml(m.name)}" data-cmp-cat="${escapeHtml(m.category)}" data-cmp-price="${escapeHtml(m.price)}">+ Add to Quote</button></td>`
          )
          .join("")}</tr>`;

      tbody.querySelectorAll("[data-cmp-quote]").forEach((btn) => {
        btn.addEventListener("click", () => {
          addToBasket(btn.dataset.cmpQuote, btn.dataset.cmpCat, btn.dataset.cmpPrice);
        });
      });
    }

    typeSel.addEventListener("change", () => populateSelectors(typeSel.value));
    [slotA, slotB, slotC].forEach((sel) => sel.addEventListener("change", () => renderTable(typeSel.value)));
    populateSelectors(typeSel.value);
  }

  /* ---------- Interactive Drone Scenario Comparison Matrix (drone-hub.html) ---------- */
  function initDroneCompareMatrix() {
    const pillsWrap = document.getElementById("droneScenarioPills");
    const tbody = document.getElementById("droneCompareBody");
    if (!pillsWrap || !tbody) return;

    const pills = Array.from(pillsWrap.querySelectorAll("[data-drone-scenario]"));
    const rows = Array.from(tbody.querySelectorAll("tr[data-scenarios]"));

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const key = pill.dataset.droneScenario || "all";
        pills.forEach((p) => p.classList.toggle("active", p === pill));
        rows.forEach((row) => {
          const tags = (row.dataset.scenarios || "").split(/\s+/);
          const match = key === "all" || tags.includes(key);
          row.style.display = match ? "" : "none";
          row.classList.toggle("gf-row-highlight", key !== "all" && match);
        });
      });
    });
  }

  /* ---------- Generic Filterable Table Pills (Total Stations & Garmin GPS) ---------- */
  function initTablePillFilters() {
    document.querySelectorAll("[data-table-filter-group]").forEach((group) => {
      const targetId = group.getAttribute("data-table-filter-group");
      const tbody = targetId ? document.getElementById(targetId) : null;
      if (!tbody) return;
      const pills = Array.from(group.querySelectorAll("[data-row-filter]"));
      const rows = Array.from(tbody.querySelectorAll("tr[data-row-tags]"));
      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const key = pill.getAttribute("data-row-filter") || "all";
          pills.forEach((p) => p.classList.toggle("active", p === pill));
          rows.forEach((row) => {
            const tags = (row.getAttribute("data-row-tags") || "").split(/\s+/);
            const show = key === "all" || tags.includes(key);
            row.style.display = show ? "" : "none";
          });
        });
      });
    });
  }

  /* ---------- Division-Separated Interactive FAQ Tabs & Search ---------- */
  function initDivisionFaq() {
    document.querySelectorAll("[data-faq-wrap]").forEach((wrap) => {
      const tabs = Array.from(wrap.querySelectorAll("[data-faq-tab]"));
      const searchInput = wrap.querySelector("[data-faq-search]");
      const countEl = wrap.querySelector("[data-faq-count]");
      const emptyEl = wrap.querySelector("[data-faq-empty]");
      const items = Array.from(wrap.querySelectorAll(".accordion-item[data-faq-div]"));
      if (!items.length) return;

      const activeTabEl = wrap.querySelector("[data-faq-tab].active") || tabs[0];
      let activeDiv = activeTabEl ? activeTabEl.getAttribute("data-faq-tab") || "all" : "all";

      function applyFaqFilter(ensureOneOpen) {
        const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
        let visibleItems = [];
        items.forEach((item) => {
          const divs = (item.getAttribute("data-faq-div") || "").split(/\s+/);
          const divMatch = activeDiv === "all" || divs.includes(activeDiv);
          const textMatch = !q || item.textContent.toLowerCase().includes(q);
          const show = divMatch && textMatch;
          item.style.display = show ? "" : "none";
          if (!show) {
            item.classList.remove("open");
            const trig = item.querySelector(".accordion-trigger");
            if (trig) trig.setAttribute("aria-expanded", "false");
          } else {
            visibleItems.push(item);
          }
        });

        if (ensureOneOpen && visibleItems.length && !visibleItems.some((el) => el.classList.contains("open"))) {
          visibleItems[0].classList.add("open");
          const trig = visibleItems[0].querySelector(".accordion-trigger");
          if (trig) trig.setAttribute("aria-expanded", "true");
        }
        if (countEl) {
          countEl.textContent = `Showing ${visibleItems.length} of ${items.length} questions`;
        }
        if (emptyEl) {
          emptyEl.style.display = visibleItems.length ? "none" : "block";
        }
      }

      tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
          activeDiv = tab.getAttribute("data-faq-tab") || "all";
          tabs.forEach((t) => {
            const on = t === tab;
            t.classList.toggle("active", on);
            t.setAttribute("aria-selected", String(on));
          });
          applyFaqFilter(true);
        });
      });

      if (searchInput) {
        searchInput.addEventListener("input", () => applyFaqFilter(false));
      }

      applyFaqFilter(false);
    });
  }

  /* ---------- Transparent Overlay Header Scroll Toggle (Homepage) ---------- */
  function initTransparentHeader() {
    if (!document.body.classList.contains("gf-transparent-nav")) return;
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const vid = document.getElementById("heroBgVideo");
    if (vid && vid.dataset.videoSrc) {
      fetch(vid.dataset.videoSrc, { method: "HEAD" })
        .then((r) => {
          if (!r.ok) {
            vid.remove();
            return;
          }
          vid.src = vid.dataset.videoSrc;
          vid.addEventListener("canplay", () => vid.classList.add("is-ready"), { once: true });
        })
        .catch(() => vid.remove());
    }
  }

  /* ---------- Enterprise Product Detail & Tabbed Spec Sheet Modal (rtk-shop.html) ---------- */
  function initProductSpecModal() {
    const backdrop = document.getElementById("gfProductModal");
    if (!backdrop) return;

    const closeBtn = document.getElementById("gfPdClose");
    const elCrumb = document.getElementById("gfPdCrumb");
    const elImg = document.getElementById("gfPdImg");
    const elImgNote = document.getElementById("gfPdImgNote");
    const elTitle = document.getElementById("gfPdTitle");
    const elSummary = document.getElementById("gfPdSummary");
    const elRateLabel = document.getElementById("gfPdRateLabel");
    const elRateVal = document.getElementById("gfPdRateVal");
    const elQuoteBtn = document.getElementById("gfPdQuoteBtn");
    const elWaBtn = document.getElementById("gfPdWaBtn");
    const elSku = document.getElementById("gfPdSku");
    const elCat = document.getElementById("gfPdCat");
    const elBrand = document.getElementById("gfPdBrand");
    const elSupply = document.getElementById("gfPdSupply");
    const elDescBody = document.getElementById("gfPdDescBody");
    const elSpecTbody = document.getElementById("gfPdSpecTbody");
    const elInBox = document.getElementById("gfPdInBox");
    const elFaq = document.getElementById("gfPdFaq");
    const elRelGrid = document.getElementById("gfPdRelated");
    const tabBtns = Array.from(backdrop.querySelectorAll("[data-pd-tab]"));
    const tabPanels = Array.from(backdrop.querySelectorAll("[data-pd-panel]"));

    const catalogItems = [];

    function makeSku(prefix, name, idx) {
      const slug = name.replace(/[^A-Za-z0-9]+/g, "").toUpperCase().slice(0, 6);
      return `GF-${prefix}-${slug || "EQ"}${String(idx + 1).padStart(2, "0")}`;
    }

    function boxContentsFor(cat) {
      const c = cat.toLowerCase();
      if (c.includes("drone") || c.includes("dock")) {
        return "Aircraft / system unit per quoted configuration, remote controller, intelligent flight battery & charger, spare propellers, protective carry case, manufacturer documentation, and KCAA regulatory onboarding checklist. Exact accessories itemized on official proforma invoice.";
      }
      if (c.includes("total station")) {
        return "Total station main unit, tribrach, rechargeable battery & charger, lens cap & rain cover, plumb/adjustment tool kit, hard padded carrying case, data cable/USB manual, and pre-delivery optical check sheet. Tripods and prisms quoted per bundle.";
      }
      if (c.includes("handheld gps")) {
        return "Garmin handheld GPS unit, USB data/charging cable (or battery compartment cover for AA models), quick-start manual, and VAT-itemized proforma invoice & OEM warranty card.";
      }
      if (c.includes("rtk") || c.includes("gnss")) {
        return "GNSS receiver(s) (standalone rover or Base + Rover per quote), UHF/GNSS antennas, rechargeable batteries & chargers, rugged hard transport case, and orientation documentation. Field controller, tripod, tribrach & carbon pole included in complete box quotes.";
      }
      return "Supplied strictly as itemized in your formal GeoFrontier Precision Africa KES proforma quotation with manufacturer documentation and support guidance.";
    }

    function faqsFor(cat) {
      const c = cat.toLowerCase();
      if (c.includes("drone") || c.includes("dock")) {
        return [
          ["Is KCAA clearance required in Kenya?", "Yes. Importing and flying commercial drones in Kenya requires KCAA import permit, registration, Remote Pilot License (RPL), insurance, and ROC. Autonomous docks require special KCAA BVLOS approval."],
          ["Do you support pilot training & pre-deployment testing?", "Yes. Our Drone Hub provides 5-day and 2-week practical cohorts, RTK/PPK link checks, and airframe QA testing."]
        ];
      }
      if (c.includes("total station")) {
        return [
          ["How often should a total station be calibrated?", "Every 6 to 12 months, after any impact/heavy transit vibration, or ahead of road/engineering tender mobilization."],
          ["Can you issue an official tender proforma & datasheet?", "Yes — add the model to your Quote Basket and request datasheets, angular accuracy variant (1″/2″/3″/5″), and proforma invoice."]
        ];
      }
      if (c.includes("handheld gps")) {
        return [
          ["Is a Garmin handheld suitable for legal cadastral boundaries?", "No. Handheld GPS gives meter-level accuracy (~3–5 m), ideal for scouting, forestry, NGOs & EIA points. Use RTK GNSS or a total station for centimeter cadastral work."],
          ["Do indicative prices include 16% VAT?", "Indicative Kenya market ranges shown typically exclude 16% VAT. Request a proforma quote for confirmed VAT-inclusive and bulk pricing."]
        ];
      }
      return [
        ["What warranty applies?", "Standard OEM warranty is typically 12 months against manufacturing defects (brand-specific terms stated on your proforma quotation)."],
        ["Do you provide Kenya CORS / UHF setup & calibration?", "Yes — we configure NTRIP CORS and UHF radio profiles and issue serial-traceable verification/calibration documentation on request."]
      ];
    }

    // Index all catalog cards and inject a sleek "Specs" button
    document.querySelectorAll(".catalog-card, #drone-fleet .card").forEach((card, idx) => {
      const quoteBtn = card.querySelector("[data-add-quote]");
      const title = (card.querySelector("h3") || {}).textContent?.trim() || "Geospatial Instrument";
      const summary = (card.querySelector(".card-body > p") || {}).textContent?.trim() || "";
      const kicker = (card.querySelector(".card-kicker") || {}).textContent?.trim() || "";
      const imgEl = card.querySelector(".card-media img");
      const priceLabel = (card.querySelector(".price-label") || {}).textContent?.trim() || "Indicative Reference";
      const priceVal = (card.querySelector(".price-value") || {}).textContent?.trim() || (quoteBtn?.dataset.quotePrice || "Official RFQ");
      const category = quoteBtn?.dataset.quoteCategory || card.dataset.category || "Geospatial Hardware";
      const brand = (card.dataset.brand || kicker.split("•")[0] || "GeoFrontier").trim().toUpperCase();
      const bullets = Array.from(card.querySelectorAll(".spec-list li")).map((li) => li.textContent.trim());
      const rows = [
        ["Brand / Manufacturer", brand],
        ["Category", category],
        ["Configuration / Series", kicker || category]
      ];
      bullets.forEach((b, bi) => {
        const parts = b.split(":");
        if (parts.length >= 2 && parts[0].length <= 32) {
          rows.push([parts[0].trim(), parts.slice(1).join(":").trim()]);
        } else {
          rows.push([`Key Specification ${bi + 1}`, b]);
        }
      });
      rows.push(["Reference Price / Supply", `${priceVal} (${priceLabel})`]);
      rows.push(["Support & Warranty", "Standard 12-month OEM defect warranty; local verification & support"]);

      const item = {
        idx,
        sku: makeSku("EQ", title, idx),
        title,
        summary,
        category,
        brand,
        priceLabel,
        priceVal,
        quoteName: quoteBtn?.dataset.addQuote || title,
        img: imgEl ? imgEl.getAttribute("src") : "assets/images/rtk-equipment.jpg",
        imgAlt: imgEl ? imgEl.getAttribute("alt") : title,
        imgNote: priceLabel.toLowerCase().includes("illustrative") || (imgEl?.alt || "").toLowerCase().includes("illustrative")
          ? "Illustrative preview — official OEM product photo ready to update."
          : "Product visual preview — exact kit contents confirmed on proforma quote.",
        bullets,
        rows,
        supply: priceVal.toLowerCase().includes("rfq") ? "Order-to-Import / Official RFQ" : "Available via Proforma / Order"
      };
      const itemIndex = catalogItems.push(item) - 1;

      if (quoteBtn && !card.querySelector(".gf-specs-link-btn")) {
        const specBtn = document.createElement("button");
        specBtn.type = "button";
        specBtn.className = "btn btn-outline btn-sm gf-specs-link-btn";
        specBtn.textContent = "Specs";
        specBtn.addEventListener("click", () => openModal(itemIndex));
        const wrap = document.createElement("div");
        wrap.style.display = "flex";
        wrap.style.gap = "8px";
        wrap.style.alignItems = "center";
        quoteBtn.parentNode.insertBefore(wrap, quoteBtn);
        wrap.appendChild(specBtn);
        wrap.appendChild(quoteBtn);
      }
    });

    // Also enable "Specs" click buttons on directory rows (#more-rtk-models, #kenyaTotalStationsBody, #garminPriceBody)
    [
      { sel: "#more-rtk-models tbody tr", img: "assets/images/real/equip-2.jpg", cat: "RTK GNSS Receiver" },
      { sel: "#kenyaTotalStationsBody tr", img: "assets/images/total-station-precision.jpg", cat: "Total Station" },
      { sel: "#garminPriceBody tr", img: "assets/images/rtk-equipment.jpg", cat: "Handheld GPS" },
      { sel: "#controllers tbody tr", img: "assets/images/drone-hub.jpg", cat: "Remote Controller" },
      { sel: "#droneCompareBody tr", img: "assets/images/drone-heavy-lidar.jpg", cat: "Enterprise Drone" }
    ].forEach((cfg) => {
      const table = document.querySelector(cfg.sel)?.closest("table");
      const headers = table ? Array.from(table.querySelectorAll("thead th")).map((th) => th.textContent.trim()) : [];
      document.querySelectorAll(cfg.sel).forEach((tr) => {
        const tds = Array.from(tr.querySelectorAll("td"));
        const quoteBtn = tr.querySelector("[data-add-quote]");
        if (!tds.length || !quoteBtn) return;
        const title = tds[0].textContent.trim();
        const brand = title.split(/\s+/)[0].toUpperCase();
        const priceVal = tds[tds.length - 2]?.textContent.trim() || quoteBtn.dataset.quotePrice || "Official RFQ";
        const rows = [["Brand", brand], ["Model", title], ["Category", cfg.cat]];
        for (let i = 1; i < tds.length - 1; i++) {
          if (headers[i]) rows.push([headers[i], tds[i].textContent.trim()]);
        }
        rows.push(["Warranty & QA", "Standard OEM terms stated on formal KES proforma; calibration optional"]);
        const customRowImg = tr.dataset.rowImg || cfg.img;
        const hasRealPhoto = Boolean(tr.dataset.rowImg);
        const item = {
          sku: makeSku(cfg.cat.slice(0, 2).toUpperCase(), title, catalogItems.length),
          title,
          summary: `${title} — supplied across Kenya and East Africa via GeoFrontier Precision Africa with formal KES proforma quotation, datasheets, and optional technical orientation or calibration.`,
          category: quoteBtn.dataset.quoteCategory || cfg.cat,
          brand,
          priceLabel: "Indicative Kenya Reference / Supply",
          priceVal,
          quoteName: quoteBtn.dataset.addQuote || title,
          img: customRowImg,
          imgAlt: hasRealPhoto ? `${title} — GeoFrontier Precision Africa real equipment photo` : `${title} (illustrative category preview)`,
          imgNote: hasRealPhoto
            ? "Verified equipment unit photo — exact kit contents & taxes confirmed on formal proforma quote."
            : "Illustrative category preview — official OEM datasheet & unit confirmation included on proforma quote.",
          bullets: rows.slice(3, -1).map(([k, v]) => `${k}: ${v}`),
          rows,
          supply: "Proforma Quote / Order-to-Import"
        };
        const itemIndex = catalogItems.push(item) - 1;
        const nameCell = tds[0];
        nameCell.style.cursor = "pointer";
        nameCell.title = "Click to view description & technical specifications";
        const link = document.createElement("button");
        link.type = "button";
        link.style.cssText = "display:block; margin-top:3px; padding:0; border:none; background:none; color:var(--sky-700); font-size:0.74rem; font-weight:700; cursor:pointer; text-decoration:underline;";
        link.textContent = "View specs & details";
        link.addEventListener("click", () => openModal(itemIndex));
        nameCell.appendChild(link);
      });
    });

    let currentItem = null;

    function setTab(name) {
      tabBtns.forEach((b) => {
        const on = b.dataset.pdTab === name;
        b.classList.toggle("active", on);
        b.setAttribute("aria-selected", String(on));
      });
      tabPanels.forEach((p) => p.classList.toggle("active", p.dataset.pdPanel === name));
    }

    function openModal(index) {
      const it = catalogItems[index];
      if (!it) return;
      currentItem = it;
      elCrumb.innerHTML = `Home &rsaquo; RTK &amp; Tools Shop &rsaquo; ${escapeHtml(it.category)} &rsaquo; <strong>${escapeHtml(it.title)}</strong>`;
      elImg.src = it.img;
      elImg.alt = it.imgAlt;
      elImgNote.textContent = it.imgNote;
      elTitle.textContent = it.title;
      elSummary.textContent = it.summary;
      elRateLabel.textContent = it.priceLabel;
      elRateVal.textContent = it.priceVal;
      elSku.textContent = it.sku;
      elCat.textContent = it.category;
      elBrand.textContent = it.brand;
      elSupply.textContent = it.supply;

      if (elWaBtn) {
        const msg = encodeURIComponent(`Hello GeoFrontier Precision Africa, I'd like a formal quotation and datasheet for: ${it.title} (${it.priceVal}).`);
        elWaBtn.href = `https://wa.me/${(window.GEOFRONTIER_CONFIG && window.GEOFRONTIER_CONFIG.whatsappNumber) || "254715789681"}?text=${msg}`;
      }

      elDescBody.innerHTML = `<p>${escapeHtml(it.summary)}</p>` +
        (it.bullets.length ? `<ul class="gf-uav-bullets">${it.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : "");

      elSpecTbody.innerHTML = it.rows
        .map(([k, v]) => `<tr><th scope="row">${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
        .join("");

      elInBox.textContent = boxContentsFor(it.category);
      elFaq.innerHTML = faqsFor(it.category)
        .map(([q, a], i) => `<details${i === 0 ? " open" : ""}><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`)
        .join("");

      const related = catalogItems
        .map((c, i) => ({ c, i }))
        .filter(({ c, i }) => i !== index && c.category === it.category)
        .slice(0, 4);
      elRelGrid.innerHTML = related
        .map(
          ({ c, i }) =>
            `<button type="button" class="gf-pd-rel-card" data-open-rel="${i}"><img src="${escapeHtml(c.img)}" alt="${escapeHtml(c.title)}" loading="lazy" /><strong>${escapeHtml(c.title)}</strong><span>${escapeHtml(c.priceVal)}</span></button>`
        )
        .join("");
      elRelGrid.querySelectorAll("[data-open-rel]").forEach((btn) => {
        btn.addEventListener("click", () => {
          openModal(Number(btn.dataset.openRel));
          backdrop.scrollTop = 0;
        });
      });

      setTab("specs");
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      backdrop.scrollTop = 0;
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    tabBtns.forEach((b) => b.addEventListener("click", () => setTab(b.dataset.pdTab)));
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    if (elQuoteBtn) {
      elQuoteBtn.addEventListener("click", () => {
        if (!currentItem) return;
        addToBasket(currentItem.quoteName, currentItem.category, currentItem.priceVal);
        closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal();
    });
  }

  /* ---------- Interactive Equipment Picture Gallery & Lightbox (All 22 Real Photos) ---------- */
  function initEquipmentGallery() {
    const galleries = document.querySelectorAll("[data-gf-gallery]");
    if (!galleries.length) return;

    let lb = document.getElementById("gfGalleryLightbox");
    if (!lb) {
      lb = document.createElement("div");
      lb.id = "gfGalleryLightbox";
      lb.className = "gf-lb-backdrop";
      lb.setAttribute("role", "dialog");
      lb.setAttribute("aria-modal", "true");
      lb.setAttribute("aria-hidden", "true");
      lb.setAttribute("aria-labelledby", "gfLbTitle");
      lb.innerHTML = `
        <div class="gf-lb-dialog">
          <button type="button" class="gf-lb-close" id="gfLbClose" aria-label="Close photo preview">&times;</button>
          <div class="gf-lb-stage">
            <button type="button" class="gf-lb-nav gf-lb-prev" id="gfLbPrev" aria-label="Previous equipment photo">&#8249;</button>
            <img id="gfLbImg" src="" alt="" />
            <button type="button" class="gf-lb-nav gf-lb-next" id="gfLbNext" aria-label="Next equipment photo">&#8250;</button>
            <span class="gf-lb-counter" id="gfLbCounter">1 / 22</span>
          </div>
          <div class="gf-lb-info">
            <span class="gf-gallery-brand" id="gfLbBrand"></span>
            <h3 id="gfLbTitle" style="font-family:var(--font-display); font-size:1.25rem; margin:4px 0 8px; color:var(--ink-primary);"></h3>
            <p id="gfLbDesc" style="font-size:0.9rem; color:var(--ink-secondary); margin:0 0 10px; line-height:1.55;"></p>
            <div class="gf-lb-price-box">
              <small id="gfLbPriceLabel">Indicative Kenya Market Price</small>
              <strong id="gfLbPrice"></strong>
            </div>
            <h4 style="font-size:0.8rem; text-transform:uppercase; letter-spacing:0.06em; color:var(--sky-700); margin:0 0 8px;">Key Technical Specifications</h4>
            <ul class="gf-gallery-specs" id="gfLbSpecs" style="margin-bottom:16px;"></ul>
            <div style="margin-top:auto; display:flex; flex-wrap:wrap; gap:8px;">
              <button type="button" class="btn btn-primary btn-sm" id="gfLbQuoteBtn" style="flex:1;">+ Add to Quote Basket</button>
              <a href="https://wa.me/254715789681" target="_blank" rel="noopener noreferrer" class="btn btn-green btn-sm" id="gfLbWaBtn">WhatsApp Inquiry</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(lb);
    }

    const lbImg = document.getElementById("gfLbImg");
    const lbBrand = document.getElementById("gfLbBrand");
    const lbTitle = document.getElementById("gfLbTitle");
    const lbDesc = document.getElementById("gfLbDesc");
    const lbPriceLabel = document.getElementById("gfLbPriceLabel");
    const lbPrice = document.getElementById("gfLbPrice");
    const lbSpecs = document.getElementById("gfLbSpecs");
    const lbCounter = document.getElementById("gfLbCounter");
    const lbQuoteBtn = document.getElementById("gfLbQuoteBtn");
    const lbWaBtn = document.getElementById("gfLbWaBtn");
    const lbClose = document.getElementById("gfLbClose");
    const lbPrev = document.getElementById("gfLbPrev");
    const lbNext = document.getElementById("gfLbNext");

    let activeCards = [];
    let currentIdx = 0;

    function extractCardData(card) {
      const img = card.querySelector(".gf-gallery-media img");
      const brand = (card.querySelector(".gf-gallery-brand") || {}).textContent?.trim() || "GeoFrontier Equipment";
      const title = (card.querySelector("h3") || {}).textContent?.trim() || "Geospatial Hardware";
      const desc = (card.querySelector(".gf-gallery-desc") || {}).textContent?.trim() || "";
      const priceLabel = (card.querySelector(".gf-gallery-price small") || {}).textContent?.trim() || "Indicative Kenya Market Price";
      const price = (card.querySelector(".gf-gallery-price strong") || {}).textContent?.trim() || "Request Quote";
      const specs = Array.from(card.querySelectorAll(".gf-gallery-specs li")).map((li) => li.textContent.trim());
      const qBtn = card.querySelector("[data-add-quote]");
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") : title,
        brand,
        title,
        desc,
        priceLabel,
        price,
        specs,
        quoteName: qBtn?.dataset.addQuote || title,
        quoteCat: qBtn?.dataset.quoteCategory || "Geospatial Hardware",
        quotePrice: qBtn?.dataset.quotePrice || price
      };
    }

    function showLightbox(idx) {
      if (!activeCards.length) return;
      currentIdx = (idx + activeCards.length) % activeCards.length;
      const d = extractCardData(activeCards[currentIdx]);
      lbImg.src = d.src;
      lbImg.alt = d.alt;
      lbBrand.textContent = d.brand;
      lbTitle.textContent = d.title;
      lbDesc.textContent = d.desc;
      lbPriceLabel.textContent = d.priceLabel;
      lbPrice.textContent = d.price;
      lbSpecs.innerHTML = d.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("");
      lbCounter.textContent = `${currentIdx + 1} / ${activeCards.length}`;
      lbQuoteBtn.dataset.lbName = d.quoteName;
      lbQuoteBtn.dataset.lbCat = d.quoteCat;
      lbQuoteBtn.dataset.lbPrice = d.quotePrice;
      const msg = encodeURIComponent(`Hello GeoFrontier Precision Africa, I saw "${d.title}" (${d.price}) in your Equipment Picture Gallery and would like a formal KES proforma quote.`);
      lbWaBtn.href = `https://wa.me/${cfg.whatsappNumber}?text=${msg}`;

      lb.classList.add("open");
      lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      lb.classList.remove("open");
      lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    lbClose.addEventListener("click", closeLightbox);
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
    lbPrev.addEventListener("click", () => showLightbox(currentIdx - 1));
    lbNext.addEventListener("click", () => showLightbox(currentIdx + 1));
    lbQuoteBtn.addEventListener("click", () => {
      addToBasket(lbQuoteBtn.dataset.lbName, lbQuoteBtn.dataset.lbCat, lbQuoteBtn.dataset.lbPrice);
      closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showLightbox(currentIdx - 1);
      if (e.key === "ArrowRight") showLightbox(currentIdx + 1);
    });

    galleries.forEach((section) => {
      const pills = Array.from(section.querySelectorAll(".gf-gallery-pill[data-gallery-filter]"));
      const cards = Array.from(section.querySelectorAll(".gf-gallery-card"));
      const countEl = section.querySelector("[data-gallery-count]");

      function getVisibleCards() {
        return cards.filter((c) => c.style.display !== "none");
      }

      pills.forEach((pill) => {
        pill.addEventListener("click", () => {
          const filter = pill.dataset.galleryFilter || "all";
          pills.forEach((p) => {
            const on = p === pill;
            p.classList.toggle("active", on);
            p.setAttribute("aria-pressed", String(on));
          });
          let shown = 0;
          cards.forEach((card) => {
            const tags = (card.dataset.galleryCat || "").split(/\s+/);
            const show = filter === "all" || tags.includes(filter);
            card.style.display = show ? "" : "none";
            if (show) shown++;
          });
          if (countEl) {
            countEl.textContent = `Showing ${shown} of ${cards.length} photos`;
          }
        });
      });

      cards.forEach((card) => {
        const media = card.querySelector(".gf-gallery-media");
        const viewBtn = card.querySelector("[data-gallery-view]");
        const openThis = () => {
          activeCards = getVisibleCards();
          const idx = activeCards.indexOf(card);
          showLightbox(idx >= 0 ? idx : 0);
        };
        if (media) media.addEventListener("click", openThis);
        if (viewBtn) viewBtn.addEventListener("click", openThis);
      });
    });
  }

  initTransparentHeader();
  initHeroShowcase();
  initProductSpecModal();
  initEquipmentGallery();
  initCatalogSlider();
  initDynamicMetricsAndMap();
  initCaseStudies();
  initKesEstimator();
  initSpecComparator();
  initDroneCompareMatrix();
  initTablePillFilters();
  initDivisionFaq();

  /* ---------- Accessible Executive Profile Modal ---------- */
  const closeAllModals = () => {
    document.querySelectorAll(".exec-modal-backdrop").forEach((modal) => {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      modal.hidden = true;
    });
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-open-modal");
      const modal = targetId ? document.getElementById(targetId) : null;
      if (!modal) return;
      modal.hidden = false;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".exec-modal-backdrop").forEach((backdropEl) => {
    backdropEl.addEventListener("click", (e) => {
      if (e.target === backdropEl) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      navItems.forEach((n) => n.classList.remove("open"));
      closeQuoteDrawer();
      closeMobileNav();
      closeAllModals();
    }
  });
})();


/* Dynamic animated backdrop switching on RTK Shop */
(function initDynamicShopBackdrop() {
  if (!document.body.classList.contains("gf-page-shop")) return;
  const hero = document.querySelector(".page-hero");
  if (!hero) return;
  const bgMap = {
    all: "assets/images/gallery/geofrontier-surveying-equipment-lineup-hero.jpg",
    rtk: "assets/images/gallery/foif-a90-dual-yellow-hard-cases.jpg",
    "total-stations": "assets/images/total-station-robotic.jpg",
    "total-station": "assets/images/total-station-robotic.jpg",
    "levels-controllers": "assets/images/gallery/dsz1-a-automatic-optical-level.jpg",
    gps: "assets/images/hero-geospatial.jpg",
    handheld: "assets/images/hero-geospatial.jpg",
    controllers: "assets/images/gallery/rugged-android-survey-field-controller.jpg",
    spares: "assets/images/gallery/stonex-s9ii-yellow-hard-case-kit.jpg",
    accessories: "assets/images/gallery/stonex-s9ii-yellow-hard-case-kit.jpg",
    software: "assets/images/digital-water-utility.jpg",
    calibration: "assets/images/calibration-lab-real.jpg"
  };
  document.querySelectorAll("[data-filter], .filter-pill, .gf-shop-jump a").forEach((el) => {
    el.addEventListener("click", () => {
      const key = (el.getAttribute("data-filter") || el.getAttribute("href") || el.textContent || "").toLowerCase();
      for (const [k, img] of Object.entries(bgMap)) {
        if (key.includes(k)) {
          hero.style.setProperty("--gf-hero-photo", `url('../images/${img.replace("assets/images/", "")}')`);
          break;
        }
      }
    });
  });
})();
