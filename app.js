/* =====================================================================
   VIKING FRENCHIES — app.js
   Renders content from data.js and wires up interactions.
   You normally don't need to edit this file — edit data.js instead.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = (v) =>
    String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T12:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  /* Tasteful Nordic monogram placeholder shown when no photo is set */
  function placeholder(monogram, label) {
    const m = esc((monogram || "V").slice(0, 2));
    return `
      <div class="photo-placeholder" role="img" aria-label="${esc(label || "Photo coming soon")}">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <path d="M100 12l76 28v64c0 44-32 72-76 84-44-12-76-40-76-84V40z" fill="none" stroke="#B88A44" stroke-width="2.5"/>
          <path d="M100 24l66 24v56c0 38-28 63-66 74-38-11-66-36-66-74V48z" fill="none" stroke="#2F5241" stroke-opacity=".35" stroke-width="1.2"/>
          <text x="100" y="118" text-anchor="middle" font-family="'Cormorant Garamond', Georgia, serif" font-size="64" font-weight="600" fill="#2F5241">${m}</text>
          <path d="M70 138h60" stroke="#B88A44" stroke-width="1.5"/>
          <text x="100" y="156" text-anchor="middle" font-family="'Plus Jakarta Sans', Arial, sans-serif" font-size="9" letter-spacing="3" fill="#3B556E">VIKING FRENCHIES</text>
        </svg>
      </div>`;
  }

  function photoOrPlaceholder(photo, alt, monogram) {
    if (photo) {
      return `<img src="${esc(photo)}" alt="${esc(alt)}" loading="lazy" decoding="async" />`;
    }
    return placeholder(monogram, alt + " — photo coming soon");
  }

  /* ---------- Mobile navigation ---------- */
  function initNav() {
    const toggle = $("#navToggle");
    const menu = $("#navMenu");
    if (!toggle || !menu) return;
    const close = () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) close();
    });
  }

  /* ---------- What's included ---------- */
  const ICONS = {
    papers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.4 8.3-8 9-4.6-.7-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    syringe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2l4 4M19.5 3.5L8 15l-1 4 4-1L22.5 6.5M14 7l3 3M11 10l3 3M5 19l-3 3"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
    basket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18l-2 10H5z"/><path d="M8 10l4-7 4 7M9 14v3M12 14v3M15 14v3"/></svg>',
  };

  function renderIncluded() {
    const grid = $("#includedGrid");
    if (!grid || typeof INCLUDED === "undefined") return;
    grid.innerHTML = INCLUDED.map(
      (it) => `
      <div class="included-item">
        <div class="included-icon" aria-hidden="true">${ICONS[it.icon] || ICONS.shield}</div>
        <h4>${esc(it.title)}</h4>
        <p>${esc(it.text)}</p>
      </div>`
    ).join("");
  }

  /* ---------- Parents (sire / dam toggles) ---------- */
  function parentCardHTML(p) {
    const facts = (p.facts || [])
      .map((f) => `<div class="fact"><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`)
      .join("");
    const badges = (p.badges || []).map((b) => `<span class="badge">${esc(b)}</span>`).join("");
    const health = (p.health || []).map((h) => `<li>${esc(h)}</li>`).join("");
    return `
      <article class="parent-card${p.placeholder ? " is-placeholder" : ""}">
        <div class="parent-photo">
          ${photoOrPlaceholder(p.photo, p.name, p.monogram || p.name)}
          <span class="parent-role">${esc(p.role)}</span>
        </div>
        <div class="parent-body">
          <h3 class="parent-name">${esc(p.name)}</h3>
          ${p.registeredName ? `<div class="parent-registered">Registered: ${esc(p.registeredName)}</div>` : ""}
          ${p.tagline ? `<p class="parent-tagline">${esc(p.tagline)}</p>` : ""}
          <div class="badges">${badges}</div>
          <p class="parent-bio">${esc(p.bio)}</p>
          ${facts ? `<dl class="facts">${facts}</dl>` : ""}
          ${health ? `<div class="subhead">Health Testing</div><ul class="health-list">${health}</ul>` : ""}
          ${p.genetics ? `<div class="subhead">Coat &amp; Color</div><p class="genetics">${esc(p.genetics)}</p>` : ""}
        </div>
      </article>`;
  }

  function initParentGroup(group, tabsSel, cardSel, label) {
    const tabsEl = $(tabsSel);
    const cardEl = $(cardSel);
    if (!tabsEl || !cardEl || !group) return;
    const keys = Object.keys(group);
    tabsEl.innerHTML = keys
      .map(
        (k, i) =>
          `<button class="tab" role="tab" id="${label}-tab-${esc(k)}" data-key="${esc(k)}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(group[k].tabLabel || group[k].name)}</button>`
      )
      .join("");

    const select = (key, focus) => {
      tabsEl.querySelectorAll(".tab").forEach((t) => {
        const on = t.dataset.key === key;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (on && focus) t.focus();
      });
      cardEl.setAttribute("aria-labelledby", `${label}-tab-${key}`);
      cardEl.innerHTML = parentCardHTML(group[key]);
    };

    tabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (btn) select(btn.dataset.key);
    });
    tabsEl.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const tabs = Array.from(tabsEl.querySelectorAll(".tab"));
      const idx = tabs.findIndex((t) => t.getAttribute("aria-selected") === "true");
      const next = (idx + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      select(tabs[next].dataset.key, true);
      e.preventDefault();
    });
    select(keys[0]);
  }

  /* ---------- Puppies / empty state ---------- */
  function statusClass(status) {
    return "status status-" + String(status || "").toLowerCase().replace(/[^a-z]+/g, "-");
  }

  function puppyCardHTML(p) {
    const meta = [p.gender, p.color].filter(Boolean).map(esc).join(" · ");
    return `
      <article class="puppy-card">
        <div class="puppy-photo">
          ${photoOrPlaceholder(p.photo, p.name, (p.name || "V").charAt(0))}
          ${p.status ? `<span class="${statusClass(p.status)}">${esc(p.status)}</span>` : ""}
        </div>
        <div class="puppy-body">
          <h3 class="puppy-name">${esc(p.name)}</h3>
          ${meta ? `<p class="puppy-meta">${meta}</p>` : ""}
          ${p.birthDate ? `<p class="puppy-meta">Born ${esc(formatDate(p.birthDate))}</p>` : ""}
          ${p.note ? `<p class="puppy-note">${esc(p.note)}</p>` : ""}
          ${p.price ? `<div class="puppy-price">${esc(p.price)}</div>` : ""}
        </div>
      </article>`;
  }

  function waitlistHTML(hasPuppies) {
    return `
      <div class="waitlist-panel" id="waitlist">
        <div class="waitlist-banner">
          <p class="eyebrow">${hasPuppies ? "VIP Waitlist" : "Upcoming Litter"}</p>
          <h3>${hasPuppies ? "Want First Pick of Our Next Litter?" : "No Puppies Currently Available — Upcoming Litter Soon!"}</h3>
          <p>${hasPuppies ? "Join our VIP waitlist for future Viking Frenchies litters and be the first to hear about new arrivals." : "Our next Viking Frenchies litter is on the way. Join our VIP waitlist to be the first to hear about the new arrivals, see photos, and apply early."}</p>
          <ul class="waitlist-perks">
            <li>First access to litter announcements and photos</li>
            <li>Priority in our application and screening process</li>
            <li>Personal updates from our family</li>
          </ul>
        </div>
        <div class="waitlist-form-wrap">
          <div id="waitlistFormHost">
            <h4>VIP Waitlist Sign-Up</h4>
            <p class="form-intro">Tell us a little about you and your home. Fields marked <span class="req">*</span> are required.</p>
            <form id="waitlistForm" novalidate>
              <div class="form-grid">
                <div class="field">
                  <label for="wl-name">Full Name <span class="req">*</span></label>
                  <input id="wl-name" name="name" type="text" autocomplete="name" required aria-describedby="err-name" />
                  <span class="field-error" id="err-name"></span>
                </div>
                <div class="field">
                  <label for="wl-email">Email <span class="req">*</span></label>
                  <input id="wl-email" name="email" type="email" autocomplete="email" required aria-describedby="err-email" />
                  <span class="field-error" id="err-email"></span>
                </div>
                <div class="field">
                  <label for="wl-phone">Phone</label>
                  <input id="wl-phone" name="phone" type="tel" autocomplete="tel" aria-describedby="err-phone" />
                  <span class="field-error" id="err-phone"></span>
                </div>
                <div class="field">
                  <label for="wl-pref">Preferred Gender / Color</label>
                  <select id="wl-pref" name="preference">
                    <option value="">No preference</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Fawn</option>
                    <option>Cream</option>
                    <option>Male · Fawn</option>
                    <option>Male · Cream</option>
                    <option>Female · Fawn</option>
                    <option>Female · Cream</option>
                    <option>Other / Not sure yet</option>
                  </select>
                </div>
                <div class="field form-full">
                  <label for="wl-home">Tell us about your home</label>
                  <textarea id="wl-home" name="home" placeholder="Who lives in your home, other pets, yard, work schedule…"></textarea>
                </div>
              </div>
              <div class="hp" aria-hidden="true">
                <label for="wl-company">Company</label>
                <input id="wl-company" name="_gotcha" type="text" tabindex="-1" autocomplete="off" />
              </div>
              <div class="form-actions">
                <button class="btn btn-primary" type="submit">Join the VIP Waitlist</button>
                <p class="form-note">No deposit required to join the waitlist.</p>
              </div>
              <div class="form-status" id="formStatus" role="alert"></div>
            </form>
          </div>
        </div>
      </div>`;
  }

  function renderPuppies() {
    const area = $("#puppyArea");
    if (!area) return;
    const list = typeof AVAILABLE_PUPPIES !== "undefined" && Array.isArray(AVAILABLE_PUPPIES) ? AVAILABLE_PUPPIES : [];
    if (list.length === 0) {
      area.innerHTML = waitlistHTML();
    } else {
      area.innerHTML = `
        <div class="puppy-grid">${list.map(puppyCardHTML).join("")}</div>
        <div style="margin-top:3rem">${waitlistHTML(true)}</div>`;
    }
    initWaitlistForm();
  }

  /* ---------- Waitlist form ---------- */
  function initWaitlistForm() {
    const form = $("#waitlistForm");
    if (!form) return;

    const setError = (input, msg) => {
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      const err = $("#err-" + input.id.replace("wl-", ""));
      if (err) err.textContent = msg || "";
    };

    const validate = () => {
      let ok = true;
      const name = form.elements.name;
      const email = form.elements.email;
      const phone = form.elements.phone;
      if (!name.value.trim()) { setError(name, "Please enter your full name."); ok = false; } else setError(name, "");
      if (!email.value.trim()) { setError(email, "Please enter your email."); ok = false; }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setError(email, "Please enter a valid email address."); ok = false; }
      else setError(email, "");
      if (phone.value.trim() && !/^[+()\d\s.\-]{7,}$/.test(phone.value.trim())) { setError(phone, "Please enter a valid phone number."); ok = false; }
      else setError(phone, "");
      return ok;
    };

    form.addEventListener("input", (e) => {
      if (e.target.getAttribute("aria-invalid") === "true") validate();
    });

    const showSuccess = (name, delivered) => {
      const host = $("#waitlistFormHost");
      const first = esc((name || "").trim().split(/\s+/)[0]);
      const phone = typeof SITE !== "undefined" ? SITE.phone : "(510) 205-1089";
      const phoneLink = typeof SITE !== "undefined" ? SITE.phoneLink : "tel:+15102051089";
      host.innerHTML = `
        <div class="form-success" role="status" tabindex="-1">
          <div class="success-icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
          </div>
          <h4>Thank you${first ? ", " + first : ""}!</h4>
          <p>${delivered ? "You’re on the Viking Frenchies VIP waitlist. Our family will be in touch as soon as our upcoming litter is announced." : "Your waitlist details are ready. To make sure our family receives them, please call or text <a href=\"" + phoneLink + "\">" + esc(phone) + "</a> or message us on Instagram."}</p>
        </div>`;
      const s = $(".form-success", host);
      if (s) s.focus();
    };

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (form.elements._gotcha && form.elements._gotcha.value) return; // spam bot
      if (!validate()) {
        const bad = form.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
        return;
      }
      const data = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone.value.trim(),
        preference: form.elements.preference.value,
        home: form.elements.home.value.trim(),
      };
      const cfg = typeof FORM_CONFIG !== "undefined" ? FORM_CONFIG : { provider: "" };
      const status = $("#formStatus");
      const btn = form.querySelector('button[type="submit"]');
      status.textContent = "";

      try {
        if (cfg.provider === "formspree" && cfg.endpoint) {
          btn.disabled = true;
          const res = await fetch(cfg.endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data),
          });
          if (!res.ok) throw new Error("Formspree error " + res.status);
          showSuccess(data.name, true);
        } else if (cfg.provider === "web3forms" && cfg.accessKey) {
          btn.disabled = true;
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(Object.assign({ access_key: cfg.accessKey, subject: "Viking Frenchies VIP Waitlist" }, data)),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || json.success === false) throw new Error("Web3Forms error");
          showSuccess(data.name, true);
        } else if (cfg.provider === "mailto" && cfg.mailto) {
          const body =
            `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nPreference: ${data.preference}\n\nAbout our home:\n${data.home}`;
          window.location.href =
            "mailto:" + encodeURIComponent(cfg.mailto) +
            "?subject=" + encodeURIComponent("VIP Waitlist — " + data.name) +
            "&body=" + encodeURIComponent(body);
          showSuccess(data.name, true);
        } else {
          // No delivery service connected yet.
          showSuccess(data.name, false);
        }
      } catch (err) {
        btn.disabled = false;
        status.textContent = "Sorry, something went wrong sending your details. Please try again, or call/text us at " + (typeof SITE !== "undefined" ? SITE.phone : "(510) 205-1089") + ".";
      }
    });
  }

  /* ---------- Past litters archive ---------- */
  function initArchive() {
    const filters = $("#litterFilters");
    const host = $("#litterArchive");
    if (!filters || !host || typeof PAST_LITTERS === "undefined") return;

    filters.innerHTML =
      `<button class="filter-btn" data-id="all" aria-pressed="true">All Litters</button>` +
      PAST_LITTERS.map((l) => `<button class="filter-btn" data-id="${esc(l.id)}" aria-pressed="false">${esc(l.label)}</button>`).join("");

    const render = (id) => {
      const litters = id === "all" ? PAST_LITTERS : PAST_LITTERS.filter((l) => l.id === id);
      host.innerHTML = litters
        .map(
          (l) => `
        <div class="litter">
          <div class="litter-head">
            <h4>${esc(l.title)}</h4>
            <span class="litter-parents">${esc(l.parents)}</span>
          </div>
          ${l.note ? `<p class="litter-note">${esc(l.note)}</p>` : ""}
          <div class="litter-grid">
            ${l.puppies
              .map(
                (p) => `
              <div class="past-pup">
                <h5 class="puppy-name">${esc(p.name)}</h5>
                <p class="puppy-meta">${[p.gender, p.color].filter(Boolean).map(esc).join(" · ")}</p>
                ${p.birthDate ? `<p class="puppy-meta">Born ${esc(formatDate(p.birthDate))}</p>` : ""}
                <span class="status status-inline status-went-home">Went Home</span>
              </div>`
              )
              .join("")}
          </div>
        </div>`
        )
        .join("");
    };

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      filters.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render(btn.dataset.id);
    });
    render("all");
  }

  /* ---------- Testimonials ---------- */
  function renderTestimonials() {
    const grid = $("#testimonialGrid");
    if (!grid || typeof TESTIMONIALS === "undefined") return;
    grid.innerHTML = TESTIMONIALS.map(
      (t) => `
      <figure class="testimonial">
        <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
        <blockquote>“${esc(t.quote)}”</blockquote>
        ${t.detail ? `<p class="detail">${esc(t.detail)}</p>` : ""}
        <figcaption>
          <div class="t-name">${esc(t.name)}</div>
          <div class="t-meta">${esc(t.location)}${t.puppy ? " · Puppy: " + esc(t.puppy) : ""}</div>
        </figcaption>
      </figure>`
    ).join("");
  }

  /* ---------- FAQ accordion ---------- */
  function initAccordion() {
    const acc = $("#faqAccordion");
    if (!acc) return;
    acc.addEventListener("click", (e) => {
      const btn = e.target.closest(".accordion-trigger");
      if (!btn) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(btn.getAttribute("aria-controls"));
      btn.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;
    });
  }

  /* ---------- init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    renderIncluded();
    if (typeof PARENTS !== "undefined") {
      initParentGroup(PARENTS.sires, "#sireTabs", "#sireCard", "sire");
      initParentGroup(PARENTS.dams, "#damTabs", "#damCard", "dam");
    }
    renderPuppies();
    initArchive();
    renderTestimonials();
    initAccordion();
    const y = $("#year");
    if (y) y.textContent = String(new Date().getFullYear());
  });
})();
