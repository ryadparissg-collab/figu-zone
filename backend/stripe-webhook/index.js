// Squelette Cloudflare Worker : réception des notifications Webhook Stripe
// Définis STRIPE_WEBHOOK_SECRET dans les variables d'environnement de Cloudflare.
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Method Not Allowed', { status: 405 });
    return new Response('ok', { status: 200 });
  }
};
