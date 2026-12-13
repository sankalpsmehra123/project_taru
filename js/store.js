/**
 * PROJECT TARU — CATALOG & PRE-LAUNCH INTEREST STORE
 * Provides catalog lookup and quick interest selection helpers (no buy/cart flow).
 */

(function () {
  const INTEREST_STORAGE_KEY = "taru_prelaunch_interests_v1";

  function getConfig() {
    return window.TARU_CONFIG || {};
  }

  function getProducts() {
    return Array.isArray(window.TARU_PRODUCTS) ? window.TARU_PRODUCTS : [];
  }

  function loadSelectedInterests() {
    try {
      const raw = localStorage.getItem(INTEREST_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveSelectedInterests(ids) {
    const unique = Array.from(new Set(ids));
    localStorage.setItem(INTEREST_STORAGE_KEY, JSON.stringify(unique));
    window.dispatchEvent(new CustomEvent("taru:interest-updated", { detail: unique }));
    return unique;
  }

  function addInterest(productId) {
    const current = loadSelectedInterests();
    if (!current.includes(productId)) {
      current.push(productId);
    }
    return saveSelectedInterests(current);
  }

  window.TaruStore = {
    getConfig,
    getProducts,
    loadSelectedInterests,
    saveSelectedInterests,
    addInterest
  };
})();
