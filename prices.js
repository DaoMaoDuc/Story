async function loadPrices() {
  const response = await fetch('meta/prices.json', { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Preisliste: HTTP ${response.status}`);

  const { currency, services } = await response.json();
  const money = new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0
  });

  for (const list of document.querySelectorAll('.price-list[data-service]')) {
    const service = services.find(item => item.id === list.dataset.service);
    const prices = service?.prices;
    if (!Array.isArray(prices) || !prices.length ||
        !prices.every(({ durationMinutes, price }) =>
          Number.isInteger(durationMinutes) && durationMinutes > 0 &&
          Number.isFinite(price) && price >= 0)) {
      console.warn('Keine gültigen Preise für', list.dataset.service);
      continue;
    }

    const rows = prices.map(({ durationMinutes, price }) => {
      const row = document.createElement('li');
      const duration = document.createElement('span');
      duration.textContent = `${durationMinutes}min`;
      const amount = document.createElement('span');
      amount.textContent = money.format(price).replace(/\s/g, '');
      row.append(duration, ' ~ ', amount);
      return row;
    });
    list.replaceChildren(...rows);
  }
  window.AOS?.refresh();
}

loadPrices().catch(error => console.error('Preise konnten nicht geladen werden.', error));
