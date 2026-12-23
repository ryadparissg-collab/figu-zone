// Squelette d'API admin (à protéger par authentification avant mise en ligne)
export default {
  async fetch() {
    return new Response(JSON.stringify({ status: 'admin-placeholder' }), {
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
