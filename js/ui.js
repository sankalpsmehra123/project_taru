/**
 * PROJECT TARU — PRE-LAUNCH UI RENDERER & PAGE CONTROLLERS
 */

(function () {
  const Store = window.TaruStore;

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeImageSrc(path) {
    return encodeURI(path || "");
  }

  function createProductCardHTML(product) {
    const primaryImg = safeImageSrc(product.images[0]);
    const secondaryImg = safeImageSrc(product.images[1] || product.images[0]);
    const badgeHtml = product.badge
      ? `<span class="product-card__badge">${escapeHtml(product.badge)}</span>`
      : "";

    return `
      <article class="product-card">
        <div class="product-card__media">
          ${badgeHtml}
          <a href="product.html?id=${encodeURIComponent(product.id)}" aria-label="${escapeHtml(product.name)} preview">
            <img class="product-card__img product-card__img--primary" src="${primaryImg}" alt="${escapeHtml(product.name)}" loading="lazy" />
            <img class="product-card__img product-card__img--secondary" src="${secondaryImg}" alt="" aria-hidden="true" loading="lazy" />
          </a>
          <button
            type="button"
            class="product-card__quick-add"
            data-express-interest="${escapeHtml(product.id)}"
          >
            Express Interest
          </button>
        </div>
        <div class="product-card__info">
          <a class="product-card__title" href="product.html?id=${encodeURIComponent(product.id)}">
            ${escapeHtml(product.name)}
          </a>
          <p class="product-card__subtitle">${escapeHtml(product.subtitle)}</p>
          <div class="product-card__price-row">
            <span class="status-pill">${escapeHtml(product.launchStatus || "Coming Soon")}</span>
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     SHARED CHROME: ANNOUNCEMENTS, HEADER, FOOTER, OVERLAYS (NO CART)
     ------------------------------------------------------------------------ */
  function initAnnouncements() {
    const el = document.getElementById("announcement-text");
    const list = Store.getConfig().announcements || [];
    if (!el || !list.length) return;

    let idx = 0;
    el.textContent = list[0];
    if (list.length > 1) {
      setInterval(() => {
        el.style.opacity = "0";
        setTimeout(() => {
          idx = (idx + 1) % list.length;
          el.textContent = list[idx];
          el.style.opacity = "1";
        }, 250);
      }, 4500);
    }
  }

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const cfg = Store.getConfig();
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    const navHtml = (cfg.navigation || [])
      .map((item) => {
        const isActive = currentPath === item.href.split("#")[0] && !item.href.includes("#");
        return `<a class="header-nav__link ${isActive ? "is-active" : ""}" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a>`;
      })
      .join("");

    const logoContent =
      cfg.brand?.logo?.mode === "image" && cfg.brand.logo.headerImageUrl
        ? `<img src="${safeImageSrc(cfg.brand.logo.headerImageUrl)}" alt="${escapeHtml(cfg.brand.logo.alt || cfg.brand.name)}" />`
        : escapeHtml(cfg.brand?.name || "TARU");

    header.innerHTML = `
      <div class="container site-header__inner">
        <div style="display:flex;align-items:center;">
          <button type="button" class="mobile-menu-toggle" id="open-mobile-menu" aria-label="Open menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
          <nav class="header-nav" aria-label="Primary navigation">
            ${navHtml}
          </nav>
        </div>

        <a class="brand-logo" href="index.html" aria-label="${escapeHtml(cfg.brand?.name || "Project Taru")} home">
          ${logoContent}
        </a>

        <div class="header-actions">
          <button type="button" class="icon-btn" id="open-search-btn" aria-label="Search collection preview">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="16.65" y1="16.65" x2="21" y2="21"></line>
            </svg>
            <span class="hide-sm">Search</span>
          </button>
          <button type="button" class="btn btn--primary btn--sm header-poll-btn" data-open-poll-modal>
            Pre-Launch Poll
          </button>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const cfg = Store.getConfig();

    const footerLogoHtml = cfg.brand?.logo?.footerImageUrl
      ? `<img class="footer-brand__logo" src="${safeImageSrc(cfg.brand.logo.footerImageUrl)}" alt="${escapeHtml(cfg.brand.logo.alt || "Taru")}" />`
      : `<div class="footer-brand__title">${escapeHtml(cfg.brand?.name || "TARU")}</div>`;

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            ${footerLogoHtml}
            <p class="footer-brand__desc">${escapeHtml(cfg.brand?.tagline || "")} Everyday things, made from what grows. Currently in pre-launch preview.</p>
          </div>

          <div>
            <h3 class="footer-col__title">Collection</h3>
            <ul class="footer-links">
              <li><a href="shop.html">All objects</a></li>
              <li><a href="shop.html?category=hair-care">Combs &amp; brushes</a></li>
              <li><a href="shop.html?category=oral-care">Oral care</a></li>
              <li><a href="shop.html?category=bath-living">Fine-tooth combs</a></li>
              <li><a href="shop.html?category=signature-sets">Home sets</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col__title">Pre-launch</h3>
            <ul class="footer-links">
              <li><a href="index.html#interest-poll" data-open-poll-modal>Pre-Launch Poll</a></li>
              <li><a href="about.html">Who we are</a></li>
              <li><a href="about.html#contact">Write to us</a></li>
              <li><a href="about.html#contact">Gifting &amp; retail inquiries</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-col__title">Studio</h3>
            <ul class="footer-links">
              <li><a href="mailto:${escapeHtml(cfg.contact?.email || "")}">${escapeHtml(cfg.contact?.email || "")}</a></li>
              <li><span>${escapeHtml(cfg.contact?.phone || "")}</span></li>
              <li><span>${escapeHtml(cfg.contact?.hours || "")}</span></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>${escapeHtml(cfg.brand?.copyright || "")}</p>
          <div class="payment-pills">
            <span class="payment-pill">Made from what grows</span>
            <span class="payment-pill">Made in India</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderSharedOverlays() {
    const mount = document.getElementById("shared-overlays");
    if (!mount) return;
    const cfg = Store.getConfig();
    const mobileLinks = (cfg.navigation || [])
      .map(
        (item) =>
          `<a href="${escapeHtml(item.href)}" style="padding:0.85rem 0;border-bottom:1px solid var(--color-border);display:block;font-size:var(--text-sm);letter-spacing:0.1em;text-transform:uppercase;">${escapeHtml(item.label)}</a>`
      )
      .join("");

    mount.innerHTML = `
      <div class="drawer-backdrop" id="drawer-backdrop"></div>

      <!-- Mobile Navigation Drawer -->
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile menu" aria-hidden="true">
        <div class="drawer__header">
          <span class="drawer__title">${escapeHtml(cfg.brand?.name || "PROJECT TARU")}</span>
          <button type="button" class="drawer__close" data-close-overlays aria-label="Close menu">&times;</button>
        </div>
        <div class="drawer__body">
          <nav aria-label="Mobile navigation">${mobileLinks}</nav>
        </div>
      </aside>

      <!-- Live Search Overlay -->
      <div class="search-overlay" id="search-overlay" aria-hidden="true">
        <div class="search-overlay__bar">
          <input type="search" id="search-input" placeholder="Search upcoming combs, brushes, trays..." aria-label="Search upcoming products" />
          <button type="button" class="drawer__close" data-close-overlays aria-label="Close search">&times;</button>
        </div>
        <div class="search-results" id="search-results"></div>
      </div>

      <!-- Pre-Launch Poll Pop-Up Modal (auto-opens after 3 seconds) -->
      <div
        class="poll-modal"
        id="poll-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="poll-modal-title"
        aria-hidden="true"
      >
        <div class="poll-modal__panel">
          <div class="poll-modal__bar">
            <div>
              <span class="eyebrow" style="margin-bottom:0.2rem;">PRE-LAUNCH POLL</span>
              <h2 class="heading-display poll-modal__title" id="poll-modal-title">Pre-Launch Poll</h2>
            </div>
            <button type="button" class="drawer__close" data-close-overlays aria-label="Close Pre-Launch Poll">&times;</button>
          </div>
          <div class="poll-modal__body" id="poll-modal-body"></div>
        </div>
      </div>
    `;
  }

  let pollPopupTimer = null;
  let pollSubmittedThisVisit = false;

  function cancelPollPopupTimer() {
    if (pollPopupTimer) {
      clearTimeout(pollPopupTimer);
      pollPopupTimer = null;
    }
  }

  function closeAllOverlays() {
    document.getElementById("drawer-backdrop")?.classList.remove("is-open");
    document.getElementById("mobile-drawer")?.classList.remove("is-open");
    document.getElementById("search-overlay")?.classList.remove("is-open");
    const pollModal = document.getElementById("poll-modal");
    if (pollModal) {
      pollModal.classList.remove("is-open");
      pollModal.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
  }

  function syncAllPollCheckboxes(selectedIds) {
    const selectedSet = new Set(selectedIds || Store.loadSelectedInterests());
    document.querySelectorAll('input[name="pollProducts"]').forEach((cb) => {
      cb.checked = selectedSet.has(cb.value);
    });
  }

  function openPollModal(productId) {
    cancelPollPopupTimer();
    if (productId) {
      Store.addInterest(productId);
    }
    const modalBody = document.getElementById("poll-modal-body");
    if (modalBody && !modalBody.dataset.initialized) {
      renderPollWidget(modalBody, { idPrefix: "modal", showHeader: false });
      modalBody.dataset.initialized = "true";
    }
    syncAllPollCheckboxes();

    closeAllOverlays();
    document.getElementById("drawer-backdrop")?.classList.add("is-open");
    const pollModal = document.getElementById("poll-modal");
    if (pollModal) {
      pollModal.classList.add("is-open");
      pollModal.setAttribute("aria-hidden", "false");
    }
    document.body.style.overflow = "hidden";
  }

  function bindGlobalEvents() {
    document.addEventListener("click", (e) => {
      const target = e.target;

      if (target.closest("#open-mobile-menu")) {
        cancelPollPopupTimer();
        closeAllOverlays();
        document.getElementById("drawer-backdrop")?.classList.add("is-open");
        document.getElementById("mobile-drawer")?.classList.add("is-open");
        return;
      }

      if (target.closest("#open-search-btn")) {
        cancelPollPopupTimer();
        closeAllOverlays();
        document.getElementById("drawer-backdrop")?.classList.add("is-open");
        document.getElementById("search-overlay")?.classList.add("is-open");
        setTimeout(() => document.getElementById("search-input")?.focus(), 100);
        return;
      }

      if (target.closest("[data-open-poll-modal]")) {
        e.preventDefault();
        openPollModal();
        return;
      }

      if (target.closest("[data-close-overlays]") || target.id === "drawer-backdrop") {
        closeAllOverlays();
        return;
      }

      const interestBtn = target.closest("[data-express-interest]");
      if (interestBtn) {
        const id = interestBtn.getAttribute("data-express-interest");
        openPollModal(id);
      }
    });

    window.addEventListener("taru:interest-updated", (e) => {
      syncAllPollCheckboxes(e.detail);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllOverlays();
    });

    const searchInput = document.getElementById("search-input");
    const searchResults = document.getElementById("search-results");
    if (searchInput && searchResults) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchResults.innerHTML = "";
          return;
        }
        const matches = Store.getProducts().filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.subtitle.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
        if (!matches.length) {
          searchResults.innerHTML = `<p style="color:var(--color-ink-muted);font-size:var(--text-sm);">No matching previews found.</p>`;
          return;
        }
        searchResults.innerHTML = matches
          .slice(0, 4)
          .map(
            (p) => `
          <a href="product.html?id=${encodeURIComponent(p.id)}" style="display:flex;gap:0.75rem;align-items:center;border:1px solid var(--color-border);padding:0.5rem;">
            <img src="${safeImageSrc(p.images[0])}" alt="${escapeHtml(p.name)}" style="width:52px;aspect-ratio:3/4;object-fit:cover;" />
            <div>
              <div style="font-family:var(--font-display);font-size:1.05rem;">${escapeHtml(p.name)}</div>
              <div style="font-size:var(--text-xs);color:var(--color-ink-muted);">${escapeHtml(p.launchStatus || "Coming Soon")}</div>
            </div>
          </a>
        `
          )
          .join("");
      });
    }
  }

  /* ------------------------------------------------------------------------
     LEAD PRODUCT INTEREST & PRICE RANGE POLL (SHARED BY INLINE + MODAL)
     ------------------------------------------------------------------------ */
  function renderPollWidget(container, options = {}) {
    if (!container) return;
    const idPrefix = options.idPrefix || "inline";
    const showHeader = options.showHeader !== false;

    const cfg = Store.getConfig();
    const pollCfg = cfg.poll || {};
    const products = Store.getProducts();

    const params = new URLSearchParams(window.location.search);
    const interestParam = params.get("interest");
    if (interestParam) {
      Store.addInterest(interestParam);
    }
    const preselected = new Set(Store.loadSelectedInterests());

    const productCheckboxes = products
      .map((p) => {
        const checked = preselected.has(p.id) ? "checked" : "";
        return `
        <label class="poll-product-option">
          <input type="checkbox" name="pollProducts" value="${escapeHtml(p.id)}" ${checked} />
          <span class="poll-product-option__card">
            <img src="${safeImageSrc(p.images[0])}" alt="${escapeHtml(p.name)}" loading="lazy" />
            <span class="poll-product-option__text">
              <strong>${escapeHtml(p.name)}</strong>
              <small>${escapeHtml(p.subtitle)}</small>
            </span>
            <span class="poll-product-option__check" aria-hidden="true">&#10003;</span>
          </span>
        </label>
      `;
      })
      .join("");

    const priceCards = (pollCfg.priceRanges || [])
      .map(
        (tier, idx) => `
      <label class="poll-price-option">
        <input type="radio" name="priceRange" value="${escapeHtml(tier.id)}" ${idx === 1 ? "checked" : ""} />
        <span class="poll-price-option__box">
          <strong>${escapeHtml(tier.label)}</strong>
          <small>${escapeHtml(tier.hint || "")}</small>
        </span>
      </label>
    `
      )
      .join("");

    const intentOptions = (pollCfg.intentLevels || [])
      .map((lvl) => `<option value="${escapeHtml(lvl)}">${escapeHtml(lvl)}</option>`)
      .join("");

    const headerHtml = showHeader
      ? `
      <div class="poll-header">
        <span class="eyebrow">${escapeHtml(pollCfg.eyebrow || "PRE-LAUNCH POLL")}</span>
        <h2 class="heading-display poll-header__title">${escapeHtml(pollCfg.title || "Pre-Launch Poll")}</h2>
        <p class="poll-header__subtitle">${escapeHtml(pollCfg.subtitle || "")}</p>
      </div>`
      : `<p class="poll-modal__intro">${escapeHtml(pollCfg.subtitle || "")}</p>`;

    container.innerHTML = `
      ${headerHtml}

      <form class="poll-card" id="${idPrefix}-poll-form" novalidate>
        <div class="poll-step">
          <h3 class="heading-display poll-step__title">1. Which products are you interested in?</h3>
          <p class="poll-step__hint">Select one or more pieces from our pre-launch lineup.</p>
          <div class="poll-products-grid">${productCheckboxes}</div>
        </div>

        <div class="poll-step">
          <h3 class="heading-display poll-step__title">2. Preferred Price Range Poll</h3>
          <p class="poll-step__hint">What price bracket feels most comfortable for your selected item(s)?</p>
          <div class="poll-price-grid">${priceCards}</div>
        </div>

        <div class="poll-step">
          <h3 class="heading-display poll-step__title">3. Launch Notification &amp; Feedback</h3>
          <div class="form-grid">
            <div class="form-field">
              <label for="${idPrefix}-poll-name">Your Name</label>
              <input id="${idPrefix}-poll-name" name="leadName" type="text" required placeholder="Full name" />
            </div>
            <div class="form-field">
              <label for="${idPrefix}-poll-email">Email Address *</label>
              <input id="${idPrefix}-poll-email" name="leadEmail" type="email" required placeholder="you@example.com" />
            </div>
            <div class="form-field">
              <label for="${idPrefix}-poll-phone">WhatsApp / Phone (Optional)</label>
              <input id="${idPrefix}-poll-phone" name="leadPhone" type="tel" placeholder="+91 98765 43210" />
            </div>
            <div class="form-field">
              <label for="${idPrefix}-poll-intent">Purchase Interest</label>
              <select id="${idPrefix}-poll-intent" name="purchaseIntent">
                ${intentOptions}
              </select>
            </div>
            <div class="form-field form-field--full">
              <label for="${idPrefix}-poll-notes">Any suggestions or bundle requests? (Optional)</label>
              <textarea id="${idPrefix}-poll-notes" name="notes" rows="2" placeholder="Tell us what finishes, gift packs, or price expectations you have..."></textarea>
            </div>
          </div>
        </div>

        <div class="poll-actions">
          <button type="submit" class="btn btn--primary btn--full" id="${idPrefix}-poll-submit-btn">
            Submit Pre-Launch Poll
          </button>
          <p class="form-feedback" id="${idPrefix}-poll-feedback" aria-live="polite"></p>
        </div>
      </form>

      <div class="poll-confirmation" id="${idPrefix}-poll-confirmation" hidden></div>
    `;

    const form = document.getElementById(`${idPrefix}-poll-form`);
    const confirmation = document.getElementById(`${idPrefix}-poll-confirmation`);
    const feedback = document.getElementById(`${idPrefix}-poll-feedback`);

    form?.querySelectorAll('input[name="pollProducts"]').forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const selected = Array.from(
          form.querySelectorAll('input[name="pollProducts"]:checked')
        ).map((el) => el.value);
        Store.saveSelectedInterests(selected);
      });
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (feedback) {
        feedback.textContent = "";
        feedback.style.color = "var(--color-badge-sale)";
      }

      const selectedProductIds = Array.from(
        form.querySelectorAll('input[name="pollProducts"]:checked')
      ).map((el) => el.value);
      const priceTierId = form.querySelector('input[name="priceRange"]:checked')?.value || "";
      const tierObj = (pollCfg.priceRanges || []).find((t) => t.id === priceTierId);

      const leadName = document.getElementById(`${idPrefix}-poll-name`)?.value.trim() || "";
      const leadEmail = document.getElementById(`${idPrefix}-poll-email`)?.value.trim() || "";
      const leadPhone = document.getElementById(`${idPrefix}-poll-phone`)?.value.trim() || "";
      const purchaseIntent = document.getElementById(`${idPrefix}-poll-intent`)?.value || "";
      const notes = document.getElementById(`${idPrefix}-poll-notes`)?.value.trim() || "";

      if (!leadName) {
        if (feedback) feedback.textContent = "Please enter your name.";
        return;
      }

      const submitBtn = document.getElementById(`${idPrefix}-poll-submit-btn`);
      if (submitBtn) submitBtn.disabled = true;

      try {
        const record = await window.TaruPollAdapter.submitPoll({
          name: leadName,
          email: leadEmail,
          phone: leadPhone,
          products: selectedProductIds,
          priceRange: priceTierId,
          priceRangeLabel: tierObj?.label || priceTierId,
          purchaseIntent,
          notes
        });

        pollSubmittedThisVisit = true;
        cancelPollPopupTimer();

        const selectedNames = selectedProductIds
          .map((pid) => products.find((p) => p.id === pid)?.name || pid)
          .map((n) => `<li>${escapeHtml(n)}</li>`)
          .join("");

        const monogramHtml = cfg.brand?.logo?.monogramUrl
          ? `<img src="${safeImageSrc(cfg.brand.logo.monogramUrl)}" alt="Taru monogram" style="width:44px;height:44px;margin-bottom:0.85rem;" />`
          : "";

        form.hidden = true;
        if (confirmation) {
          confirmation.hidden = false;
          confirmation.innerHTML = `
            ${monogramHtml}
            <span class="eyebrow">PRE-LAUNCH POLL RECORDED · ${escapeHtml(record.id)}</span>
            <h3 class="heading-display" style="font-size:2rem;margin-bottom:0.75rem;">Thank you, ${escapeHtml(record.name)}.</h3>
            <p style="color:var(--color-ink-muted);margin-bottom:1.5rem;">
              We have noted your pre-launch interest and price preference under <strong>${escapeHtml(record.email)}</strong>. We will write when our first batch opens.
            </p>
            <div class="poll-summary-box">
              <div>
                <span class="pdp-label">Selected objects</span>
                <ul class="pdp-details" style="border:none;padding-top:0;">${selectedNames}</ul>
              </div>
              <div>
                <span class="pdp-label">Voted price range</span>
                <p style="font-size:var(--text-lg);font-weight:600;">${escapeHtml(record.priceRangeLabel)}</p>
                <p style="font-size:var(--text-xs);color:var(--color-ink-muted);margin-top:0.35rem;">${escapeHtml(record.purchaseIntent)}</p>
              </div>
            </div>
            <button type="button" class="btn btn--outline" id="${idPrefix}-poll-reset-btn" style="margin-top:1.5rem;">
              Edit or submit another response
            </button>
          `;

          document.getElementById(`${idPrefix}-poll-reset-btn`)?.addEventListener("click", () => {
            confirmation.hidden = true;
            form.hidden = false;
          });
        }
      } catch (err) {
        if (feedback) feedback.textContent = err.message || "Unable to submit poll.";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  function renderPollSection() {
    const shell = document.getElementById("poll-shell");
    if (shell) {
      renderPollWidget(shell, { idPrefix: "inline", showHeader: true });
    }
  }

  function schedulePollPopup() {
    if (typeof window.TaruPollAdapter === "undefined") return;
    const delayMs = Store.getConfig().poll?.popupDelayMs ?? 3000;
    pollPopupTimer = setTimeout(() => {
      const anyOverlayOpen = document.querySelector(
        ".mobile-drawer.is-open, .search-overlay.is-open, .poll-modal.is-open"
      );
      if (!anyOverlayOpen && !pollSubmittedThisVisit) {
        openPollModal();
      }
    }, delayMs);
  }

  /* ------------------------------------------------------------------------
     PAGE CONTROLLERS
     ------------------------------------------------------------------------ */
  function initHomePage() {
    const cfg = Store.getConfig();
    const hero = cfg.hero || {};

    const heroVideo = document.getElementById("hero-video");
    const heroVideoSrc = document.getElementById("hero-video-source");
    if (heroVideo && hero.posterImage) {
      heroVideo.poster = safeImageSrc(hero.posterImage);
    }
    if (heroVideoSrc && hero.video) {
      heroVideoSrc.src = safeImageSrc(hero.video);
      heroVideo?.load();
    }
    const heroEyebrow = document.getElementById("hero-eyebrow");
    const heroTitle = document.getElementById("hero-title");
    const heroSub = document.getElementById("hero-subtitle");
    const heroPrimary = document.getElementById("hero-primary-cta");
    const heroSecondary = document.getElementById("hero-secondary-cta");
    if (heroEyebrow) heroEyebrow.textContent = hero.eyebrow || "";
    if (heroTitle) heroTitle.textContent = hero.headline || "";
    if (heroSub) heroSub.textContent = hero.subheadline || "";
    if (heroPrimary && hero.primaryCta) {
      heroPrimary.textContent = hero.primaryCta.label;
      heroPrimary.href = hero.primaryCta.href;
    }
    if (heroSecondary && hero.secondaryCta) {
      heroSecondary.textContent = hero.secondaryCta.label;
      heroSecondary.href = hero.secondaryCta.href;
    }

    const colGrid = document.getElementById("collections-grid");
    if (colGrid) {
      colGrid.innerHTML = (cfg.collections || [])
        .map(
          (col) => `
        <a class="collection-card" href="${escapeHtml(col.href)}">
          <img class="collection-card__img" src="${safeImageSrc(col.image)}" alt="${escapeHtml(col.title)}" loading="lazy" />
          <div class="collection-card__overlay">
            <h3 class="collection-card__title">${escapeHtml(col.title)}</h3>
            <p class="collection-card__subtitle">${escapeHtml(col.subtitle)}</p>
          </div>
        </a>
      `
        )
        .join("");
    }

    const sigGrid = document.getElementById("signatures-grid");
    if (sigGrid) {
      const sigProducts = Store.getProducts().filter((p) => p.isSignature).slice(0, 4);
      sigGrid.innerHTML = sigProducts.map(createProductCardHTML).join("");
    }

    const edWrap = document.getElementById("editorial-feature");
    if (edWrap && cfg.editorialFeature) {
      const ed = cfg.editorialFeature;
      const quoteHtml = ed.quote
        ? `<p class="editorial-split__quote">${escapeHtml(ed.quote)}</p>`
        : "";
      edWrap.innerHTML = `
        <div class="editorial-split__media">
          <img src="${safeImageSrc(ed.image)}" alt="${escapeHtml(ed.imageAlt || "")}" loading="lazy" />
        </div>
        <div class="editorial-split__body">
          <span class="eyebrow">${escapeHtml(ed.eyebrow)}</span>
          <h2 class="heading-display editorial-split__title">${escapeHtml(ed.title)}</h2>
          ${(ed.paragraphs || []).map((p) => `<p class="editorial-split__text">${escapeHtml(p)}</p>`).join("")}
          ${quoteHtml}
          <a class="btn btn--outline editorial-split__cta" href="${escapeHtml(ed.cta?.href || "about.html")}">
            ${escapeHtml(ed.cta?.label || "Read our story")}
          </a>
        </div>
      `;
    }

    const pillarsWrap = document.getElementById("value-pillars");
    if (pillarsWrap) {
      pillarsWrap.innerHTML = (cfg.valuePillars || [])
        .map(
          (p) => `
        <div>
          <h3 class="pillar__title">${escapeHtml(p.title)}</h3>
          <p class="pillar__detail">${escapeHtml(p.detail)}</p>
        </div>
      `
        )
        .join("");
    }

    renderPollSection();
  }

  function initShopPage() {
    const grid = document.getElementById("shop-product-grid");
    const countEl = document.getElementById("shop-count");
    const sortSelect = document.getElementById("sort-select");
    const filterButtons = Array.from(document.querySelectorAll("#category-filters .filter-pill"));
    if (!grid) return;

    const params = new URLSearchParams(window.location.search);
    let activeCategory = params.get("category") || "all";
    let activeSort = "featured";

    function syncFilterButtons() {
      filterButtons.forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-category") === activeCategory);
      });
    }

    function renderGrid() {
      let items = [...Store.getProducts()];
      if (activeCategory !== "all") {
        items = items.filter((p) => p.category === activeCategory);
      }
      if (activeSort === "alpha-asc") items.sort((a, b) => a.name.localeCompare(b.name));
      if (activeSort === "alpha-desc") items.sort((a, b) => b.name.localeCompare(a.name));

      if (countEl) {
        countEl.textContent = `${items.length} ${items.length === 1 ? "Preview" : "Previews"}`;
      }
      grid.innerHTML = items.length
        ? items.map(createProductCardHTML).join("")
        : `<p style="color:var(--color-ink-muted);">No items found in this collection.</p>`;
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-category") || "all";
        syncFilterButtons();
        renderGrid();
      });
    });

    sortSelect?.addEventListener("change", (e) => {
      activeSort = e.target.value;
      renderGrid();
    });

    syncFilterButtons();
    renderGrid();
  }

  function initProductPage() {
    const container = document.getElementById("pdp-container");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    const products = Store.getProducts();
    const product = products.find((p) => p.id === id) || products[0];
    if (!product) return;

    document.title = `${product.name} Preview — Project Taru`;
    const crumb = document.getElementById("pdp-breadcrumb-name");
    if (crumb) crumb.textContent = product.name;

    const thumbsHtml = product.images
      .map(
        (img, idx) => `
      <button type="button" class="pdp-thumb ${idx === 0 ? "is-active" : ""}" data-thumb-src="${safeImageSrc(img)}" aria-label="View image ${idx + 1}">
        <img src="${safeImageSrc(img)}" alt="${escapeHtml(product.name)} angle ${idx + 1}" />
      </button>
    `
      )
      .join("");

    const variantsHtml = (product.variants || [])
      .map(
        (v) => `<span class="variant-chip">${escapeHtml(v)}</span>`
      )
      .join("");

    container.innerHTML = `
      <div class="pdp-gallery">
        <div class="pdp-thumbs">${thumbsHtml}</div>
        <div class="pdp-main-media">
          <img id="pdp-main-img" src="${safeImageSrc(product.images[0])}" alt="${escapeHtml(product.name)}" />
        </div>
      </div>

      <div class="pdp-info">
        <span class="eyebrow">${escapeHtml(product.category.replace("-", " "))} • PRE-LAUNCH PREVIEW</span>
        <h1 class="heading-display pdp-title">${escapeHtml(product.name)}</h1>
        <p class="pdp-subtitle">${escapeHtml(product.subtitle)}</p>

        <div class="pdp-prelaunch-banner">
          <strong>${escapeHtml(product.launchStatus || "Coming Soon")}</strong>
          <span>Not yet open for purchase — vote on this piece &amp; its launch price in our poll.</span>
        </div>

        <div class="pdp-variants">
          <span class="pdp-label">Planned Editions</span>
          <div class="variant-list">${variantsHtml}</div>
        </div>

        <div class="pdp-qty-row">
          <button type="button" class="btn btn--primary btn--full" data-express-interest="${escapeHtml(product.id)}">
            Express Interest &amp; Vote Price Range
          </button>
        </div>

        <p class="pdp-description">${escapeHtml(product.description)}</p>

        <ul class="pdp-details">
          ${(product.details || []).map((d) => `<li>${escapeHtml(d)}</li>`).join("")}
        </ul>
      </div>
    `;

    container.querySelectorAll("[data-thumb-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        container.querySelectorAll("[data-thumb-src]").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const mainImg = document.getElementById("pdp-main-img");
        if (mainImg) mainImg.src = btn.getAttribute("data-thumb-src");
      });
    });

    const relatedGrid = document.getElementById("related-grid");
    if (relatedGrid) {
      const related = products.filter((p) => p.id !== product.id).slice(0, 4);
      relatedGrid.innerHTML = related.map(createProductCardHTML).join("");
    }
  }

  function initAboutPage() {
    const cfg = Store.getConfig();
    const aboutSplit = document.getElementById("about-editorial");
    if (aboutSplit && cfg.editorialFeature) {
      const ed = cfg.editorialFeature;
      aboutSplit.innerHTML = `
        <div class="editorial-split__media">
          <img src="${safeImageSrc(ed.image)}" alt="${escapeHtml(ed.imageAlt || "")}" />
        </div>
        <div class="editorial-split__body">
          <span class="eyebrow">${escapeHtml(ed.eyebrow)}</span>
          <h2 class="heading-display editorial-split__title">${escapeHtml(ed.title)}</h2>
          ${(ed.paragraphs || []).map((p) => `<p class="editorial-split__text">${escapeHtml(p)}</p>`).join("")}
        </div>
      `;
    }

    const contactDetails = document.getElementById("contact-details");
    if (contactDetails && cfg.contact) {
      contactDetails.innerHTML = `
        <div><strong>Customer Care:</strong> ${escapeHtml(cfg.contact.email)}</div>
        <div><strong>Phone / WhatsApp:</strong> ${escapeHtml(cfg.contact.phone)}</div>
        <div><strong>Studio:</strong> ${escapeHtml(cfg.contact.address)}</div>
        <div><strong>Hours:</strong> ${escapeHtml(cfg.contact.hours)}</div>
      `;
    }

    document.getElementById("contact-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("contact-feedback");
      if (fb) fb.textContent = "Inquiry captured in preview mode. Connect a form handler (e.g. Formspree / PHP) on GoDaddy.";
      e.target.reset();
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderSharedOverlays();
    initAnnouncements();
    bindGlobalEvents();

    const page = document.body.getAttribute("data-page");
    if (page === "home") initHomePage();
    if (page === "shop") initShopPage();
    if (page === "product") initProductPage();
    if (page === "about") initAboutPage();

    schedulePollPopup();
  });
})();
