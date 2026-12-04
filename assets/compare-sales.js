function setupComparisonAndSales(rows, headers) {
  const fields = ['listing_id', 'city', 'state', 'university', 'sale_price', 'sale_date', 'beds', 'living_area_sqft'];
  const indexes = fields.map(field => headers.indexOf(field));
  if (indexes.includes(-1)) throw new Error('The dataset is missing a field for location comparison or the sales table.');

  const locations = new Map();
  const sales = [];
  const readNumber = raw => raw.trim() !== '' && Number.isFinite(Number(raw)) ? Number(raw) : null;
  for (const row of rows) {
    const [id, city, state, campus, rawPrice, date, rawBeds, rawArea] = indexes.map(index => row[index]);
    const price = readNumber(rawPrice);
    const area = readNumber(rawArea);
    const name = city && state ? `${city}, ${state}` : null;
    const eligible = price !== null && validPrice(price);
    for (const [type, label] of [['city', name], ['campus', campus]]) {
      if (!label) continue;
      const key = `${type}:${label}`;
      if (!locations.has(key)) locations.set(key, { type, label, prices: [] });
      if (eligible) locations.get(key).prices.push(price);
    }
    if (eligible) sales.push({ id, city: name, price, date: date || null, beds: readNumber(rawBeds), area: area > 0 ? area : null });
  }
  for (const location of locations.values()) {
    location.count = location.prices.length;
    location.median = location.count ? medianOf(location.prices) : null;
    delete location.prices;
  }

  setupLocationComparison(locations);
  setupSalesTable(sales);
}

function setupLocationComparison(locations) {
  const panel = document.getElementById('compare-locations');
  const controls = [...panel.querySelectorAll('select')];
  const message = panel.querySelector('[role="status"]');
  const charts = panel.querySelector('.compare-charts');
  const stats = [...panel.querySelectorAll('.compare-stats > div')];
  const counts = new Intl.NumberFormat('en-US');
  const preferred = ['campus:University of Illinois Urbana-Champaign', 'city:Ann Arbor, MI'];
  const keys = [...locations.keys()];
  controls.forEach((control, index) => {
    for (const [type, title] of [['campus', 'Campus areas'], ['city', 'Cities']]) {
      const group = document.createElement('optgroup');
      group.label = title;
      const options = [...locations].filter(([, location]) => location.type === type)
        .sort(([, a], [, b]) => a.label.localeCompare(b.label));
      group.append(...options.map(([key, location]) => new Option(location.label, key)));
      control.append(group);
    }
    const distinct = key => index === 0 || key !== controls[0].value;
    control.value = locations.has(preferred[index]) && distinct(preferred[index]) ? preferred[index]
      : keys.find(distinct) ?? '';
    control.disabled = false;
    control.addEventListener('change', update);
  });

  function update() {
    const [first, second] = controls.map(control => control.value);
    const pair = [locations.get(first), locations.get(second)];
    if (!first || !second || first === second || pair.some(location => !location)) {
      panel.querySelector('.compare-results').hidden = true;
      message.textContent = first && first === second ? 'Choose two different locations to compare.'
        : pair.some((location, index) => controls[index].value && !location) ? 'A selected location is unavailable.'
        : 'Choose both locations to compare.';
      return;
    }

    panel.querySelector('.compare-results').hidden = false;
    message.textContent = pair.some(location => !location.count) ? 'A selected location has no qualifying sales.' : '';
    pair.forEach((location, index) => {
      const card = stats[index];
      card.querySelector('h3').textContent = location.label;
      card.querySelector('.compare-price').textContent = location.median === null ? '—' : dollars(location.median);
      card.querySelector('.compare-count').textContent = counts.format(location.count);
    });

    for (const [field, format] of [['median', dollars], ['count', value => counts.format(value)]]) {
      const maximum = Math.max(...pair.map(location => location[field] ?? 0));
      const max = maximum || 1;
      const chart = charts.querySelector(`[data-metric="${field}"]`);
      const axis = field === 'median' ? 'Median sale price' : 'Qualifying sale count';
      chart.innerHTML = chartScale(axis, format(0), format(maximum));
      chart.append(...pair.map((location, index) => {
        const row = document.createElement('div');
        row.className = `compare-bar compare-color-${index + 1}`;
        const label = document.createElement('span');
        label.className = 'place';
        label.textContent = location.label;
        const value = document.createElement('strong');
        value.className = 'value';
        value.textContent = location[field] === null ? '—' : format(location[field]);
        row.append(label, value);
        row.insertAdjacentHTML('beforeend', bar(location[field] ?? 0, max));
        row.lastElementChild.setAttribute('aria-hidden', 'true');
        return row;
      }));
    }
  }
  update();
}

function setupSalesTable(sales) {
  const panel = document.getElementById('sales-records');
  const body = panel.querySelector('tbody');
  const status = panel.querySelector('#sales-page-status');
  const headers = [...panel.querySelectorAll('[data-sort]')];
  const pageButtons = [...panel.querySelectorAll('[data-page]')];
  const number = new Intl.NumberFormat('en-US');
  const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
  const columns = [
    ['id', 'Listing ID', value => value],
    ['price', 'Sale price', dollars],
    ['city', 'City', value => value],
    ['date', 'Closing date', value => date.format(new Date(value))],
    ['beds', 'Bedrooms', value => number.format(value)],
    ['area', 'Living area (sq ft)', value => number.format(value)]
  ];

  const pageSize = 25;
  const totalPages = Math.max(1, Math.ceil(sales.length / pageSize));
  let page = 1;
  let key = 'date';
  let direction = 'descending';
  const compare = (a, b) => Number(a > b) - Number(a < b);

  function sort() {
    const sign = direction === 'ascending' ? 1 : -1;
    sales.sort((a, b) => {
      const first = a[key];
      const second = b[key];
      // Missing values go last in either direction. Listing IDs break ties consistently.
      return Number(first === null) - Number(second === null)
        || sign * compare(first, second) || compare(a.id, b.id);
    });

    for (const button of headers) {
      const active = button.dataset.sort === key;
      const next = active && direction === 'ascending' ? 'descending' : 'ascending';
      const heading = button.closest('th');
      if (active) heading.setAttribute('aria-sort', direction);
      else heading.removeAttribute('aria-sort');
      button.setAttribute('aria-label', `Sort by ${button.dataset.label}, ${next}`);
      const icon = button.querySelector('.sort-icon path');
      const paths = { ascending: 'M8 14V2M3 7l5-5 5 5', descending: 'M8 2v12m-5-5 5 5 5-5' };
      icon.setAttribute('d', active ? paths[direction] : 'M4 6l4-4 4 4M4 10l4 4 4-4');
    }
    page = 1;
    render();
  }

  function render() {
    const start = (page - 1) * pageSize;
    const entries = sales.slice(start, start + pageSize).map(sale => {
      const row = document.createElement('tr');
      row.setAttribute('role', 'row');
      row.dataset.listingId = sale.id;
      for (const [field, label, format] of columns) {
        const cell = document.createElement('td');
        cell.setAttribute('role', 'cell');
        const mobileLabel = document.createElement('span');
        mobileLabel.className = 'sales-field-label';
        mobileLabel.setAttribute('aria-hidden', 'true');
        mobileLabel.textContent = label;
        const value = document.createElement('span');
        value.className = 'sales-field-value';
        value.textContent = sale[field] === null ? '—' : format(sale[field]);
        cell.append(mobileLabel, value);
        row.append(cell);
      }
      return row;
    });
    body.replaceChildren(...entries);
    const order = headers.find(button => button.dataset.sort === key).dataset.label;
    status.textContent = sales.length
      ? `Page ${number.format(page)} of ${number.format(totalPages)} · ${number.format(sales.length)} qualifying sales · Sorted by ${order} (${direction})`
      : 'No qualifying sales.';
    for (const button of pageButtons) {
      button.disabled = !sales.length || (['first', 'previous'].includes(button.dataset.page) ? page === 1 : page === totalPages);
    }
  }

  for (const button of headers) {
    button.addEventListener('click', () => {
      direction = button.dataset.sort === key && direction === 'ascending' ? 'descending' : 'ascending';
      key = button.dataset.sort;
      sort();
    });
  }
  for (const button of pageButtons) {
    button.addEventListener('click', () => {
      page = { first: 1, previous: page - 1, next: page + 1, last: totalPages }[button.dataset.page];
      render();
      if (button.closest('.sales-page-bottom') || button.disabled) status.focus();
    });
  }
  sort();
}
