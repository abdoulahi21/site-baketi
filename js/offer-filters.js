(() => {
  const countries = [
    { name: 'Maroc', flag: '🇲🇦', cities: ['Casablanca', 'Marrakech', 'Rabat', 'Tanger'] },
    { name: "Côte d'Ivoire", flag: '🇨🇮', cities: ['Abidjan', 'Yamoussoukro', 'Bouaké', 'San-Pédro'] },
    { name: 'Sénégal', flag: '🇸🇳', cities: ['Dakar', 'Saint-Louis', 'Thiès', 'Mbour'] },
    { name: 'Tanzanie', flag: '🇹🇿', cities: ['Dar es Salaam', 'Zanzibar', 'Arusha', 'Dodoma'] }
  ];
  const script = document.currentScript;
  const filter = document.createElement('div');
  filter.className = 'country-hover-nav';
  filter.innerHTML = `
    <button class="country-item active" type="button" data-country="" data-filter-all>
      <span class="country-flag">🌍</span>
      <span class="country-name">Toutes les villes</span>
    </button>
    ${countries.map(({ name, flag, cities }) => `
      <div class="country-item" data-country="${name}">
        <span class="country-flag">${flag}</span>
        <span class="country-name">${name}</span>
        <div class="cities-dropdown">
          ${cities.map(city => `<a class="city-link" href="#" data-city="${city}" data-country="${name}">${city}</a>`).join('')}
        </div>
      </div>
    `).join('')}
  `;

  filter.querySelectorAll('.country-item:not([data-filter-all])').forEach(item => {
    item.addEventListener('mouseenter', () => {
      filter.querySelectorAll('.country-item.open').forEach(openItem => {
        if (openItem !== item) openItem.classList.remove('open');
      });
      item.classList.add('open');
    });
    item.addEventListener('mouseleave', () => item.classList.remove('open'));
    item.addEventListener('click', event => {
      if (!event.target.closest('.city-link')) item.classList.toggle('open');
    });
  });

  filter.addEventListener('click', event => {
    const target = event.target.closest('[data-filter-all], .city-link');
    if (!target) return;
    event.preventDefault();
    window.filterByCity(target.dataset.city || '', target.dataset.country || '');
  });

  script.insertAdjacentElement('beforebegin', filter);
})();
