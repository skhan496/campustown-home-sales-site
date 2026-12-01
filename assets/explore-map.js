function setupExploreMap(rows, headers, chooseLocation) {
  const host = document.getElementById('explore-map');
  const status = document.getElementById('explore-map-selection');
  const view = document.getElementById('explore-map-view');
  const clear = document.getElementById('explore-map-clear');
  const indexes = ['city', 'state', 'university', 'latitude', 'longitude'].map(field => headers.indexOf(field));
  if (!window.L || indexes.includes(-1)) {
    status.textContent = 'The map is unavailable. You can still choose a location from the Explore filters.';
    return () => {};
  }

  const groups = new Map();
  for (const row of rows) {
    const [city, state, campus, latitude, longitude] = indexes.map(index => row[index]);
    const lat = Number(latitude);
    const lon = Number(longitude);
    if (!latitude.trim() || !longitude.trim() || !Number.isFinite(lat) || !Number.isFinite(lon)
        || Math.abs(lat) > 90 || Math.abs(lon) > 180) continue;
    for (const [type, name] of [['city', city && state ? `${city}, ${state}` : ''], ['campus', campus]]) {
      if (!name) continue;
      const key = `${type}:${name}`;
      if (!groups.has(key)) groups.set(key, { type, name, latitudes: [], longitudes: [] });
      const group = groups.get(key);
      group.latitudes.push(lat);
      group.longitudes.push(lon);
    }
  }

  const map = L.map(host, { scrollWheelZoom: false, minZoom: 2, maxZoom: 15, zoomSnap: .5, zoomAnimation: false });
  map.attributionControl.setPrefix(false);
  map.attributionControl.addAttribution('Boundaries: <a href="https://github.com/topojson/us-atlas">U.S. Atlas</a> / U.S. Census Bureau');
  fetch('assets/us-states.geojson').then(response => {
    if (!response.ok) throw new Error('Boundary data unavailable');
    return response.json();
  }).then(states => {
    L.geoJSON(states, { interactive: false, className: 'explore-state-boundary' }).addTo(map);
  }).catch(() => {
    document.getElementById('explore-map-boundaries').textContent = 'State boundaries could not load. Location markers are still available.';
  });

  let selected = '';
  const places = new Map();
  for (const [key, group] of groups) {
    const coordinates = [medianOf(group.latitudes), medianOf(group.longitudes)];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'explore-map-pin';
    button.setAttribute('aria-label', group.name);
    button.setAttribute('aria-pressed', 'false');
    const label = document.createElement('span');
    label.textContent = group.name;
    label.setAttribute('aria-hidden', 'true');
    button.append(label);
    L.DomEvent.disableClickPropagation(button);
    button.addEventListener('click', () => chooseLocation(key));
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) map.panInside(coordinates, { padding: [80, 48], animate: false });
    });
    const marker = L.marker(coordinates, {
      keyboard: false,
      icon: L.divIcon({ html: button, className: 'explore-map-marker', iconSize: [28, 28], iconAnchor: [14, 14] })
    });
    places.set(key, { type: group.type, name: group.name, button, marker });
  }

  function showMarkers() {
    for (const [key, place] of places) {
      const active = key === selected;
      place.button.setAttribute('aria-pressed', String(active));
      place.marker.setZIndexOffset(active ? 1000 : 0);
      if (active || place.type === view.value) place.marker.addTo(map);
      else place.marker.remove();
    }
  }

  const fitAll = () => {
    const visible = [...places.values()].filter(place => place.type === view.value || place.marker === places.get(selected)?.marker);
    if (visible.length) {
      map.fitBounds(visible.map(place => place.marker.getLatLng()), { padding: [28, 30], maxZoom: 6, animate: false });
    } else {
      map.setView([39, -96], 3);
    }
  };
  view.addEventListener('change', () => { showMarkers(); fitAll(); });
  clear.addEventListener('click', () => chooseLocation(''));
  document.getElementById('explore-map-overview').addEventListener('click', fitAll);
  new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(host);
  fitAll();
  showMarkers();

  return location => {
    if (selected === location) return;
    selected = location;
    const place = places.get(location);
    if (place) view.value = place.type;
    showMarkers();
    clear.disabled = !location;
    status.textContent = place ? `Selected location: ${place.name}` : 'All locations';
    if (place) {
      // Center the selected marker so the zoom controls can separate nearby locations.
      map.panTo(place.marker.getLatLng(), { animate: false });
    } else {
      fitAll();
    }
  };
}
