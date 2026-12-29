/* =========================================================
   FANZY ZONE — main.js (Interaksi Ringan Tanpa Framework)
   ========================================================= */

(function () {
  "use strict";

  const cfg = window.FANZY_CONFIG || {};
  const socials = cfg.socials || {};
  const storeLinks = cfg.storeLinks || {};

  // Build WA URL with greeting message
  const waUrl = cfg.whatsappNumber
    ? "https://wa.me/" +
      cfg.whatsappNumber +
      (cfg.whatsappMessage ? "?text=" + encodeURIComponent(cfg.whatsappMessage) : "")
    : "";

  const linkMap = {
    wa: waUrl,
    igMain: socials.igMain || "",
    igStore: socials.igStore || "",
    xPersonal: socials.xPersonal || "",
    xGaming: socials.xGaming || "",
    tiktok: socials.tiktok || "",
    youtube: socials.youtube || "",
    github: socials.github || "",
    lynkId: socials.lynkId || "",
    linkedin: socials.linkedin || "",
    email: socials.email ? "mailto:" + socials.email.trim() : "",
    padletPriceList: storeLinks.padletPriceList || "",
    padletDetail: storeLinks.padletDetail || ""
  };

  // 1. Hydrate all [data-link] anchors from config.js
  document.querySelectorAll("[data-link]").forEach(function (el) {
    const key = el.getAttribute("data-link");
    const url = linkMap[key];

    if (url) {
      el.setAttribute("href", url);
      if (url.startsWith("http")) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
      el.classList.remove("is-disabled");
      el.removeAttribute("aria-disabled");
      const parentRow = el.closest(".link-row");
      if (parentRow) parentRow.classList.remove("is-row-disabled");

      const statusBadge = el.querySelector("[data-status-badge]") || (parentRow && parentRow.querySelector("[data-status-badge]"));
      if (statusBadge) {
        statusBadge.classList.add("hidden");
      }

      if (key === "email" && cfg.socials && cfg.socials.email) {
        const sub = el.querySelector("[data-email-text]");
        if (sub) sub.textContent = cfg.socials.email;
      }
    } else {
      el.removeAttribute("href");
      el.setAttribute("aria-disabled", "true");
      el.classList.add("is-disabled");
      const parentRow = el.closest(".link-row");
      if (parentRow) parentRow.classList.add("is-row-disabled");

      const statusBadge = el.querySelector("[data-status-badge]") || (parentRow && parentRow.querySelector("[data-status-badge]"));
      if (statusBadge) {
        statusBadge.textContent = "Segera Hadir";
        statusBadge.classList.remove("hidden");
      }
    }
  });

  // Hide copy email button if email not configured yet
  document.querySelectorAll("[data-copy-type='email']").forEach(function (btn) {
    if (!socials.email) {
      btn.hidden = true;
    }
  });

  // 2. Toast helper
  let toastEl = document.getElementById("toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "toast";
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }
  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  // 3. Copy-to-clipboard buttons
  document.querySelectorAll("[data-copy-type]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const type = btn.getAttribute("data-copy-type");
      let value = "";
      if (type === "wa") value = cfg.whatsappDisplay || cfg.whatsappNumber || "";
      if (type === "email") value = socials.email || "";
      if (type === "site") value = cfg.siteUrl || window.location.origin;

      if (!value) {
        showToast("Belum tersedia.");
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(value)
          .then(function () {
            showToast("Tersalin: " + value);
          })
          .catch(function () {
            fallbackCopy(value);
          });
      } else {
        fallbackCopy(value);
      }
    });
  });

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Tersalin: " + text);
    } catch (err) {
      showToast("Gagal menyalin otomatis.");
    }
    document.body.removeChild(ta);
  }

  // 4. Mobile Navigation Toggle
  const toggleBtn = document.querySelector("[data-nav-toggle]");
  const mobileNav = document.querySelector("[data-nav-mobile]");
  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 5. Category Filter (Creative Space)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const filterCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length && filterCards.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-filter");
        filterButtons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        filterCards.forEach(function (card) {
          const cats = (card.getAttribute("data-category") || "").split(/\s+/);
          card.hidden = target !== "all" && !cats.includes(target);
        });
      });
    });
  }

  // 6. Auto Footer Year (2026 or 2026-YYYY)
  document.querySelectorAll("[data-year]").forEach(function (el) {
    const startYear = 2026;
    const nowYear = new Date().getFullYear();
    el.textContent = nowYear > startYear ? startYear + "–" + nowYear : String(startYear);
  });
})();
