// Squelette Cloudflare Worker : création de session Stripe Checkout (mode test)
// Définis STRIPE_SECRET_KEY dans les variables d'environnement de Cloudflare (jamais dans le code).
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
    return new Response(JSON.stringify({ ok: true, message: 'Endpoint create-payment prêt à être relié à Stripe.' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
