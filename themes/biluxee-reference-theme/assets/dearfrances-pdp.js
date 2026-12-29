(() => {
  const initStickyBar = (bar) => {
    if (!bar || bar.dataset.initialized === 'true') return;
    bar.dataset.initialized = 'true';

    const sectionId = bar.dataset.sectionId;
    const productFormId = bar.dataset.productFormId;
    const stickySelect = bar.querySelector('[data-sticky-variant-select]');
    const stickyBtn = bar.querySelector('[data-sticky-add-to-bag]');
    const stickyPrice = bar.querySelector(`#StickyBarPrice-${sectionId}`);
    const mainSubmitBtn = document.getElementById(`ProductSubmitButton-${sectionId}`);
    const mainForm = document.getElementById(productFormId);
    const productInfo = document.getElementById(`MainProduct-${sectionId}`);

    if (mainSubmitBtn && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            bar.classList.toggle('is-visible', !entry.isIntersecting);
          });
        },
        { threshold: 0.1 }
      );
      observer.observe(mainSubmitBtn);
    } else {
      bar.classList.add('is-visible');
    }

    const syncStickyFromMain = (variant) => {
      if (!variant) {
        if (stickyBtn) {
          stickyBtn.disabled = true;
          stickyBtn.textContent = (window.variantStrings?.unavailable || 'Unavailable').toUpperCase();
        }
        return;
      }

      if (stickySelect && String(stickySelect.value) !== String(variant.id)) {
        stickySelect.value = String(variant.id);
      }

      const selectedOpt = stickySelect?.options[stickySelect.selectedIndex];
      if (stickyPrice && selectedOpt?.dataset.price) {
        stickyPrice.textContent = selectedOpt.dataset.price;
      }

      if (stickyBtn) {
        if (variant.available) {
          stickyBtn.disabled = false;
          stickyBtn.textContent = (window.variantStrings?.addToCart || 'Add to bag').toUpperCase();
        } else {
          stickyBtn.disabled = true;
          stickyBtn.textContent = (window.variantStrings?.soldOut || 'Sold out').toUpperCase();
        }
      }
    };

    if (typeof subscribe === 'function' && window.PUB_SUB_EVENTS?.variantChange) {
      subscribe(PUB_SUB_EVENTS.variantChange, (event) => {
        if (event?.data?.sectionId === sectionId) {
          syncStickyFromMain(event.data.variant);
        }
      });
    }

    stickySelect?.addEventListener('change', () => {
      const variantId = stickySelect.value;
      const selectedOpt = stickySelect.options[stickySelect.selectedIndex];
      const isAvailable = selectedOpt?.dataset.available === 'true';

      if (stickyPrice && selectedOpt?.dataset.price) {
        stickyPrice.textContent = selectedOpt.dataset.price;
      }

      if (stickyBtn) {
        stickyBtn.disabled = !isAvailable;
        stickyBtn.textContent = isAvailable
          ? (window.variantStrings?.addToCart || 'Add to bag').toUpperCase()
          : (window.variantStrings?.soldOut || 'Sold out').toUpperCase();
      }

      if (mainForm) {
        const variantInput = mainForm.querySelector('input.product-variant-id');
        if (variantInput) {
          variantInput.value = variantId;
          variantInput.disabled = !isAvailable;
        }
      }

      // Sync dropdown option selectors if single-option product
      if (productInfo && selectedOpt) {
        const mainSelects = productInfo.querySelectorAll('variant-selects select.select__select');
        const optionParts = selectedOpt.textContent.split('—')[0].trim().split(' / ');
        mainSelects.forEach((selectEl, idx) => {
          if (optionParts[idx]) {
            const match = Array.from(selectEl.options).find(
              (o) => o.value.trim() === optionParts[idx].trim() || o.textContent.trim() === optionParts[idx].trim()
            );
            if (match && selectEl.value !== match.value) {
              selectEl.value = match.value;
            }
          }
        });
      }
    });

    stickyBtn?.addEventListener('click', () => {
      if (mainSubmitBtn && !mainSubmitBtn.disabled) {
        mainSubmitBtn.click();
      } else if (mainForm) {
        mainForm.requestSubmit();
      }
    });
  };

  const CATALOG_CACHE_KEY = 'biluxee_catalog_products_v1';
  const CATALOG_CACHE_TTL = 5 * 60 * 1000;
  let catalogFetchPromise = null;

  const normalizeRootUrl = (rootUrl) => {
    if (!rootUrl) return '/';
    return rootUrl.endsWith('/') ? rootUrl : `${rootUrl}/`;
  };

  const toSmallImageUrl = (url) => {
    if (!url || typeof url !== 'string') return '';
    if (url.includes('width=')) return url;
    return `${url}${url.includes('?') ? '&' : '?'}width=120`;
  };

  const parseTitleParts = (title) => {
    const raw = String(title || '').trim();
    const delimiters = [',', ' — ', ' – ', ' - ', ' | '];
    for (const delim of delimiters) {
      if (raw.includes(delim)) {
        const parts = raw.split(delim);
        const base = parts[0].trim();
        const shade = parts.slice(1).join(delim).trim();
        return { base, shade: shade || raw };
      }
    }
    const firstSpace = raw.indexOf(' ');
    if (firstSpace === -1) {
      return { base: raw, shade: raw };
    }
    return {
      base: raw.slice(0, firstSpace).trim(),
      shade: raw.slice(firstSpace + 1).trim() || raw,
    };
  };

  const extractShade = (title, baseDown) => {
    const raw = String(title || '').trim();
    const delimiters = [',', ' — ', ' – ', ' - ', ' | '];
    for (const delim of delimiters) {
      if (raw.includes(delim)) {
        const last = raw.split(delim).pop().trim();
        if (last) return last;
      }
    }
    const rawDown = raw.toLowerCase();
    if (baseDown && rawDown.startsWith(baseDown)) {
      const rest = raw.slice(baseDown.length).replace(/^[\s,\-–—|]+/, '').trim();
      return rest || raw;
    }
    return raw;
  };

  const detectGenderFromTags = (tags) => {
    const list = Array.isArray(tags)
      ? tags
      : typeof tags === 'string'
        ? tags.split(',')
        : [];
    for (const tag of list) {
      const t = String(tag || '').trim().toLowerCase();
      if (t === 'men' || t === 'mens' || t === "men's") return 'men';
      if (t === 'women' || t === 'womens' || t === "women's") return 'women';
    }
    return '';
  };

  const matchesBaseStyle = (candidateTitle, baseDown) => {
    if (!candidateTitle || !baseDown) return false;
    const raw = String(candidateTitle).trim();
    const rawDown = raw.toLowerCase();
    const parsed = parseTitleParts(raw);
    if (parsed.base.toLowerCase() === baseDown) return true;
    if (rawDown === baseDown) return true;
    if (rawDown.startsWith(`${baseDown} `) || rawDown.startsWith(`${baseDown},`) || rawDown.startsWith(`${baseDown}-`)) {
      return true;
    }
    return false;
  };

  const fetchCatalogProducts = (rootUrl) => {
    try {
      const cachedRaw = window.sessionStorage.getItem(CATALOG_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Array.isArray(cached.products) && Date.now() - cached.ts < CATALOG_CACHE_TTL) {
          return Promise.resolve(cached.products);
        }
      }
    } catch (_) {
      // Ignore storage errors (private browsing, quota)
    }

    if (catalogFetchPromise) return catalogFetchPromise;

    catalogFetchPromise = (async () => {
      const all = [];
      for (let page = 1; page <= 4; page += 1) {
        const res = await fetch(`${rootUrl}products.json?limit=250&page=${page}`, {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) break;
        const data = await res.json();
        const batch = Array.isArray(data?.products) ? data.products : [];
        if (batch.length === 0) break;
        batch.forEach((p) => {
          all.push({
            id: p.id,
            handle: p.handle,
            title: p.title,
            url: `${rootUrl}products/${p.handle}`,
            image: p.images && p.images[0] ? p.images[0].src : '',
            tags: p.tags || [],
            available: Array.isArray(p.variants) ? p.variants.some((v) => v.available) : true,
          });
        });
        if (batch.length < 250) break;
      }

      try {
        window.sessionStorage.setItem(
          CATALOG_CACHE_KEY,
          JSON.stringify({ ts: Date.now(), products: all })
        );
      } catch (_) {
        // Ignore storage errors
      }
      return all;
    })().catch(() => []);

    return catalogFetchPromise;
  };

  const fetchSuggestCandidates = async (rootUrl, baseName) => {
    try {
      const params = new URLSearchParams({
        q: baseName,
        'resources[type]': 'product',
        'resources[limit]': '10',
        'resources[options][unavailable_products]': 'last',
        'resources[options][fields]': 'title',
      });
      const res = await fetch(`${rootUrl}search/suggest.json?${params.toString()}`, {
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) return { items: [], hitLimit: false };
      const data = await res.json();
      const rawProducts = data?.resources?.results?.products || [];
      const items = rawProducts.map((p) => ({
        id: p.id,
        handle: p.handle,
        title: p.title,
        url: p.url || `${rootUrl}products/${p.handle}`,
        image:
          typeof p.featured_image === 'object' && p.featured_image
            ? p.featured_image.url
            : p.image || '',
        tags: p.tags || [],
        available: p.available !== false,
      }));
      return { items, hitLimit: rawProducts.length >= 10 };
    } catch (_) {
      return { items: [], hitLimit: true };
    }
  };

  const bindColorwayPreview = (container) => {
    if (!container || container.dataset.previewBound === 'true') return;
    container.dataset.previewBound = 'true';
    const selectedEl = container.querySelector('[data-colorway-selected]');
    const defaultShade = container.dataset.currentShade || '';
    if (!selectedEl || !defaultShade) return;

    const resetShade = () => {
      selectedEl.textContent = defaultShade;
    };

    container.querySelectorAll('.df-colorways__item').forEach((item) => {
      const shadeName = item.dataset.colorwayName;
      if (!shadeName) return;
      item.addEventListener('mouseenter', () => {
        selectedEl.textContent = shadeName;
      });
      item.addEventListener('focus', () => {
        selectedEl.textContent = shadeName;
      });
      item.addEventListener('blur', resetShade);
    });
    container.addEventListener('mouseleave', resetShade);
  };

  const renderColorways = (container, siblings, currentId, label, displayStyle, currentShade) => {
    const labelSpan = document.createElement('span');
    labelSpan.className = 'df-colorways__label';
    labelSpan.appendChild(document.createTextNode(`${label}: `));

    const selectedStrong = document.createElement('strong');
    selectedStrong.className = 'df-colorways__selected';
    selectedStrong.setAttribute('data-colorway-selected', '');
    selectedStrong.textContent = currentShade;
    labelSpan.appendChild(selectedStrong);

    const listEl = document.createElement('div');
    listEl.className = 'df-colorways__list';
    listEl.setAttribute('role', 'list');
    listEl.setAttribute('aria-label', `${label} options`);

    siblings.forEach((sib) => {
      const isActive = String(sib.id) === String(currentId) || sib.isCurrent === true;
      const link = document.createElement('a');
      link.href = sib.url;
      link.setAttribute('role', 'listitem');
      link.className = `df-colorways__item${isActive ? ' is-active' : ''}${sib.available === false ? ' is-sold-out' : ''}`;
      if (isActive) link.setAttribute('aria-current', 'page');
      link.title = sib.title;
      link.dataset.colorwayName = sib.shade;

      if (sib.image) {
        const img = document.createElement('img');
        img.src = toSmallImageUrl(sib.image);
        img.alt = sib.shade;
        img.className = 'df-colorways__thumb';
        img.loading = 'lazy';
        img.width = 64;
        img.height = 76;
        link.appendChild(img);
      } else {
        const placeholder = document.createElement('span');
        placeholder.className = 'df-colorways__thumb df-colorways__thumb--placeholder';
        placeholder.setAttribute('aria-hidden', 'true');
        placeholder.textContent = sib.shade.slice(0, 2);
        link.appendChild(placeholder);
      }

      if (displayStyle !== 'thumbnail_only') {
        const nameEl = document.createElement('span');
        nameEl.className = 'df-colorways__name';
        nameEl.textContent = sib.shade;
        link.appendChild(nameEl);
      }

      listEl.appendChild(link);
    });

    container.replaceChildren(labelSpan, listEl);
    container.hidden = false;
    bindColorwayPreview(container);
  };

  const initAutoColorways = async (container) => {
    if (!container || container.dataset.initialized === 'true') return;
    container.dataset.initialized = 'true';

    const baseName = (container.dataset.baseName || '').trim();
    const baseDown = baseName.toLowerCase();
    if (!baseDown) return;

    const currentId = container.dataset.productId || '';
    const currentHandle = (container.dataset.productHandle || '').trim();
    const currentTitle = (container.dataset.productTitle || '').trim();
    const currentShade = (container.dataset.currentShade || currentTitle).trim();
    const currentGender = (container.dataset.productGender || '').trim();
    const label = container.dataset.label || 'Shade';
    const displayStyle = container.dataset.displayStyle || 'thumbnail_with_name';
    const rootUrl = normalizeRootUrl(container.dataset.rootUrl || '/');

    const currentItem = {
      id: currentId,
      handle: currentHandle,
      title: currentTitle,
      url: container.dataset.currentUrl || window.location.pathname,
      image: container.dataset.currentImage || '',
      shade: currentShade,
      available: container.dataset.currentAvailable !== 'false',
      isCurrent: true,
    };

    const byHandle = new Map();
    if (currentHandle) {
      byHandle.set(currentHandle, currentItem);
    }

    const absorb = (candidates) => {
      candidates.forEach((cand) => {
        if (!cand || !cand.handle || !cand.title) return;
        if (cand.handle === currentHandle || String(cand.id) === String(currentId)) return;
        if (!matchesBaseStyle(cand.title, baseDown)) return;

        const candGender = detectGenderFromTags(cand.tags);
        if (currentGender && candGender && currentGender !== candGender) return;

        if (!byHandle.has(cand.handle)) {
          byHandle.set(cand.handle, {
            id: cand.id,
            handle: cand.handle,
            title: cand.title,
            url: cand.url,
            image: cand.image || '',
            shade: extractShade(cand.title, baseDown),
            available: cand.available !== false,
            isCurrent: false,
          });
        }
      });
    };

    const suggestResult = await fetchSuggestCandidates(rootUrl, baseName);
    absorb(suggestResult.items);

    if (byHandle.size < 2 || suggestResult.hitLimit) {
      const catalog = await fetchCatalogProducts(rootUrl);
      absorb(catalog);
    }

    const siblings = Array.from(byHandle.values());
    if (siblings.length < 2) return;

    siblings.sort((a, b) => a.shade.localeCompare(b.shade, undefined, { sensitivity: 'base' }));
    renderColorways(container, siblings, currentId, label, displayStyle, currentShade);
  };

  const initPdpEnhancements = (root = document) => {
    root.querySelectorAll('.df-sticky-bar').forEach(initStickyBar);
    root.querySelectorAll('[data-colorways-block]:not([data-colorways-auto])').forEach(bindColorwayPreview);
    root.querySelectorAll('[data-colorways-auto]').forEach(initAutoColorways);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initPdpEnhancements(document));
  } else {
    initPdpEnhancements(document);
  }

  document.addEventListener('shopify:section:load', (e) => {
    initPdpEnhancements(e.target);
  });
})();
