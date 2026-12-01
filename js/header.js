(() => {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const isHome = currentPage === 'index.html';
  const links = [
    ['index.html', 'Accueil'],
    ['villas.html', 'Villas'],
    ['transferts.html', 'Transferts'],
    ['billets.html', 'Billets'],
    ['experiences.html', 'Expériences'],
    ['a-propos.html', 'À propos'],
    ['contact.html', 'Contact']
  ];

  const header = `
    <div class="countdown-bar" id="countdownBar">
      <div class="cd-label"><i class="fas fa-futbol"></i> <span id="cdLabel">Coup d'envoi CAN 2025</span></div>
      <div class="cd-timer">
        <div class="cd-unit"><span class="cd-num" id="cdD">00</span><span class="cd-lbl" id="cdLblD">Jours</span></div>
        <span class="cd-sep">:</span>
        <div class="cd-unit"><span class="cd-num" id="cdH">00</span><span class="cd-lbl" id="cdLblH">Heures</span></div>
        <span class="cd-sep">:</span>
        <div class="cd-unit"><span class="cd-num" id="cdM">00</span><span class="cd-lbl" id="cdLblM">Min</span></div>
        <span class="cd-sep">:</span>
        <div class="cd-unit"><span class="cd-num" id="cdS">00</span><span class="cd-lbl" id="cdLblS">Sec</span></div>
      </div>
      <button class="cd-cta" onclick="${isHome ? "document.getElementById('can').scrollIntoView({behavior:'smooth'})" : "location.href='index.html#can'"}"><i class="fas fa-star"></i> <span id="cdCta">Réserver</span></button>
    </div>
    <header class="header">
      <a href="index.html" class="logo"><img src="assets/logo.png" alt="BAKITI GROUP" class="logo-img" style="width:100px;height:auto;margin-left:20px;"></a>
      <div class="header-controls">
       <nav class="main-nav${isHome ? ' center' : ''}" id="mainNav">
      ${links.map(([href, label]) => `<a href="${href}"${currentPage === href ? ' class="active"' : ''}>${label}</a>`).join('')}
       </nav>
        <div class="selector-group" id="langSelector">
          <button class="selector-btn active" data-lang="fr">FR</button>
          <button class="selector-btn" data-lang="en">EN</button>
          <button class="selector-btn" data-lang="ar">AR</button>
        </div>
        <div class="country-currency">
          <i class="fas fa-globe"></i>
          <select id="countryCurrencySelect">
            <option value="MA-MAD">🇲🇦 Maroc · MAD</option>
            <option value="FR-EUR">🇫🇷 France · EUR</option>
            <option value="US-USD">🇺🇸 USA · USD</option>
            <option value="CI-XOF">🇨🇮 Côte d'Ivoire · XOF</option>
            <option value="SN-XOF">🇸🇳 Sénégal · XOF</option>
          </select>
        </div>
        <div class="header-icons">
          <button class="icon-btn menu-toggle" type="button" aria-label="Ouvrir le menu" aria-expanded="false" aria-controls="mainNav"><i class="fas fa-bars"></i></button>
          ${isHome ? '<button class="icon-btn" aria-label="Recherche" onclick="document.getElementById(\'searchDestination\').focus()"><i class="fas fa-search"></i></button>' : ''}
          <button class="icon-btn" aria-label="Favoris" onclick="showFavorites()"><i class="fas fa-heart"></i><span class="badge hidden" id="favBadge">0</span></button>
          <button class="icon-btn" aria-label="Panier" onclick="openCart()"><i class="fas fa-shopping-bag"></i><span class="badge hidden" id="cartBadge">0</span></button>
          <button class="icon-btn" aria-label="Compte" onclick="toast('Espace compte')"><i class="fas fa-user"></i></button>
        </div>
      </div>
    </header>
  
  `;

  document.currentScript.insertAdjacentHTML('beforebegin', header);

  const menuToggle = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('mainNav');
  const closeMenu = () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Ouvrir le menu');
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    menuToggle.innerHTML = `<i class="fas fa-${isOpen ? 'times' : 'bars'}"></i>`;
  });
  mainNav.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mainNav.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });
})();
