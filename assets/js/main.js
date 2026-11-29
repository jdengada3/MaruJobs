/**
 * Maru Jobs — Shared Layout, Navigation, Footer & WhatsApp Button
 */
(function () {
  const cfg = window.SITE_CONFIG || {};
  const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

  const navItems = [
    { href: "index.html", label: "Home" },
    { href: "about.html", label: "About Us" },
    { href: "services.html", label: "Services" },
    { href: "jobs.html", label: "Current Jobs" },
    { href: "candidate-registration.html", label: "Candidate Registration" },
    { href: "employer-request.html", label: "Employer Request" },
    { href: "gallery.html", label: "Gallery" },
    { href: "contact.html", label: "Contact Us" },
  ];

  function buildWhatsAppUrl(customMsg) {
    const number = (cfg.whatsappNumber || "").replace(/\D/g, "");
    const text = encodeURIComponent(
      customMsg || cfg.whatsappDefaultMessage || "Hello Maru Jobs!"
    );
    return `https://wa.me/${number}?text=${text}`;
  }

  window.MaruJobs = {
    buildWhatsAppUrl,
    config: cfg,
  };

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const linksHtml = navItems
      .map((item) => {
        const active =
          currentPage === item.href ||
          (currentPage === "" && item.href === "index.html");
        return `<a href="${item.href}" class="${active ? "active" : ""}">${item.label}</a>`;
      })
      .join("");

    header.className = "site-header";
    header.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="brand">
          <span class="brand-mark">MJ</span>
          <span>${cfg.brandName || "Maru Jobs"}</span>
        </a>
        <button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">
          ☰ Menu
        </button>
        <nav class="main-nav" aria-label="Primary Navigation">
          ${linksHtml}
        </nav>
      </div>
    `;

    const toggle = header.querySelector(".nav-toggle");
    const nav = header.querySelector(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;

    const year = new Date().getFullYear();
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <h4>${cfg.brandName || "Maru Jobs"}</h4>
            <p>${cfg.tagline || "Connecting local talent with nearby job openings."}</p>
            <p><strong>Founder:</strong> ${cfg.founderName || "Ashok Maru"}</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="index.html">Home</a></li>
              <li><a href="about.html">About Us</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="jobs.html">Current Jobs</a></li>
              <li><a href="gallery.html">Company Gallery</a></li>
            </ul>
          </div>
          <div>
            <h4>Portals &amp; Legal</h4>
            <ul class="footer-links">
              <li><a href="candidate-registration.html">Candidate Registration</a></li>
              <li><a href="employer-request.html">Employer Hiring Request</a></li>
              <li><a href="contact.html">Contact Us</a></li>
              <li><a href="privacy-policy.html">Privacy Policy</a></li>
              <li><a href="terms.html">Terms &amp; Conditions</a></li>
            </ul>
          </div>
          <div>
            <h4>Contact Info</h4>
            <p>${cfg.address || ""}</p>
            <p>Phone: <a href="tel:${cfg.phoneHref || ""}">${cfg.phoneDisplay || ""}</a></p>
            <p>Email: <a href="mailto:${cfg.email || ""}">${cfg.email || ""}</a></p>
          </div>
        </div>
        <div class="footer-bottom">
          <span>&copy; ${year} ${cfg.brandName || "Maru Jobs"}. Founded by ${cfg.founderName || "Ashok Maru"}.</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    `;
  }

  function renderWhatsAppFloat() {
    if (!cfg.whatsappNumber) return;
    const btn = document.createElement("a");
    btn.className = "whatsapp-float";
    btn.href = buildWhatsAppUrl();
    btn.target = "_blank";
    btn.rel = "noopener noreferrer";
    btn.setAttribute("aria-label", "Chat on WhatsApp");
    btn.innerHTML = `<span>💬</span><span>WhatsApp Us</span>`;
    document.body.appendChild(btn);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderWhatsAppFloat();

    // Populate any elements with data-config attributes
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key && cfg[key]) {
        el.textContent = cfg[key];
      }
    });
  });
})();
