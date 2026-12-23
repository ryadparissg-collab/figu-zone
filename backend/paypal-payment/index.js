// Squelette Cloudflare Worker : création / capture de commande PayPal (Sandbox)
// Définis PAYPAL_CLIENT_ID et PAYPAL_CLIENT_SECRET dans Cloudflare.
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
    return new Response(JSON.stringify({ ok: true, message: 'Endpoint paypal-payment prêt à être relié à PayPal.' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
