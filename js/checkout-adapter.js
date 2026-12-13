/**
 * PROJECT TARU — PAYMENT GATEWAY ADAPTER
 * --------------------------------------------------------------------------
 * GoDaddy static hosting serves HTML/CSS/JS directly. When you integrate a
 * live payment gateway later, keep your secret keys on a backend/serverless
 * endpoint (e.g. GoDaddy PHP endpoint, Cloudflare Worker, or Vercel Function)
 * and wire `createOrderUrl` / `verifyPaymentUrl` below.
 */

window.TaruCheckoutAdapter = {
  // Configure your future live endpoints here:
  endpoints: {
    razorpayCreateOrder: "/api/create-razorpay-order.php",
    razorpayVerify: "/api/verify-razorpay-payment.php",
    stripeCreateSession: "/api/create-stripe-session.php"
  },

  /**
   * Process checkout through the selected gateway.
   * Currently runs a preview simulation so the UI flow can be tested end-to-end.
   */
  async processPayment({ gateway, customer, totals }) {
    if (!totals || totals.items.length === 0) {
      throw new Error("Your bag is empty. Add items before checking out.");
    }

    // ------------------------------------------------------------------
    // FUTURE LIVE INTEGRATION HOOKS:
    // 1. RAZORPAY:
    //    - Call endpoints.razorpayCreateOrder -> receive { order_id, key_id }
    //    - Load https://checkout.razorpay.com/v1/checkout.js
    //    - Open `new window.Razorpay({ key, order_id, amount, handler })`
    //    - Verify signature at endpoints.razorpayVerify
    //
    // 2. STRIPE:
    //    - Call endpoints.stripeCreateSession -> receive { checkoutUrl }
    //    - Redirect `window.location.href = checkoutUrl`
    // ------------------------------------------------------------------

    await new Promise((resolve) => setTimeout(resolve, 450));

    const orderRef = `TARU-${Date.now().toString().slice(-6)}`;
    return {
      status: "preview_confirmed",
      gateway,
      orderRef,
      amount: totals.total,
      customerName: customer.fullName,
      message:
        gateway === "cod"
          ? `Order ${orderRef} recorded (Cash on Delivery preview).`
          : `Order ${orderRef} simulated via ${gateway.toUpperCase()} adapter. Connect your live API keys in js/checkout-adapter.js when ready.`
    };
  }
};
