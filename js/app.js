// ==================== DONNÉES PARTAGÉES ====================
const CATALOG = [
  { id:1, type:'villa', title:"Villa Atlas · Casablanca", location:"Casablanca, Maroc", city:"Casablanca", price:320, unit:"nuit", rating:4.9, guests:8, bedrooms:4, image:"https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&h=400&fit=crop", badge:"Coup de cœur", amenities:["Piscine","Wifi","Clim"] },
  { id:2, type:'villa', title:"Riad Al Bahia · Marrakech", location:"Marrakech, Maroc", city:"Marrakech", price:285, unit:"nuit", rating:4.8, guests:6, bedrooms:3, image:"https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&h=400&fit=crop", badge:"Exclusif", amenities:["Piscine","Hammam","Petit-déj"] },
  { id:3, type:'villa', title:"Villa Océan · Tanger", location:"Tanger, Maroc", city:"Tanger", price:410, unit:"nuit", rating:4.9, guests:10, bedrooms:5, image:"https://images.unsplash.com/photo-1613977257363-707ba9348227?w=600&h=400&fit=crop", badge:"Vue mer", amenities:["Piscine","Jardin","Plage privée"] },
  { id:4, type:'villa', title:"Résidence Rabat · Agdal", location:"Rabat, Maroc", city:"Rabat", price:195, unit:"nuit", rating:4.6, guests:6, bedrooms:3, image:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&h=400&fit=crop", badge:"Famille", amenities:["Wifi","Parking","Cuisine"] },
  { id:5, type:'villa', title:"Villa Abidjan · Cocody", location:"Abidjan, Côte d'Ivoire", city:"Abidjan", price:230, unit:"nuit", rating:4.7, guests:8, bedrooms:4, image:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=400&fit=crop", badge:"Nouveau", amenities:["Piscine","Clim","Sécurité"] },
  { id:6, type:'villa', title:"Villa Dakar · Almadies", location:"Dakar, Sénégal", city:"Dakar", price:270, unit:"nuit", rating:4.8, guests:6, bedrooms:3, image:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop", badge:"Vue océan", amenities:["Piscine","Jardin","Wifi"] },
  { id:101, type:'transfer', title:"Van VIP · Aéroport → Stade", location:"Casablanca", city:"Casablanca", price:120, unit:"trajet", rating:4.7, capacity:"8 places", duration:"45 min", image:"https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop", badge:"CAN 2025" },
  { id:102, type:'transfer', title:"Navette supporters · Marrakech", location:"Marrakech", city:"Marrakech", price:45, unit:"pers.", rating:4.5, capacity:"20 places", duration:"1h", image:"https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop", badge:"Populaire" },
  { id:103, type:'ticket', title:"Billet CAN · Quart de finale", location:"Stade Mohammed V", city:"Casablanca", price:95, unit:"billet", rating:4.9, capacity:"Cat. 1", duration:"2025", image:"https://images.unsplash.com/photo-1459865264687-595d652de67e?w=600&h=400&fit=crop", badge:"Billet officiel" },
  { id:104, type:'transfer', title:"Transfert privé · Van 8p", location:"Tanger → Rabat", city:"Tanger", price:180, unit:"trajet", rating:4.6, capacity:"8 places", duration:"2h30", image:"https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=600&h=400&fit=crop", badge:"Confort" },
  { id:105, type:'experience', title:"Excursion Médina · Marrakech", location:"Marrakech", city:"Marrakech", price:65, unit:"pers.", rating:4.8, capacity:"Guide", duration:"3h", image:"https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=600&h=400&fit=crop", badge:"Culture" },
  { id:106, type:'food', title:"Dîner typique · Casablanca", location:"Casablanca", city:"Casablanca", price:85, unit:"pers.", rating:4.7, capacity:"2 pers.", duration:"2h", image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop", badge:"Gastronomie" },
  { id:107, type:'experience', title:"Safari désert · Agafay", location:"Marrakech", city:"Marrakech", price:120, unit:"pers.", rating:4.9, capacity:"2-6 pers.", duration:"6h", image:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&h=400&fit=crop", badge:"Aventure" },
  { id:108, type:'ticket', title:"Billet CAN · Demi-finale", location:"Stade de Marrakech", city:"Marrakech", price:150, unit:"billet", rating:4.9, capacity:"Cat. VIP", duration:"2025", image:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&h=400&fit=crop", badge:"VIP" }
];

// ==================== ÉTAT ====================
let state = {
  lang: localStorage.getItem('bakiti_lang') || 'fr',
  currency: localStorage.getItem('bakiti_cur') || 'EUR',
  category:'all',
  filters:{ city:'', sort:'default', maxPrice:500 },
  cart: JSON.parse(localStorage.getItem('bakiti_cart')||'[]'),
  favorites: JSON.parse(localStorage.getItem('bakiti_favs')||'[]'),
  checkoutStep:0,
  checkoutData:{}
};

const CAN_START_DATE = new Date('2025-12-21T20:00:00+01:00').getTime();

// ==================== TRADUCTIONS ====================
const I18N = {
  fr:{ heroTitle:"Vivez la CAN 2025 au Maroc avec BAKITI", heroText:"Villas, transferts en van et billets de stade. Réservez votre expérience football exclusive à Casablanca, Marrakech, Rabat et Tanger.", offersTitle:"Nos offres", canTitle:"Pack CAN 2025 · Maroc", canText:"Villa + van + billets · À partir de 1 250 € / personne", addToCart:"Ajouter", allCities:"Toutes les villes",
    cdLabel:"Coup d'envoi CAN 2025", cdCta:"Réserver",
    cdHeroTitle:"⏱️ Le compte à rebours est lancé", cdHeroText:"La CAN 2025 au Maroc commence dans",
    lblD:"Jours", lblH:"Heures", lblM:"Min", lblS:"Sec", lblMD:"Minutes", lblSD:"Secondes"
  },
  en:{ heroTitle:"Experience AFCON 2025 in Morocco with BAKITI", heroText:"Villas, van transfers and stadium tickets. Book your exclusive football experience in Casablanca, Marrakech, Rabat and Tangier.", offersTitle:"Our offers", canTitle:"AFCON 2025 Pack · Morocco", canText:"Villa + van + tickets · From €1,250 / person", addToCart:"Add", allCities:"All cities",
    cdLabel:"AFCON 2025 kick-off", cdCta:"Book",
    cdHeroTitle:"⏱️ Countdown launched", cdHeroText:"AFCON 2025 in Morocco starts in",
    lblD:"Days", lblH:"Hours", lblM:"Min", lblS:"Sec", lblMD:"Minutes", lblSD:"Seconds"
  },
  ar:{ heroTitle:"عش كأس أمم أفريقيا 2025 في المغرب مع بيكيتي", heroText:"فلل، نقل بفان وحافلات، تذاكر الملاعب. احجز تجربتك الكروية الحصرية في الدار البيضاء، مراكش، الرباط وطنجة.", offersTitle:"عروضنا", canTitle:"باقة كأس أمم أفريقيا 2025 · المغرب", canText:"فيلا + فان + تذاكر · ابتداءً من 1,250 € / شخص", addToCart:"أضف", allCities:"كل المدن",
    cdLabel:"انطلاق كأس أمم أفريقيا 2025", cdCta:"احجز",
    cdHeroTitle:"⏱️ بدأ العد التنازلي", cdHeroText:"كأس أمم أفريقيا 2025 في المغرب تبدأ في",
    lblD:"أيام", lblH:"ساعات", lblM:"دقيقة", lblS:"ثانية", lblMD:"دقائق", lblSD:"ثواني"
  }
};

// ==================== UTILITAIRES ====================
const $ = id => document.getElementById(id);
const RATES = { EUR:1, MAD:10.8, USD:1.08, XOF:655 };
const SYMBOLS = { EUR:'€', MAD:'DH', USD:'$', XOF:'CFA' };

function formatPrice(amount) {
  const cur = state.currency;
  const converted = amount * (RATES[cur]||1);
  const formatted = (cur==='XOF'||cur==='MAD') ? Math.round(converted).toLocaleString('fr-FR') : converted.toFixed(0);
  return `${formatted} ${SYMBOLS[cur]||cur}`;
}

function toast(msg) {
  const t = $('toast');
  if(!t) return;
  $('toastMsg').textContent = msg;
  t.classList.add('show');
  clearTimeout(window._toastT);
  window._toastT = setTimeout(()=>t.classList.remove('show'), 2500);
}

function saveState(){
  localStorage.setItem('bakiti_cart', JSON.stringify(state.cart));
  localStorage.setItem('bakiti_favs', JSON.stringify(state.favorites));
  localStorage.setItem('bakiti_lang', state.lang);
  localStorage.setItem('bakiti_cur', state.currency);
}

// ==================== COMPTE À REBOURS ====================
function updateCountdown() {
  const diff = CAN_START_DATE - Date.now();
  if (diff <= 0) {
    ['cdD','cdH','cdM','cdS','bigD','bigH','bigM','bigS'].forEach(id => { if($(id)) $(id).textContent='00'; });
    if ($('cdLabel')) $('cdLabel').textContent = (state.lang==='ar'?'انطلقت البطولة!':state.lang==='en'?'AFCON is LIVE!':'La CAN est en direct !');
    if ($('cdCta')) $('cdCta').textContent = (state.lang==='ar'?'بث مباشر':state.lang==='en'?'Watch':'Regarder');
    return;
  }
  const days = Math.floor(diff/(1000*60*60*24));
  const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));
  const minutes = Math.floor((diff%(1000*60*60))/(1000*60));
  const seconds = Math.floor((diff%(1000*60))/1000);
  const pad = n => String(n).padStart(2,'0');
  if($('cdD'))$('cdD').textContent=pad(days);
  if($('cdH'))$('cdH').textContent=pad(hours);
  if($('cdM'))$('cdM').textContent=pad(minutes);
  if($('cdS'))$('cdS').textContent=pad(seconds);
  if($('bigD'))$('bigD').textContent=pad(days);
  if($('bigH'))$('bigH').textContent=pad(hours);
  if($('bigM'))$('bigM').textContent=pad(minutes);
  if($('bigS'))$('bigS').textContent=pad(seconds);
}

// ==================== FILTRAGE ====================
function getFilteredOffers(){
  let list = [...CATALOG];
  if(state.category!=='all') list = list.filter(i=>i.type===state.category);
  if(state.filters.city) list = list.filter(i=>i.city===state.filters.city);
  list = list.filter(i=>i.price <= state.filters.maxPrice);
  if(state.filters.sort==='price-asc') list.sort((a,b)=>a.price-b.price);
  else if(state.filters.sort==='price-desc') list.sort((a,b)=>b.price-a.price);
  else if(state.filters.sort==='rating') list.sort((a,b)=>b.rating-a.rating);
  return list;
}

// ==================== RENDU DES CARTES ====================
function renderOffers(){
  const grid = $('offersGrid');
  if(!grid) return;
  const list = getFilteredOffers();
  const noRes = $('noResults');
  if(noRes) noRes.classList.toggle('hidden', list.length>0);
  grid.innerHTML = list.map((item,idx)=>{
    const isFav = state.favorites.includes(item.id);
    const stars = '★'.repeat(Math.round(item.rating)) + '☆'.repeat(5-Math.round(item.rating));
    return `
      <div class="card" style="animation-delay:${idx*.05}s">
        <div class="card-img" style="background-image:url('${item.image}');" onclick="openDetail(${item.id})">
          <span class="card-badge">${item.badge}</span>
          <button class="fav-btn ${isFav?'active':''}" onclick="event.stopPropagation();toggleFav(${item.id})" aria-label="Favori">
            <i class="fas fa-heart"></i>
          </button>
        </div>
        <div class="card-body">
          <div class="card-title" onclick="openDetail(${item.id})">${item.title}</div>
          <div class="card-location"><i class="fas fa-map-pin"></i> ${item.location}</div>
          <div class="rating"><i class="fas fa-star"></i> ${item.rating} · ${stars}</div>
          <div class="card-meta">
            ${item.guests?`<span><i class="fas fa-user"></i> ${item.guests} pers.</span>`:''}
            ${item.bedrooms?`<span><i class="fas fa-bed"></i> ${item.bedrooms} ch.</span>`:''}
            ${item.capacity?`<span><i class="fas fa-users"></i> ${item.capacity}</span>`:''}
            ${item.duration?`<span><i class="fas fa-clock"></i> ${item.duration}</span>`:''}
          </div>
          <div class="card-footer">
            <div class="price">${formatPrice(item.price)} <small>/ ${item.unit}</small></div>
            <button class="btn-reserve" onclick="event.stopPropagation();addToCart(${item.id})">${I18N[state.lang].addToCart}</button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function resetFilters(){
  state.filters = { city:'', sort:'default', maxPrice:500 };
  state.category = 'all';
  if($('filterCity')) $('filterCity').value = '';
  if($('filterSort')) $('filterSort').value = 'default';
  if($('filterPrice')) $('filterPrice').value = 500;
  if($('priceValue')) $('priceValue').textContent = '500 €';
  document.querySelectorAll('.category-chip').forEach(c=>c.classList.toggle('active', c.dataset.cat==='all'));
  document.querySelectorAll('.country-item').forEach(item=>item.classList.toggle('active', item.hasAttribute('data-filter-all')));
  renderOffers();
}

// ==================== FAVORIS ====================
function toggleFav(id){
  const idx = state.favorites.indexOf(id);
  if(idx>=0) state.favorites.splice(idx,1);
  else state.favorites.push(id);
  saveState();
  updateBadges();
  renderOffers();
  toast(idx>=0?'Retiré des favoris':'Ajouté aux favoris');
}

function updateBadges(){
  const cartCount = state.cart.reduce((s,i)=>s+i.qty,0);
  const favCount = state.favorites.length;
  const cb = $('cartBadge'); if(cb){ cb.textContent = cartCount; cb.classList.toggle('hidden', cartCount===0); }
  const fb = $('favBadge'); if(fb){ fb.textContent = favCount; fb.classList.toggle('hidden', favCount===0); }
}

function showFavorites(){
  if(state.favorites.length===0){ toast('Aucun favori pour l\'instant'); return; }
  const items = CATALOG.filter(i=>state.favorites.includes(i.id));
  openModal(`
    <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
    <h2><i class="fas fa-heart" style="color:var(--danger);"></i> Mes favoris (${items.length})</h2>
    ${items.map(i=>`
      <div class="cart-item">
        <div class="cart-item-img" style="background-image:url('${i.image}')"></div>
        <div class="cart-item-info">
          <div class="cart-item-title">${i.title}</div>
          <div style="font-size:.75rem;color:var(--text-light)">${i.location}</div>
          <div class="cart-item-price">${formatPrice(i.price)} / ${i.unit}</div>
        </div>
        <button class="btn-reserve" style="align-self:center" onclick="addToCart(${i.id});closeModal()">${I18N[state.lang].addToCart}</button>
      </div>`).join('')}
  `);
}

// ==================== PANIER ====================
function addToCart(id){
  const item = CATALOG.find(i=>i.id===id);
  if(!item) return;
  const existing = state.cart.find(i=>i.id===id);
  if(existing) existing.qty++;
  else state.cart.push({ id, qty:1 });
  saveState();
  updateBadges();
  renderCart();
  toast(`${item.title} ajouté au panier`);
  const badge = $('cartBadge');
  if(badge){ badge.classList.add('pulse'); setTimeout(()=>badge.classList.remove('pulse'),400); }
}

function removeFromCart(id){
  state.cart = state.cart.filter(i=>i.id!==id);
  saveState();
  updateBadges();
  renderCart();
}

function updateQty(id, delta){
  const item = state.cart.find(i=>i.id===id);
  if(!item) return;
  item.qty += delta;
  if(item.qty<=0) removeFromCart(id);
  else { saveState(); updateBadges(); renderCart(); }
}

function getCartTotal(){
  return state.cart.reduce((sum,i)=>{
    const item = CATALOG.find(c=>c.id===i.id);
    return sum + (item?item.price*i.qty:0);
  },0);
}

function renderCart(){
  const body = $('cartBody');
  if(!body) return;
  if(state.cart.length===0){
    body.innerHTML = `<div class="cart-empty"><i class="fas fa-shopping-bag"></i><p>Votre panier est vide</p></div>`;
    if($('cartTotal')) $('cartTotal').textContent = formatPrice(0);
    return;
  }
  body.innerHTML = state.cart.map(c=>{
    const item = CATALOG.find(i=>i.id===c.id);
    if(!item) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-img" style="background-image:url('${item.image}')"></div>
        <div class="cart-item-info">
          <div class="cart-item-title">${item.title}</div>
          <div style="font-size:.75rem;color:var(--text-light)">${item.location}</div>
          <div class="cart-item-price">${formatPrice(item.price*c.qty)}</div>
          <div class="cart-item-actions">
            <button class="qty-btn" onclick="updateQty(${c.id},-1)"><i class="fas fa-minus"></i></button>
            <span style="font-size:.85rem;font-weight:600;min-width:20px;text-align:center">${c.qty}</span>
            <button class="qty-btn" onclick="updateQty(${c.id},1)"><i class="fas fa-plus"></i></button>
            <button class="remove-btn" onclick="removeFromCart(${c.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>`;
  }).join('');
  if($('cartTotal')) $('cartTotal').textContent = formatPrice(getCartTotal());
}

function openCart(){ renderCart(); const c=$('cartSidebar'); if(c) c.classList.add('open'); }
function closeCart(){ const c=$('cartSidebar'); if(c) c.classList.remove('open'); }

// ==================== MODAL DETAIL ====================
function openDetail(id){
  const item = CATALOG.find(i=>i.id===id);
  if(!item) return;
  const isFav = state.favorites.includes(id);
  openModal(`
    <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
    <div class="modal-img" style="background-image:url('${item.image}')"></div>
    <h2 style="font-size:1.3rem">${item.title}</h2>
    <div class="card-location" style="margin-bottom:.8rem"><i class="fas fa-map-pin"></i> ${item.location}</div>
    <div class="modal-row"><span>Type</span><span style="text-transform:capitalize">${item.type}</span></div>
    <div class="modal-row"><span>Note</span><span><i class="fas fa-star" style="color:var(--accent)"></i> ${item.rating}/5</span></div>
    ${item.guests?`<div class="modal-row"><span>Capacité</span><span>${item.guests} personnes</span></div>`:''}
    ${item.bedrooms?`<div class="modal-row"><span>Chambres</span><span>${item.bedrooms}</span></div>`:''}
    ${item.capacity?`<div class="modal-row"><span>Capacité</span><span>${item.capacity}</span></div>`:''}
    ${item.duration?`<div class="modal-row"><span>Durée</span><span>${item.duration}</span></div>`:''}
    ${item.amenities?`<div class="modal-row"><span>Équipements</span><span>${item.amenities.join(', ')}</span></div>`:''}
    <div class="modal-row" style="font-size:1.1rem"><span>Prix</span><span style="color:var(--primary)">${formatPrice(item.price)} / ${item.unit}</span></div>
    <div class="modal-actions">
      <button class="btn-outline" onclick="toggleFav(${id});closeModal()"><i class="fas fa-heart" style="${isFav?'color:var(--danger)':''}"></i> ${isFav?'Retirer favori':'Favori'}</button>
      <button class="btn-primary" onclick="addToCart(${id});closeModal()"><i class="fas fa-shopping-bag"></i> ${I18N[state.lang].addToCart}</button>
    </div>
  `);
}

function openPackModal(){
  openModal(`
    <button class="modal-close" onclick="closeModal()"><i class="fas fa-times"></i></button>
    <h2><i class="fas fa-trophy" style="color:var(--accent)"></i> Pack CAN 2025 · Maroc</h2>
    <p style="color:var(--text-light);font-size:.9rem;margin-bottom:1rem">Vivez l'intégralité de la CAN 2025 avec un pack tout inclus : villa privée, transferts en van et billets officiels pour les matchs.</p>
    <div class="modal-row"><span>Villa 5★ (7 nuits)</span><span>4 200 €</span></div>
    <div class="modal-row"><span>Van + chauffeur (7 jours)</span><span>980 €</span></div>
    <div class="modal-row"><span>Billets officiels (4 matchs)</span><span>1 200 €</span></div>
    <div class="modal-row"><span>Expériences & gastronomie</span><span>650 €</span></div>
    <div class="modal-row" style="font-size:1.1rem"><span>Total / personne</span><span style="color:var(--primary)">1 250 €</span></div>
    <div class="modal-actions">
      <button class="btn-outline" onclick="closeModal()">Fermer</button>
      <button class="btn-primary" onclick="addPackToCart()"><i class="fas fa-shopping-bag"></i> Réserver le pack</button>
    </div>
  `);
}

function addPackToCart(){
  const packId = 999;
  const existing = state.cart.find(i=>i.id===packId);
  if(existing) existing.qty++;
  else state.cart.push({ id:packId, qty:1 });
  if(!CATALOG.find(i=>i.id===packId)){
    CATALOG.push({ id:packId, type:'pack', title:"Pack CAN 2025 · Maroc", location:"Maroc", city:"", price:1250, unit:"pers.", rating:5, image:"https://images.unsplash.com/photo-1459865264687-595d652de67e?w=600&h=400&fit=crop", badge:"Pack" });
  }
  saveState();
  updateBadges();
  closeModal();
  openCart();
  toast('Pack CAN ajouté au panier');
}

function openModal(html){
  const m = $('modalContent');
  if(!m) return;
  m.innerHTML = html;
  $('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  const o = $('modalOverlay');
  if(o) o.classList.remove('open');
  document.body.style.overflow = '';
}
document.addEventListener('click', e=>{
  if(e.target && e.target.id==='modalOverlay') closeModal();
});

// ==================== CHECKOUT ====================
function startCheckout(){
  if(state.cart.length===0){ toast('Panier vide'); return; }
  state.checkoutStep = 0;
  state.checkoutData = {};
  closeCart();
  renderCheckout();
}

function renderCheckout(){
  const total = getCartTotal();
  const step = state.checkoutStep;
  const stepsHTML = `<div class="checkout-steps">
    <div class="step ${step>=0?'done':''} ${step===0?'active':''}"></div>
    <div class="step ${step>=1?'done':''} ${step===1?'active':''}"></div>
    <div class="step ${step>=2?'done':''} ${step===2?'active':''}"></div>
  </div>`;
  let content = '';
  if(step===0){
    content = `
      ${stepsHTML}
      <h2 style="font-size:1.2rem"><i class="fas fa-user"></i> Vos coordonnées</h2>
      <div class="form-group"><label>Nom complet</label><input id="coName" value="${state.checkoutData.name||''}" placeholder="Ahmed Benali"></div>
      <div class="form-group"><label>Email</label><input id="coEmail" type="email" value="${state.checkoutData.email||''}" placeholder="ahmed@email.com"></div>
      <div class="form-group"><label>Téléphone</label><input id="coPhone" value="${state.checkoutData.phone||''}" placeholder="+212 6 12 34 56 78"></div>
      <div class="modal-actions">
        <button class="btn-outline" onclick="closeModal()">Annuler</button>
        <button class="btn-primary" onclick="checkoutNext(0)">Continuer <i class="fas fa-arrow-right"></i></button>
      </div>`;
  } else if(step===1){
    content = `
      ${stepsHTML}
      <h2 style="font-size:1.2rem"><i class="fas fa-credit-card"></i> Paiement</h2>
      <div class="form-group"><label>Numéro de carte</label><input id="coCard" placeholder="4242 4242 4242 4242" maxlength="19"></div>
      <div class="form-row">
        <div class="form-group"><label>Expiration</label><input id="coExp" placeholder="MM/AA" maxlength="5"></div>
        <div class="form-group"><label>CVV</label><input id="coCvv" placeholder="123" maxlength="4"></div>
      </div>
      <div class="checkout-summary">
        <h4>Récapitulatif</h4>
        ${state.cart.map(c=>{const i=CATALOG.find(x=>x.id===c.id);return i?`<div style="display:flex;justify-content:space-between;font-size:.8rem;padding:.2rem 0"><span>${i.title} ×${c.qty}</span><span>${formatPrice(i.price*c.qty)}</span></div>`:'';}).join('')}
        <div style="display:flex;justify-content:space-between;font-weight:700;margin-top:.5rem;padding-top:.5rem;border-top:1px solid var(--border)"><span>Total</span><span>${formatPrice(total)}</span></div>
      </div>
      <div class="modal-actions">
        <button class="btn-outline" onclick="state.checkoutStep=0;renderCheckout()"><i class="fas fa-arrow-left"></i> Retour</button>
        <button class="btn-primary" onclick="checkoutNext(1)">Payer ${formatPrice(total)}</button>
      </div>`;
  } else {
    content = `
      ${stepsHTML}
      <div style="text-align:center;padding:1.5rem 0">
        <i class="fas fa-check-circle" style="font-size:3rem;color:var(--success);margin-bottom:.8rem"></i>
        <h2 style="font-size:1.3rem">Réservation confirmée !</h2>
        <p style="color:var(--text-light);font-size:.9rem;margin-bottom:1rem">Un email de confirmation a été envoyé à ${state.checkoutData.email||'votre adresse'}.</p>
        <p style="font-size:.85rem;color:var(--text-light)">Référence : <strong>BK-${Date.now().toString().slice(-6)}</strong></p>
      </div>
      <div class="modal-actions">
        <button class="btn-primary" style="width:100%" onclick="closeModal();state.cart=[];saveState();updateBadges();renderCart();">Terminer</button>
      </div>`;
    state.cart = [];
    saveState();
    updateBadges();
  }
  openModal(content);
}

function checkoutNext(step){
  if(step===0){
    const name = $('coName')?.value.trim();
    const email = $('coEmail')?.value.trim();
    const phone = $('coPhone')?.value.trim();
    if(!name||!email){ toast('Veuillez remplir nom et email'); return; }
    if(!/\S+@\S+\.\S+/.test(email)){ toast('Email invalide'); return; }
    state.checkoutData = { name, email, phone };
    state.checkoutStep = 1;
    renderCheckout();
  } else if(step===1){
    const card = $('coCard')?.value.replace(/\s/g,'');
    if(!card||card.length<12){ toast('Numéro de carte invalide'); return; }
    state.checkoutStep = 2;
    renderCheckout();
  }
}

// ==================== LANGUE / RTL ====================
function setLanguage(lang){
  state.lang = lang;
  localStorage.setItem('bakiti_lang', lang);
  const html = document.documentElement;
  html.setAttribute('dir', lang==='ar'?'rtl':'ltr');
  html.setAttribute('lang', lang);
  document.querySelectorAll('#langSelector .selector-btn, #footerLangSwitch button').forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
  const t = I18N[lang];
  if($('heroTitle')) $('heroTitle').textContent = t.heroTitle;
  if($('heroText')) $('heroText').textContent = t.heroText;
  if($('offersTitle')) $('offersTitle').textContent = t.offersTitle;
  if($('canTitle')) $('canTitle').innerHTML = `<i class="fas fa-trophy"></i> ${t.canTitle}`;
  if($('canText')) $('canText').textContent = t.canText;
  if($('filterCity')) $('filterCity').options[0].textContent = t.allCities;
  if ($('cdLabel')) $('cdLabel').textContent = t.cdLabel;
  if ($('cdCta')) $('cdCta').textContent = t.cdCta;
  if ($('cdHeroTitle')) $('cdHeroTitle').textContent = t.cdHeroTitle;
  if ($('cdHeroText')) $('cdHeroText').textContent = t.cdHeroText;
  if ($('cdLblD')) $('cdLblD').textContent = t.lblD;
  if ($('cdLblH')) $('cdLblH').textContent = t.lblH;
  if ($('cdLblM')) $('cdLblM').textContent = t.lblM;
  if ($('cdLblS')) $('cdLblS').textContent = t.lblS;
  if ($('bigLblD')) $('bigLblD').textContent = t.lblD;
  if ($('bigLblH')) $('bigLblH').textContent = t.lblH;
  if ($('bigLblM')) $('bigLblM').textContent = t.lblMD;
  if ($('bigLblS')) $('bigLblS').textContent = t.lblSD;
  renderOffers();
  if($('cartSidebar') && $('cartSidebar').classList.contains('open')) renderCart();
}

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', ()=>{
  // Appliquer la langue sauvegardée
  if(state.lang!=='fr') setLanguage(state.lang);
  if(state.currency!=='EUR' && $('countryCurrencySelect')) $('countryCurrencySelect').value = 'FR-'+state.currency;

  updateBadges();
  renderOffers();
  renderCart();
  updateCountdown();
  setInterval(updateCountdown, 1000);

  document.querySelectorAll('#langSelector .selector-btn, #footerLangSwitch button').forEach(b=>{
    b.addEventListener('click', ()=>setLanguage(b.dataset.lang));
  });

  if($('countryCurrencySelect')){
    $('countryCurrencySelect').addEventListener('change', e=>{
      state.currency = e.target.value.split('-')[1];
      localStorage.setItem('bakiti_cur', state.currency);
      renderOffers();
      renderCart();
      toast(`Devise : ${state.currency}`);
    });
  }

  document.querySelectorAll('.category-chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      document.querySelectorAll('.category-chip').forEach(c=>c.classList.remove('active'));
      chip.classList.add('active');
      state.category = chip.dataset.cat;
      renderOffers();
    });
  });

  if($('filterCity')) $('filterCity').addEventListener('change', e=>{ state.filters.city = e.target.value; renderOffers(); });
  if($('filterSort')) $('filterSort').addEventListener('change', e=>{ state.filters.sort = e.target.value; renderOffers(); });
  if($('filterPrice')) $('filterPrice').addEventListener('input', e=>{
    state.filters.maxPrice = +e.target.value;
    if($('priceValue')) $('priceValue').textContent = formatPrice(+e.target.value);
    renderOffers();
  });

  if($('searchBtn')) $('searchBtn').addEventListener('click', ()=>{
    const dest = $('searchDestination')?.value;
    const guests = $('searchGuests')?.value;
    if(dest){ state.filters.city = dest; if($('filterCity')) $('filterCity').value = dest; }
    renderOffers();
    const target = $('villas');
    if(target) target.scrollIntoView({behavior:'smooth'});
    toast(dest?`Recherche : ${dest} (${guests} voyageurs)`:'Affichage de toutes les offres');
  });

  // Formulaire de contact
  if($('contactForm')){
    $('contactForm').addEventListener('submit', e=>{
      e.preventDefault();
      toast('Message envoyé ! Nous vous répondrons sous 24h.');
      e.target.reset();
    });
  }

  // Formatage carte bancaire
  document.addEventListener('input', e=>{
    if(e.target.id==='coCard'){
      let v = e.target.value.replace(/\s/g,'').replace(/(\d{4})/g,'$1 ').trim();
      e.target.value = v;
    }
    if(e.target.id==='coExp'){
      let v = e.target.value.replace(/\D/g,'');
      if(v.length>=2) v = v.slice(0,2)+'/'+v.slice(2,4);
      e.target.value = v;
    }
  });

  // ESC ferme les modales
  document.addEventListener('keydown', e=>{
    if(e.key==='Escape'){ closeModal(); closeCart(); }
  });
});

function filterByCity(city,country){
  state.filters.city = city;
  document.querySelectorAll('.country-item').forEach(item=>{
    item.classList.toggle('active', item.dataset.country === country);
    item.classList.remove('open');
  });
  if($('filterCity')) $('filterCity').value = city;
  renderOffers();
}
