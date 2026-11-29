/**
 * Maru Jobs — Live Current Jobs Loader
 * Reads from Google Sheets CSV URL (no redeploy needed!) or falls back to sample jobs.
 */
(function () {
  const SAMPLE_JOBS = [
    {
      Title: "Office Executive / Back Office",
      Company: "Shreeji Traders",
      Location: "City Center",
      Type: "Full-Time",
      Salary: "₹15,000 - ₹20,000 / month",
      Experience: "0 - 2 Years",
      Category: "Office & Admin",
      Description:
        "Handle daily billing, MS Excel entries, vendor coordination, and basic customer calls.",
      ApplyLink: "candidate-registration.html",
      Status: "Open",
    },
    {
      Title: "Sales Executive (Field)",
      Company: "Apex Distributors",
      Location: "Station Road",
      Type: "Full-Time",
      Salary: "₹18,000 - ₹25,000 + Incentives",
      Experience: "1 - 3 Years",
      Category: "Sales & Marketing",
      Description:
        "Visit nearby retail outlets, collect orders, and build strong client relationships.",
      ApplyLink: "candidate-registration.html",
      Status: "Open",
    },
    {
      Title: "Accounts Assistant (Tally Prime)",
      Company: "Patel & Co. Associates",
      Location: "Industrial Area",
      Type: "Full-Time",
      Salary: "₹20,000 - ₹28,000 / month",
      Experience: "1 - 4 Years",
      Category: "Accounts & Finance",
      Description:
        "Manage GST entries, bank reconciliation, invoices, and day-to-day bookkeeping in Tally.",
      ApplyLink: "candidate-registration.html",
      Status: "Open",
    },
    {
      Title: "Receptionist / Front Desk",
      Company: "CarePlus Clinic",
      Location: "Main Market",
      Type: "Full-Time",
      Salary: "₹14,000 - ₹18,000 / month",
      Experience: "Fresher / 1 Year",
      Category: "Office & Admin",
      Description:
        "Welcome visitors, schedule appointments, and manage incoming phone inquiries politely.",
      ApplyLink: "candidate-registration.html",
      Status: "Open",
    },
    {
      Title: "Delivery & Warehouse Coordinator",
      Company: "QuickMove Logistics",
      Location: "Highway Hub",
      Type: "Full-Time",
      Salary: "₹16,000 - ₹22,000 / month",
      Experience: "0 - 2 Years",
      Category: "Logistics",
      Description:
        "Coordinate local dispatches, verify stock lists, and track daily delivery status.",
      ApplyLink: "candidate-registration.html",
      Status: "Open",
    },
  ];

  // RFC-4180 compliant CSV parser for Google Sheets published CSV
  function parseCsv(text) {
    const rows = [];
    let current = [];
    let field = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const char = text[i];
      const next = text[i + 1];

      if (inQuotes) {
        if (char === '"' && next === '"') {
          field += '"';
          i++;
        } else if (char === '"') {
          inQuotes = false;
        } else {
          field += char;
        }
      } else {
        if (char === '"') {
          inQuotes = true;
        } else if (char === ",") {
          current.push(field.trim());
          field = "";
        } else if (char === "\r" && next === "\n") {
          current.push(field.trim());
          rows.push(current);
          current = [];
          field = "";
          i++;
        } else if (char === "\n" || char === "\r") {
          current.push(field.trim());
          rows.push(current);
          current = [];
          field = "";
        } else {
          field += char;
        }
      }
    }

    if (field.length > 0 || current.length > 0) {
      current.push(field.trim());
      rows.push(current);
    }

    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    return rows
      .slice(1)
      .filter((r) => r.some((cell) => cell !== ""))
      .map((r) => {
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = r[idx] || "";
        });
        return obj;
      });
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  async function initJobsPage() {
    const listEl = document.getElementById("jobs-list");
    if (!listEl) return;

    const statusBanner = document.getElementById("jobs-source-notice");
    const searchInput = document.getElementById("job-search");
    const categorySelect = document.getElementById("job-category");
    const locationSelect = document.getElementById("job-location");
    const resetBtn = document.getElementById("job-reset");

    const cfg = window.SITE_CONFIG || {};
    let allJobs = [];

    if (cfg.jobsSheetCsvUrl) {
      try {
        const res = await fetch(cfg.jobsSheetCsvUrl, { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to fetch Google Sheet");
        const csvText = await res.text();
        allJobs = parseCsv(csvText).filter(
          (j) => (j.Status || "Open").toLowerCase() !== "closed"
        );
        if (statusBanner) {
          statusBanner.innerHTML =
            "<strong>Live Openings:</strong> Loaded directly from Maru Jobs Google Sheet (updates automatically without redeploying).";
        }
      } catch (err) {
        allJobs = SAMPLE_JOBS;
        if (statusBanner) {
          statusBanner.innerHTML =
            "<strong>Note:</strong> Could not reach the Google Sheet right now. Showing sample openings.";
        }
      }
    } else {
      allJobs = SAMPLE_JOBS;
      if (statusBanner) {
        statusBanner.innerHTML =
          "<strong>Demo Mode:</strong> Showing sample nearby openings. Paste your published Google Sheet CSV URL in <code>assets/js/config.js</code> to update jobs live without redeploying.";
      }
    }

    // Populate filter dropdowns
    const categories = [
      ...new Set(allJobs.map((j) => j.Category).filter(Boolean)),
    ];
    const locations = [
      ...new Set(allJobs.map((j) => j.Location).filter(Boolean)),
    ];

    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });

    locations.forEach((loc) => {
      const opt = document.createElement("option");
      opt.value = loc;
      opt.textContent = loc;
      locationSelect.appendChild(opt);
    });

    function render() {
      const q = (searchInput.value || "").toLowerCase();
      const cat = categorySelect.value;
      const loc = locationSelect.value;

      const filtered = allJobs.filter((job) => {
        const matchesSearch =
          !q ||
          (job.Title || "").toLowerCase().includes(q) ||
          (job.Company || "").toLowerCase().includes(q) ||
          (job.Description || "").toLowerCase().includes(q);
        const matchesCat = !cat || job.Category === cat;
        const matchesLoc = !loc || job.Location === loc;
        return matchesSearch && matchesCat && matchesLoc;
      });

      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div class="card">
            <h3>No matching openings found</h3>
            <p>Try clearing your filters or register as a candidate so our team can notify you when a matching nearby job opens.</p>
            <div class="btn-group" style="margin-top:1rem;">
              <a class="btn btn-primary" href="candidate-registration.html">Register as Candidate</a>
            </div>
          </div>
        `;
        return;
      }

      listEl.innerHTML = filtered
        .map((job) => {
          const waMsg = `Hello Maru Jobs, I am interested in the "${job.Title}" opening at ${job.Company || "your client"} (${job.Location || "nearby"}).`;
          const waUrl = window.MaruJobs
            ? window.MaruJobs.buildWhatsAppUrl(waMsg)
            : "#";
          const applyUrl = job.ApplyLink || "candidate-registration.html";

          return `
            <article class="card job-card">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.75rem;">
                  <h3 style="margin:0;">${escapeHtml(job.Title)}</h3>
                  <span class="badge badge-success">${escapeHtml(job.Status || "Open")}</span>
                </div>
                <p style="margin:0.35rem 0 0;color:var(--text-muted);font-weight:500;">
                  ${escapeHtml(job.Company)} &bull; 📍 ${escapeHtml(job.Location)}
                </p>
                <div class="job-meta">
                  ${job.Category ? `<span class="badge badge-primary">${escapeHtml(job.Category)}</span>` : ""}
                  ${job.Type ? `<span class="badge">${escapeHtml(job.Type)}</span>` : ""}
                  ${job.Salary ? `<span class="badge">${escapeHtml(job.Salary)}</span>` : ""}
                  ${job.Experience ? `<span class="badge">Exp: ${escapeHtml(job.Experience)}</span>` : ""}
                </div>
                <p>${escapeHtml(job.Description)}</p>
              </div>
              <div class="btn-group">
                <a class="btn btn-primary" href="${escapeHtml(applyUrl)}">Apply Now</a>
                <a class="btn btn-whatsapp" href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
              </div>
            </article>
          `;
        })
        .join("");
    }

    searchInput.addEventListener("input", render);
    categorySelect.addEventListener("change", render);
    locationSelect.addEventListener("change", render);
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      categorySelect.value = "";
      locationSelect.value = "";
      render();
    });

    render();
  }

  document.addEventListener("DOMContentLoaded", initJobsPage);
})();
