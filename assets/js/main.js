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
        "We supply bench-checked GNSS/RTK receivers (SOUTH Galaxy G7, G1 Plus, CHCNAV i83, Hi-Target V200, Trimble R980, Leica GS18 T), robotic and mechanical Total Stations (SOUTH NTS-362R6L, Leica TS07), enterprise mapping drones, and genuine OEM batteries, poles, and spare parts across Kenya and East Africa.",
      pricing: "SOUTH G1 Plus Complete Box KES 698,000 | G7 IMU Box KES 948,000 | Standalone Rover KES 363,000 | Total Stations from KES 448,000 | OEM spares from KES 5,500.",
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
      pricing: "DJI Matrice 4E from KES 678,000 | Enterprise RTK UAV Fleets on Quote | Pilot & UAV Mapping Cohorts from KES 45,000.",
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
      pricing: "5-Day Intensive Tracks from KES 25,000–45,000 | 2-Week Executive & Institutional Custom Cohorts on Proposal.",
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
        "Which Division 07 specialist area would you like clarification or a customized proposal/RFP on?",
      subChips: [
        { label: "Climate Risk Assessment Proposal", action: "proposal", topic: "Climate Change Risk Assessment & Adaptation Planning Proposal" },
        { label: "NEMA EIA / ESIA or Audit", query: "Tell me about NEMA EIA, ESIA, SEA and Environmental Audit compliance" },
        { label: "Digital Water Utility GIS (NRW/DMA)", query: "Tell me about Digital Water Utility Informatics, PostGIS and NRW analytics" },
        { label: "Carbon Markets, REDD+ & ESG", query: "Tell me about GHG inventories, Kenya Carbon Markets 2024 and ESG advisory" },
        { label: "Request EIA / ESIA / Water RFP Proposal", action: "proposal", topic: "Division 07 EIA/ESIA, NEMA Audit & Digital Water Utility Proposal" }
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

  /* ---------- Interactive Catalog Filter Pills ---------- */
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSelector = group.dataset.filterGroup;
    const pills = group.querySelectorAll(".filter-pill");
    const cards = document.querySelectorAll(targetSelector);

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        const filterVal = pill.dataset.filter;

        cards.forEach((card) => {
          const cats = (card.dataset.category || "").split(" ");
          const brand = (card.dataset.brand || "").toLowerCase();
          const show =
            filterVal === "all" ||
            cats.includes(filterVal) ||
            brand === filterVal.toLowerCase();
          card.style.display = show ? "" : "none";
        });
      });
    });

    const urlBrand = new URLSearchParams(window.location.search).get("brand");
    if (urlBrand) {
      const targetBrand = urlBrand.toLowerCase();
      let matched = 0;
      cards.forEach((card) => {
        const brand = (card.dataset.brand || "").toLowerCase();
        const show = brand === targetBrand;
        if (show) matched++;
        card.style.display = show ? "" : "none";
      });
      if (matched > 0) {
        pills.forEach((p) => p.classList.remove("active"));
        showToast(`Showing ${urlBrand.toUpperCase()} equipment | click "All Equipment" to reset`);
      }
    }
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

    // Add a compact direct Call GeoFrontier pill neatly beside Client Desk
    if (!document.getElementById("gfCallFab")) {
      const callFab = document.createElement("a");
      callFab.id = "gfCallFab";
      callFab.className = "gf-call-fab";
      callFab.href = cfg.phone1Href || "tel:+254715789681";
      callFab.setAttribute("aria-label", "Call GeoFrontier Precision Africa at " + (cfg.phone1Display || "+254 715 789 681"));
      callFab.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        <span>Call Us</span>
      `;
      document.body.appendChild(callFab);
    }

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
          "Here is our complete <strong>2026 Equipment, Spares &amp; Services Price Catalog (PDF)</strong> covering RTK GNSS receivers, Total Stations, Enterprise Drones, Calibration Lab, all 11 GIS Academy tracks, Water Utility Informatics, and Division 07 NEMA EIA/ESIA pricing:",
          {
            links: [
              { label: "Download 2026 Price Catalog (PDF) ↓", href: "GeoFrontier-Precision-Africa-Catalog-2026.pdf?v=20261207", external: true },
              { label: "Open RTK & Tools Shop →", href: "rtk-shop.html" }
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
      if (/\b(rtk|gnss|south|galaxy|g7|trimble|leica|chcnav|hi-target|total station|rover|base station|spare|battery|buy|shop|equipment|division\s*1|div\s*1)\b/i.test(q)) {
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
          "<strong>Climate Change Risk Assessments &amp; Adaptation Planning (Division 07)</strong><br/>Handled by our <strong>NEMA-Registered Lead Environmental &amp; Climate Risk Experts</strong>, we deliver drought, flood, and high-wind hazard reviews, climate downscaling, Climate Lens Assessments, infrastructure vulnerability mapping, and adaptation funding frameworks across Kenya and East Africa.<br/>Would you like me to generate an <strong>automated Climate Risk Assessment proposal request</strong> now?",
          {
            links: [{ label: "View Division 07 Page →", href: "climate-environmental.html" }],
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
          "<strong>Digital Water &amp; Water Utility Informatics (Division 07)</strong><br/>We deploy low-bandwidth serverless <strong>PostGIS + Mapbox Vector Tile (MVT) / MapLibre GL</strong> water utility platforms, RTK/QField field asset capture, DMA &amp; Non-Revenue Water (NRW) analytics, and EDAMS/LIMS billing linkage.<br/>Would you like a tailored utility informatics proposal or live demo?",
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
          "<strong>GHG Emissions, REDD+, Carbon Markets &amp; Corporate ESG (Division 07)</strong><br/>We deliver Scope 1–3 GHG inventories, satellite + drone REDD+ MRV verification, advisory aligned with Kenya's <strong>Climate Change (Carbon Markets) Regulations (2024)</strong>, 2050 Net-Zero pathways, and TCFD / IFRS S2 reporting.",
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
        icon: divIcons.rtk,
        kicker: "Survey Technologies",
        badge: "In Stock • Bench-Checked in Nairobi",
        img: "assets/images/real/equip-5.jpg",
        title: "RTK GNSS Boxes, Total Stations & OEM Spares",
        desc: "Direct import of SOUTH Galaxy G7, CHCNAV i83, Hi-Target V200, Trimble R980, Leica GS18 T, Total Stations, tripods, carbon poles, prisms & genuine OEM batteries.",
        rate: "Complete RTK Box from KES 698,000",
        href: "rtk-shop.html",
        cta: "Explore RTK & Shop →"
      },
      {
        icon: divIcons.lab,
        kicker: "Calibration & Repairs Lab",
        badge: "24–48 Hr Nairobi Lab Turnaround",
        img: "assets/images/calibration-lab-real.jpg",
        title: "Accredited Calibration, Collimation & OEM Repairs",
        desc: "Formal accredited calibration with traceable certificates alongside in-house verification, IMU tilt alignment, UHF tuning, Total Station collimation & annual fleet contracts.",
        rate: "RTK Calibration KES 14,000 / Unit",
        href: "calibration.html",
        cta: "Book Calibration Lab →"
      },
      {
        icon: divIcons.drone,
        kicker: "Enterprise Drone Hub",
        badge: "KCAA-Aligned Pilot Training & UAV QA",
        img: "assets/images/drone-hub.jpg",
        title: "Enterprise Mapping Drones & Commercial Pilot Cohorts",
        desc: "DJI Matrice 4E RTK, Mavic 3 Multispectral, Matrice 350/400 LiDAR & WingtraOne VTOL supply, airframe flight QA, gimbal calibration & 5-day / 2-week pilot training.",
        rate: "DJI Matrice 4E RTK — KES 678,000",
        href: "drone-hub.html",
        cta: "Enter Drone Hub →"
      },
      {
        icon: divIcons.academy,
        kicker: "GeoFrontier GIS Academy",
        badge: "11 Practical 5-Day & 2-Week Tracks",
        img: "assets/images/gis-training.jpg",
        title: "Advanced GIS, Remote Sensing & Geospatial AI Training",
        desc: "Hands-on Nairobi lab, hybrid & onsite cohorts in QGIS, ArcGIS Pro, PostGIS/Python, Google Earth Engine, UAV Photogrammetry, Water GIS & Track 11 EIA Climate GIS.",
        rate: "5-Day Intensive KES 25,000 – 45,000",
        href: "training.html",
        cta: "View 11 Academy Tracks →"
      },
      {
        icon: divIcons.gis,
        kicker: "Enterprise & Water GIS",
        badge: "Serverless PostGIS & Mapbox Vector Tiles",
        img: "assets/images/digital-water-utility.jpg",
        title: "Enterprise GIS, LIMS/EDAMS & Digital Water Utility GIS",
        desc: "Moving utilities and counties from static maps to live spatial intelligence—low-bandwidth PostGIS/MVT pipe networks, DMA/NRW leak analytics & municipal spatial plans.",
        rate: "Custom Utility & County Proposals",
        href: "climate-environmental.html#water-informatics",
        cta: "Explore Digital Water GIS →"
      },
      {
        icon: divIcons.lidar,
        kicker: "UAV Corridor Mapping & LiDAR",
        badge: "Roads, 100+ Acre Farms & Forest Surveys",
        img: "assets/images/robotic-corridor-field.jpg",
        title: "Robotic Surveying, Corridor Mapping & Aerial LiDAR",
        desc: "Centimeter-accuracy highway, pipeline, Victory Farms (100+ acres Homa Hills) & KFS forest mapping—delivering orthomosaics, DSM/DTM contours & mine volumetrics.",
        rate: "UAV Survey Missions from KES 150,000",
        href: "drone-hub.html#sample-drone-data",
        cta: "View Mapping Outputs →"
      },
      {
        icon: divIcons.eia,
        kicker: "NEMA EIA, ESIA & Climate Risk",
        badge: "NEMA-Registered Lead Experts (EMCA)",
        img: "assets/images/eia-nema-field.jpg",
        title: "Environmental Due Diligence, Climate Adaptation & ESG",
        desc: "Full-cycle EIA/ESIA, SEA & Environmental Audits, multi-hazard Climate Change Risk Assessments, GHG/REDD+, Kenya Carbon Markets (2024 Regs) & TCFD/IFRS S2 advisory.",
        rate: "Project Briefs from KES 120,000",
        href: "climate-environmental.html",
        cta: "Explore EIA & Climate →"
      }
    ];

    const bgSlides = hero.querySelectorAll(".hero-bg-slide");
    const tabs = hero.querySelectorAll(".hero-div-tab");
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

    let current = 0;
    let paused = false;
    let hoverPaused = false;
    let timer = null;
    const INTERVAL_MS = 5500;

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

      if (elKicker) elKicker.innerHTML = s.icon + "<span>" + s.kicker + "</span>";
      if (elBadge) elBadge.textContent = s.badge;
      if (elImg) {
        elImg.src = s.img;
        elImg.alt = s.title;
      }
      if (elTitle) elTitle.textContent = s.title;
      if (elDesc) elDesc.textContent = s.desc;
      if (elRate) elRate.textContent = s.rate;
      if (elLink) {
        elLink.href = s.href;
        elLink.textContent = s.cta;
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
      if (elDesc) elDesc.innerHTML = `<strong>What We Did:</strong> ${escapeHtml(data.desc)}`;
      if (elDelivery) elDelivery.innerHTML = `<strong>How We Delivered It:</strong> ${escapeHtml(data.delivery)}`;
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

  /* ---------- Interactive Technical GIS Web Map Sandbox (#gis-webmap-lab) ---------- */
  function initGisWebMapLab() {
    const mapEl = document.getElementById("gfWebMapLab");
    if (!mapEl || typeof window.L === "undefined") return;
    const L = window.L;

    const wgsEl = document.getElementById("gfwmWgsReadout");
    const utmEl = document.getElementById("gfwmUtmReadout");
    const zoomEl = document.getElementById("gfwmZoomReadout");
    const inspectorBody = document.getElementById("gfwmInspectorBody");
    const activeCountEl = document.getElementById("gfwmActiveCount");
    const opacityRange = document.getElementById("gfwmOpacityRange");
    const opacityVal = document.getElementById("gfwmOpacityVal");
    const toggleAllBtn = document.getElementById("gfwmToggleAllBtn");
    const measureBtn = document.getElementById("gfwmMeasureBtn");
    const clearMeasureBtn = document.getElementById("gfwmClearMeasureBtn");
    const measurePill = document.getElementById("gfwmMeasurePill");
    const fitAllBtn = document.getElementById("gfwmFitAllBtn");

    function latLngToUtm37(lat, lon) {
      const a = 6378137.0;
      const e2 = 0.00669437999014;
      const k0 = 0.9996;
      const zone = Math.floor((lon + 180) / 6) + 1;
      const lon0 = ((zone - 1) * 6 - 180 + 3) * (Math.PI / 180);
      const phi = lat * (Math.PI / 180);
      const lam = lon * (Math.PI / 180);
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const tanP = Math.tan(phi);
      const ep2 = e2 / (1 - e2);
      const N = a / Math.sqrt(1 - e2 * sinP * sinP);
      const T = tanP * tanP;
      const C = ep2 * cosP * cosP;
      const A = cosP * (lam - lon0);
      const M = a * (
        (1 - e2 / 4 - (3 * e2 * e2) / 64 - (5 * e2 * e2 * e2) / 256) * phi -
        ((3 * e2) / 8 + (3 * e2 * e2) / 32 + (45 * e2 * e2 * e2) / 1024) * Math.sin(2 * phi) +
        ((15 * e2 * e2) / 256 + (45 * e2 * e2 * e2) / 1024) * Math.sin(4 * phi) -
        ((35 * e2 * e2 * e2) / 3072) * Math.sin(6 * phi)
      );
      const easting = k0 * N * (A + ((1 - T + C) * Math.pow(A, 3)) / 6 + ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5)) / 120) + 500000;
      let northing = k0 * (M + N * tanP * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4)) / 24 + ((61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6)) / 720));
      const hemi = lat < 0 ? "S" : "N";
      if (lat < 0) northing += 10000000;
      return `UTM ${zone}${hemi}: ${Math.round(easting).toLocaleString()} E, ${Math.round(northing).toLocaleString()} N`;
    }

    function fmtWgs(lat, lon) {
      return `WGS84: ${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lon).toFixed(4)}° ${lon >= 0 ? "E" : "W"}`;
    }

    const wmMap = L.map(mapEl, {
      center: [-1.252, 36.792],
      zoom: 12,
      minZoom: 9,
      maxZoom: 18,
      scrollWheelZoom: false
    });

    const basemaps = {
      satellite: L.layerGroup([
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18,
          attribution: "Imagery &copy; Esri, Maxar"
        }),
        L.tileLayer("https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 18,
          attribution: "Labels &copy; Esri"
        })
      ]),
      osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap contributors"
      }),
      light: L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 18,
        attribution: "&copy; OpenStreetMap &copy; CARTO"
      })
    };
    basemaps.satellite.addTo(wmMap);

    let currentOpacity = 0.85;
    const styledItems = [];

    function registerStyle(layer, baseStroke, baseFill) {
      styledItems.push({ layer, baseStroke, baseFill });
      return layer;
    }

    function showAttributes(layerLabel, title, summary, attrs) {
      if (!inspectorBody) return;
      const kvHtml = attrs
        .map(([k, v]) => `<div><span>${escapeHtml(k)}</span><strong>${escapeHtml(v)}</strong></div>`)
        .join("");
      inspectorBody.innerHTML =
        `<span class="gfwm-inspector-sub">${escapeHtml(layerLabel)}</span>` +
        `<h4 class="gfwm-inspector-title">${escapeHtml(title)}</h4>` +
        `<p class="gfwm-inspector-empty" style="margin-bottom:8px;">${escapeHtml(summary)}</p>` +
        `<div class="gfwm-kv-grid">${kvHtml}</div>`;
    }

    function bindDemoFeature(leafletLayer, layerLabel, title, summary, attrs) {
      leafletLayer.bindPopup(
        `<div class="gfwm-popup">` +
          `<span class="gfwm-pop-kicker">${escapeHtml(layerLabel)} &bull; Sample</span>` +
          `<h5>${escapeHtml(title)}</h5>` +
          `<p>${escapeHtml(summary)}</p>` +
        `</div>`,
        { maxWidth: 250 }
      );
      leafletLayer.on("click", (ev) => {
        if (measuring) return;
        L.DomEvent.stopPropagation(ev);
        showAttributes(layerLabel, title, summary, attrs);
      });
      return leafletLayer;
    }

    /* Layer 1: UAV Corridor & Photogrammetry Grid (Illustrative Demo) */
    const uavGroup = L.featureGroup();
    const uavAoiCoords = [
      [-1.2095, 36.7270],
      [-1.2055, 36.7330],
      [-1.2205, 36.7625],
      [-1.2268, 36.7582]
    ];
    bindDemoFeature(
      registerStyle(
        L.polygon(uavAoiCoords, { color: "#10b981", weight: 2.2, fillColor: "#10b981", fillOpacity: 0.18, opacity: 0.9 }),
        0.9, 0.18
      ),
      "UAV Corridor Demo",
      "Sample RTK Photogrammetry AOI",
      "3.8 km corridor mapping footprint demonstrating DJI Matrice 4E / M350 RTK flight planning at 100 m AGL.",
      [["Corridor Length", "3.82 km"], ["Target GSD", "2.6 cm/px"], ["Overlap", "80% F / 75% S"], ["Deliverables", "COG / DSM / DXF"]]
    ).addTo(uavGroup);

    const corridorCenter = [
      [-1.2075, 36.7300],
      [-1.2122, 36.7392],
      [-1.2169, 36.7484],
      [-1.2236, 36.7604]
    ];
    bindDemoFeature(
      registerStyle(
        L.polyline(corridorCenter, { color: "#34d399", weight: 3.5, opacity: 0.95 }),
        0.95, 0
      ),
      "UAV Corridor Demo",
      "Centerline Alignment (CH 0+000 – 3+820)",
      "Synthetic engineering alignment polyline illustrating strip orthomosaic and cross-section extraction.",
      [["Chainage", "0+000 to 3+820"], ["Cross-Sections", "Every 25 m"], ["Contours", "0.5 m DTM"], ["Vertical RMSE", "±2.8 cm (sample)"]]
    ).addTo(uavGroup);

    // Sample autonomous cross-grid flightlines
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      const latA = -1.2095 + (-1.2268 - -1.2095) * t;
      const lonA = 36.7270 + (36.7582 - 36.7270) * t;
      const latB = -1.2055 + (-1.2205 - -1.2055) * t;
      const lonB = 36.7330 + (36.7625 - 36.7330) * t;
      registerStyle(
        L.polyline([[latA, lonA], [latB, lonB]], { color: "#6ee7b7", weight: 1.3, dashArray: "5 5", opacity: 0.72 }),
        0.72, 0
      ).addTo(uavGroup);
    }

    const gcps = [
      { id: "GCP-01", coords: [-1.2078, 36.7296], rmse: "1.4 cm H / 2.2 cm V", elev: "1,812.4 m" },
      { id: "GCP-02", coords: [-1.2089, 36.7385], rmse: "1.6 cm H / 2.5 cm V", elev: "1,796.8 m" },
      { id: "GCP-03", coords: [-1.2148, 36.7368], rmse: "1.5 cm H / 2.3 cm V", elev: "1,788.1 m" },
      { id: "GCP-04", coords: [-1.2142, 36.7486], rmse: "1.9 cm H / 2.9 cm V", elev: "1,769.3 m" },
      { id: "GCP-05", coords: [-1.2208, 36.7501], rmse: "1.7 cm H / 2.6 cm V", elev: "1,754.0 m" },
      { id: "GCP-06", coords: [-1.2238, 36.7601], rmse: "1.5 cm H / 2.4 cm V", elev: "1,739.6 m" }
    ];
    gcps.forEach((g) => {
      bindDemoFeature(
        registerStyle(
          L.circleMarker(g.coords, { radius: 6, fillColor: "#10b981", color: "#ffffff", weight: 2, fillOpacity: 0.95, opacity: 1 }),
          1, 0.95
        ),
        "UAV Corridor Demo",
        `Ground Control Point ${g.id}`,
        "Sample static/RTK ground control target tying aerial photogrammetry to UTM 37S / Arc1960.",
        [["Point ID", g.id], ["Sample Elev.", g.elev], ["Check RMSE", g.rmse], ["Sensor", "Dual-Freq RTK"]]
      ).bindTooltip(g.id, { direction: "top", offset: [0, -6] }).addTo(uavGroup);
    });

    /* Layer 2: Digital Water Utility DMA / NRW Network (Illustrative Demo) */
    const waterGroup = L.featureGroup();
    bindDemoFeature(
      registerStyle(
        L.polygon([
          [-1.2595, 36.7830], [-1.2588, 36.7985], [-1.2712, 36.7980], [-1.2718, 36.7825]
        ], { color: "#38bdf8", weight: 1.8, dashArray: "6 4", fillColor: "#0284c7", fillOpacity: 0.14, opacity: 0.85 }),
        0.85, 0.14
      ),
      "Water Utility Demo",
      "DMA-01 West Zone (Sample)",
      "District Metered Area boundary illustrating serverless PostGIS + Mapbox Vector Tile utility zoning.",
      [["Zone Code", "DMA-01 (Demo)"], ["Pipe Length", "14.6 km (sample)"], ["Connections", "1,420 (sample)"], ["Stack", "PostGIS + MVT"]]
    ).addTo(waterGroup);

    bindDemoFeature(
      registerStyle(
        L.polygon([
          [-1.2588, 36.7985], [-1.2582, 36.8125], [-1.2710, 36.8120], [-1.2712, 36.7980]
        ], { color: "#0ea5e9", weight: 1.8, dashArray: "6 4", fillColor: "#38bdf8", fillOpacity: 0.12, opacity: 0.85 }),
        0.85, 0.12
      ),
      "Water Utility Demo",
      "DMA-02 Central Zone (Sample)",
      "Adjacent pressure-managed utility zone supporting NRW water balance and EDAMS billing linkage.",
      [["Zone Code", "DMA-02 (Demo)"], ["Pipe Length", "11.2 km (sample)"], ["Connections", "1,180 (sample)"], ["Linkage", "EDAMS / QField"]]
    ).addTo(waterGroup);

    // DN200 Trunk Main
    bindDemoFeature(
      registerStyle(
        L.polyline([
          [-1.2610, 36.7850], [-1.2625, 36.7920], [-1.2640, 36.7982], [-1.2636, 36.8058], [-1.2662, 36.8105]
        ], { color: "#38bdf8", weight: 4.5, opacity: 0.96 }),
        0.96, 0
      ),
      "Water Utility Demo",
      "Trunk Main TM-01 (DN200 HDPE)",
      "Primary treated-water transmission main feeding DMA-01 and DMA-02 bulk flow meters.",
      [["Asset ID", "TM-200-01"], ["Material", "HDPE PN16"], ["Diameter", "200 mm"], ["Status", "Operational (Demo)"]]
    ).addTo(waterGroup);

    // DN90 / DN63 Distribution Branches
    const branches = [
      { id: "DP-090-A", dia: "90 mm uPVC", pts: [[-1.2625, 36.7920], [-1.2675, 36.7912], [-1.2700, 36.7860]] },
      { id: "DP-090-B", dia: "90 mm uPVC", pts: [[-1.2640, 36.7982], [-1.2692, 36.7976], [-1.2695, 36.8042]] },
      { id: "DP-063-C", dia: "63 mm HDPE", pts: [[-1.2636, 36.8058], [-1.2602, 36.8065], [-1.2604, 36.8108]] },
      { id: "DP-063-D", dia: "63 mm uPVC", pts: [[-1.2675, 36.7912], [-1.2672, 36.7968]] }
    ];
    branches.forEach((br) => {
      bindDemoFeature(
        registerStyle(
          L.polyline(br.pts, { color: "#7dd3fc", weight: 2.6, opacity: 0.9 }),
          0.9, 0
        ),
        "Water Utility Demo",
        `Distribution Pipe ${br.id}`,
        "Secondary reticulation line digitized with GPS valve coordinates for low-bandwidth mobile inspection.",
        [["Pipe ID", br.id], ["Spec", br.dia], ["Mapping", "RTK + QField"], ["Tile Format", "MVT Vector Tile"]]
      ).addTo(waterGroup);
    });

    const waterNodes = [
      { id: "TK-01", name: "Elevated Tank TK-01", kind: "Storage (500 m³)", coords: [-1.2610, 36.7850], col: "#0284c7", r: 7 },
      { id: "BM-01", name: "Bulk Flow Meter BM-01", kind: "DMA-01/02 Inlet", coords: [-1.2640, 36.7982], col: "#38bdf8", r: 6 },
      { id: "SV-04", name: "Sluice Valve SV-04", kind: "DN90 Isolation", coords: [-1.2675, 36.7912], col: "#bae6fd", r: 5 },
      { id: "PRV-02", name: "Pressure Valve PRV-02", kind: "3.2 bar Setpoint", coords: [-1.2636, 36.8058], col: "#38bdf8", r: 5.5 }
    ];
    waterNodes.forEach((n) => {
      bindDemoFeature(
        registerStyle(
          L.circleMarker(n.coords, { radius: n.r, fillColor: n.col, color: "#ffffff", weight: 2, fillOpacity: 0.96, opacity: 1 }),
          1, 0.96
        ),
        "Water Utility Demo",
        n.name,
        "Sample water utility node demonstrating asset attribute inspection for leak/NRW response crews.",
        [["Node ID", n.id], ["Asset Type", n.kind], ["CRS", "WGS84 / UTM 37S"], ["Sync", "Offline QField"]]
      ).bindTooltip(n.id, { direction: "top", offset: [0, -6] }).addTo(waterGroup);
    });

    /* Layer 3: REDD+ Forest Canopy & NDVI Zones (Illustrative Demo over Karura canopy) */
    const forestGroup = L.featureGroup();
    bindDemoFeature(
      registerStyle(
        L.polygon([
          [-1.2275, 36.8140], [-1.2248, 36.8295], [-1.2368, 36.8355], [-1.2412, 36.8215], [-1.2345, 36.8125]
        ], { color: "#84cc16", weight: 2, fillColor: "#65a30d", fillOpacity: 0.30, opacity: 0.9 }),
        0.9, 0.30
      ),
      "REDD+ / NDVI Demo",
      "Class A: Dense Canopy Core (Sample)",
      "Synthetic Sentinel-2 / UAV multispectral canopy polygon modeling high biomass indigenous forest cover.",
      [["Mean NDVI", "0.78 (sample)"], ["Class", "Dense Forest"], ["Sensor", "Sentinel-2 + 3M"], ["Pipeline", "GEE / REDD+ MRV"]]
    ).addTo(forestGroup);

    bindDemoFeature(
      registerStyle(
        L.polygon([
          [-1.2368, 36.8355], [-1.2320, 36.8458], [-1.2435, 36.8472], [-1.2465, 36.8342], [-1.2412, 36.8215]
        ], { color: "#facc15", weight: 2, fillColor: "#eab308", fillOpacity: 0.25, opacity: 0.88 }),
        0.88, 0.25
      ),
      "REDD+ / NDVI Demo",
      "Class B: Restoration & Buffer Zone",
      "Synthetic transition zone showing vegetation recovery tracking and seasonal change alerts.",
      [["Mean NDVI", "0.54 (sample)"], ["Class", "Regeneration"], ["Audit Cycle", "Quarterly EO"], ["Compliance", "2024 Carbon Regs"]]
    ).addTo(forestGroup);

    bindDemoFeature(
      registerStyle(
        L.polyline([
          [-1.2265, 36.8192], [-1.2322, 36.8258], [-1.2378, 36.8325], [-1.2432, 36.8415]
        ], { color: "#22d3ee", weight: 2.2, dashArray: "8 4", opacity: 0.88 }),
        0.88, 0
      ),
      "REDD+ / NDVI Demo",
      "Riparian Stream & 30m ESIA Buffer",
      "Sample hydrological drainage centerline generated from bare-earth LiDAR DTM for EMCA compliance.",
      [["Buffer Width", "30 m Statutory"], ["Source", "UAV LiDAR DTM"], ["Framework", "EMCA 1999/2024"], ["Lead Expert", "NEMA Reg. 1857"]]
    ).addTo(forestGroup);

    /* Layer 4: GNSS / RTK Calibration Baseline & CORS Control Network (Illustrative Demo) */
    const corsGroup = L.featureGroup();
    const hqCoord = [-1.2921, 36.8219];
    const pillars = [
      { id: "GF-BASE-01", name: "Nairobi HQ Lab Reference (Sample)", coords: hqCoord, spec: "±2.5 mm + 0.5 ppm" },
      { id: "GF-CTRL-02", name: "West Baseline Pillar (Sample)", coords: [-1.2985, 36.7745], spec: "5.31 km static" },
      { id: "GF-CTRL-03", name: "East Baseline Pillar (Sample)", coords: [-1.2810, 36.8575], spec: "4.15 km static" },
      { id: "GF-CAL-04", name: "South Verification Check (Sample)", coords: [-1.3180, 36.8195], spec: "2.89 km check" }
    ];

    // Sample 4 km & 8 km UHF radio / RTK check rings
    registerStyle(
      L.circle(hqCoord, { radius: 4200, color: "#f59e0b", weight: 1.5, dashArray: "6 6", fillColor: "#f59e0b", fillOpacity: 0.05, opacity: 0.72 }),
      0.72, 0.05
    ).addTo(corsGroup);

    const edges = [
      [0, 1, "BL-01 → 02", "5.31 km"],
      [0, 2, "BL-01 → 03", "4.15 km"],
      [0, 3, "BL-01 → 04", "2.89 km"],
      [1, 3, "BL-02 → 04", "5.45 km"],
      [2, 3, "BL-03 → 04", "5.89 km"]
    ];
    edges.forEach(([aIdx, bIdx, label, dist]) => {
      bindDemoFeature(
        registerStyle(
          L.polyline([pillars[aIdx].coords, pillars[bIdx].coords], { color: "#fbbf24", weight: 2.3, opacity: 0.9 }),
          0.9, 0
        ),
        "GNSS Control Demo",
        `Geodetic Baseline ${label}`,
        "Synthetic static GNSS baseline vector illustrating network loop closure and accredited calibration verification.",
        [["Vector", label], ["Slope Dist.", dist], ["RTK Tol.", "±8 mm + 1 ppm"], ["Turnaround", "24–48 Hr Lab"]]
      ).addTo(corsGroup);
    });

    pillars.forEach((p, idx) => {
      bindDemoFeature(
        registerStyle(
          L.circleMarker(p.coords, {
            radius: idx === 0 ? 8 : 6,
            fillColor: idx === 0 ? "#f59e0b" : "#fbbf24",
            color: "#ffffff",
            weight: idx === 0 ? 2.8 : 2,
            fillOpacity: 0.98,
            opacity: 1
          }),
          1, 0.98
        ),
        "GNSS Control Demo",
        p.name,
        "Sample control monument for multi-constellation GNSS/RTK, IMU tilt, and Kenya CORS NTRIP checks.",
        [["Station ID", p.id], ["Precision", p.spec], ["Datum", "WGS84 / Arc1960"], ["Certificate", "12-Mo Traceable"]]
      ).bindTooltip(p.id, { direction: "top", offset: [0, -7] }).addTo(corsGroup);
    });

    const layerMap = {
      uav: uavGroup,
      water: waterGroup,
      forest: forestGroup,
      cors: corsGroup
    };

    Object.values(layerMap).forEach((grp) => grp.addTo(wmMap));

    const allBounds = L.featureGroup(Object.values(layerMap)).getBounds().pad(0.14);
    wmMap.fitBounds(allBounds);

    function syncActiveCount() {
      const checks = Array.from(document.querySelectorAll("[data-wm-toggle]"));
      const active = checks.filter((c) => c.checked).length;
      if (activeCountEl) activeCountEl.textContent = `${active} / ${checks.length}`;
      if (toggleAllBtn) toggleAllBtn.textContent = active === checks.length ? "Hide All" : "Show All";
    }

    function applyOpacity(pct) {
      currentOpacity = pct / 100;
      if (opacityVal) opacityVal.textContent = `${pct}%`;
      styledItems.forEach(({ layer, baseStroke, baseFill }) => {
        if (typeof layer.setStyle === "function") {
          layer.setStyle({
            opacity: Math.min(1, baseStroke * currentOpacity),
            fillOpacity: Math.min(1, baseFill * currentOpacity)
          });
        }
      });
    }

    document.querySelectorAll("[data-wm-toggle]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const key = cb.dataset.wmToggle;
        const grp = layerMap[key];
        const row = cb.closest(".gfwm-layer-item");
        if (!grp) return;
        if (cb.checked) {
          grp.addTo(wmMap);
          applyOpacity(Number(opacityRange ? opacityRange.value : 85));
        } else {
          wmMap.removeLayer(grp);
        }
        if (row) row.classList.toggle("active", cb.checked);
        syncActiveCount();
      });
    });

    document.querySelectorAll("[data-wm-fly]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.wmFly;
        const grp = layerMap[key];
        const cb = document.querySelector(`[data-wm-toggle="${key}"]`);
        if (cb && !cb.checked) {
          cb.checked = true;
          cb.dispatchEvent(new Event("change"));
        }
        if (grp) wmMap.flyToBounds(grp.getBounds().pad(0.24), { duration: 0.75, maxZoom: 15 });
      });
    });

    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        const checks = Array.from(document.querySelectorAll("[data-wm-toggle]"));
        const shouldShow = checks.some((c) => !c.checked);
        checks.forEach((cb) => {
          if (cb.checked !== shouldShow) {
            cb.checked = shouldShow;
            cb.dispatchEvent(new Event("change"));
          }
        });
      });
    }

    if (opacityRange) {
      opacityRange.addEventListener("input", () => applyOpacity(Number(opacityRange.value)));
      applyOpacity(Number(opacityRange.value));
    }

    document.querySelectorAll("[data-wm-basemap]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.wmBasemap;
        document.querySelectorAll("[data-wm-basemap]").forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle("active", isAct);
          b.setAttribute("aria-pressed", String(isAct));
        });
        Object.entries(basemaps).forEach(([k, lyr]) => {
          if (k === key) {
            if (!wmMap.hasLayer(lyr)) lyr.addTo(wmMap);
          } else if (wmMap.hasLayer(lyr)) {
            wmMap.removeLayer(lyr);
          }
        });
      });
    });

    if (fitAllBtn) {
      fitAllBtn.addEventListener("click", () => {
        wmMap.closePopup();
        wmMap.fitBounds(allBounds, { animate: true });
      });
    }

    /* Interactive Geodesic Distance Measurement Tool */
    let measuring = false;
    let measurePts = [];
    const measureGroup = L.layerGroup().addTo(wmMap);

    function formatDist(m) {
      return m >= 1000 ? `${(m / 1000).toFixed(2)} km` : `${Math.round(m).toLocaleString()} m`;
    }

    function renderMeasure() {
      measureGroup.clearLayers();
      let total = 0;
      for (let i = 1; i < measurePts.length; i++) {
        total += measurePts[i - 1].distanceTo(measurePts[i]);
      }
      if (measurePts.length >= 2) {
        L.polyline(measurePts, { color: "#fbbf24", weight: 3, dashArray: "6 4" }).addTo(measureGroup);
      }
      measurePts.forEach((pt, idx) => {
        L.circleMarker(pt, {
          radius: 5,
          fillColor: idx === 0 ? "#10b981" : "#fbbf24",
          color: "#071624",
          weight: 2,
          fillOpacity: 1
        }).addTo(measureGroup);
      });
      if (measurePill) {
        if (measuring || measurePts.length > 0) {
          measurePill.hidden = false;
          measurePill.innerHTML = measurePts.length < 2
            ? `Click ${measurePts.length === 0 ? "start" : "next"} point to measure &bull; <strong>0 m</strong>`
            : `${measurePts.length} pts &bull; Geodesic Distance: <strong>${formatDist(total)}</strong>`;
        } else {
          measurePill.hidden = true;
        }
      }
      if (clearMeasureBtn) clearMeasureBtn.hidden = measurePts.length === 0;
    }

    if (measureBtn) {
      measureBtn.addEventListener("click", () => {
        measuring = !measuring;
        measureBtn.classList.toggle("measuring", measuring);
        measureBtn.setAttribute("aria-pressed", String(measuring));
        mapEl.classList.toggle("measure-cursor", measuring);
        renderMeasure();
      });
    }

    if (clearMeasureBtn) {
      clearMeasureBtn.addEventListener("click", () => {
        measurePts = [];
        renderMeasure();
      });
    }

    wmMap.on("click", (e) => {
      if (!measuring) return;
      measurePts.push(e.latlng);
      renderMeasure();
    });

    wmMap.on("mousemove", (e) => {
      if (wgsEl) wgsEl.textContent = fmtWgs(e.latlng.lat, e.latlng.lng);
      if (utmEl) utmEl.textContent = latLngToUtm37(e.latlng.lat, e.latlng.lng);
    });

    wmMap.on("zoomend", () => {
      if (zoomEl) zoomEl.textContent = `Zoom: ${wmMap.getZoom()}`;
    });
    if (zoomEl) zoomEl.textContent = `Zoom: ${wmMap.getZoom()}`;

    // Ensure proper tile sizing once revealed or scrolled into view
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => wmMap.invalidateSize(), 150);
          }
        });
      }, { threshold: 0.1 });
      obs.observe(mapEl);
    }

    syncActiveCount();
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

  initHeroShowcase();
  initCatalogSlider();
  initDynamicMetricsAndMap();
  initGisWebMapLab();
  initCaseStudies();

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
