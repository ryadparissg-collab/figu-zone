const PRODUCTS = [
  { id: 'shenron', name: 'Shenron', price: 20, height: '20 cm', box: 'Boîte incluse', desc: 'Figurine Shenron de 20 cm, livrée avec sa boîte.' },
  { id: 'zoro', name: 'Zoro', price: 25, height: '20 cm', box: 'Boîte incluse', desc: 'Figurine Zoro de 20 cm, livrée avec sa boîte.' },
  { id: 'gohan', name: 'Gohan', price: 20, height: '20 cm', box: 'Boîte incluse', desc: 'Figurine Gohan de 20 cm, livrée avec sa boîte.' },
  { id: 'trunks', name: 'Trunks', price: 20, height: '20 cm', box: 'Boîte incluse', desc: 'Figurine Trunks de 20 cm, livrée avec sa boîte.' },
  { id: 'goku-ssj4', name: 'Goku SSJ4', price: 20, height: '20 cm', box: 'Boîte incluse', desc: 'Figurine Goku SSJ4 de 20 cm, livrée avec sa boîte.' }
];

function getCart() {
  return JSON.parse(localStorage.getItem('figu_zone_cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('figu_zone_cart', JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (item) item.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
  alert('Produit ajouté au panier !');
}

function removeFromCart(productId) {
  const cart = getCart().filter(i => i.id !== productId);
  saveCart(cart);
  renderCart();
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const total = getCart().reduce((sum, i) => sum + i.qty, 0);
  badge.textContent = total;
}

function renderProducts(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = PRODUCTS.map(p => `
    <article class="card">
      <div class="card-img">${p.name}</div>
      <div class="card-body">
        <h3>${p.name}</h3>
        <div class="meta">${p.height} · ${p.box}</div>
        <div class="price">${p.price.toFixed(2)} €</div>
        <div class="card-actions">
          <a class="btn btn-outline" href="produit.html?id=${p.id}">Voir</a>
          <button class="btn" onclick="addToCart('${p.id}')">Ajouter</button>
        </div>
      </div>
    </article>
  `).join('');
}

function renderProductDetail() {
  const el = document.getElementById('product-detail');
  if (!el) return;
  const id = new URLSearchParams(window.location.search).get('id') || 'shenron';
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  el.innerHTML = `
    <div class="box">
      <h1>${p.name}</h1>
      <p class="meta">${p.height} · ${p.box} · Livraison France & Europe</p>
      <p class="price" style="margin:1rem 0;">${p.price.toFixed(2)} €</p>
      <p style="margin-bottom:1.5rem;">${p.desc}</p>
      <button class="btn" onclick="addToCart('${p.id}')">Ajouter au panier</button>
      <a class="btn btn-outline" href="boutique.html" style="margin-left:0.5rem;">Retour à la boutique</a>
    </div>
  `;
}

function renderCart() {
  const el = document.getElementById('cart-content');
  if (!el) return;
  const cart = getCart();
  if (!cart.length) {
    el.innerHTML = '<div class="box"><p>Ton panier est vide.</p><a class="btn" href="boutique.html" style="margin-top:1rem;">Voir la boutique</a></div>';
    return;
  }
  let subtotal = 0;
  const rows = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    const line = p.price * item.qty;
    subtotal += line;
    return `<tr>
      <td>${p.name}</td>
      <td>${item.qty}</td>
      <td>${p.price.toFixed(2)} €</td>
      <td>${line.toFixed(2)} €</td>
      <td><button class="btn btn-outline" onclick="removeFromCart('${p.id}')">Retirer</button></td>
    </tr>`;
  }).join('');
  el.innerHTML = `
    <div class="box">
      <table>
        <thead><tr><th>Figurine</th><th>Qté</th><th>Prix</th><th>Total</th><th></th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="price">Sous-total : ${subtotal.toFixed(2)} €</p>
      <a class="btn" href="commande.html" style="margin-top:1rem;">Passer la commande</a>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  renderProducts('products-grid');
  renderProductDetail();
  renderCart();
});
