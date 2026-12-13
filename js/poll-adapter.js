/**
 * PROJECT TARU — PRE-LAUNCH POLL ADAPTER
 * --------------------------------------------------------------------------
 * Handles lead product-interest & price-range poll submissions.
 * Works out-of-the-box in browser preview mode (localStorage), and can post
 * directly to a GoDaddy PHP endpoint, Formspree, or Google Apps Script webhook
 * by setting `endpointUrl` below.
 */

window.TaruPollAdapter = {
  // Optional live endpoint (e.g. "https://formspree.io/f/your-id" or "/api/submit-poll.php")
  endpointUrl: "",
  storageKey: "taru_poll_responses_v1",

  getStoredResponses() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  },

  async submitPoll(payload) {
    if (!payload.products || payload.products.length === 0) {
      throw new Error("Please select at least one product you are interested in.");
    }
    if (!payload.priceRange) {
      throw new Error("Please select a preferred price range.");
    }
    if (!payload.email) {
      throw new Error("Please enter your email address so we can notify you at launch.");
    }

    const record = {
      id: `POLL-${Date.now().toString().slice(-6)}`,
      submittedAt: new Date().toISOString(),
      ...payload
    };

    // If a live backend/webhook URL is configured, POST JSON there too
    if (this.endpointUrl) {
      const res = await fetch(this.endpointUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(record)
      });
      if (!res.ok) {
        throw new Error("Could not submit your poll response right now. Please try again.");
      }
    }

    const existing = this.getStoredResponses();
    existing.push(record);
    localStorage.setItem(this.storageKey, JSON.stringify(existing));

    return record;
  }
};
