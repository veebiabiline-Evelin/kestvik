const TARTU_CENTER = [58.3786,26.729];
let map = null;
let mapLayer = null;
let picker = null;
let pickerMark = null;
let selectedPoint = null;
let placingFromMap = false;

function setupMap(id, zoom) {
  const instance = L.map(id, {scrollWheelZoom:false}).setView(TARTU_CENTER, zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom:19, attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(instance);
  return instance;
}

function visiblePoint(item) {
  return item.point || AREAS.find(area=>area.name===item.area)?.coords;
}

function renderMap(items, fit = false) {
  if (!mapLayer) return;
  mapLayer.clearLayers();
  const grouped = new Map();
  for (const item of items) {
    const point = visiblePoint(item);
    if (!point) continue;
    const key = point.join(',');
    if (!grouped.has(key)) grouped.set(key, {point, items:[]});
    grouped.get(key).items.push(item);
  }
  for (const group of grouped.values()) {
    const title = group.items.length === 1 ? group.items[0].name : group.items.length+' eset';
    const icon = L.divIcon({className:'', html:'<span class="custom-pin">'+group.items.length+'</span>', iconSize:[32,32], iconAnchor:[16,16]});
    const content = document.createElement('ul');
    content.className = 'listing-map-popup';
    for (const item of group.items) {
      const row = document.createElement('li');
      row.innerHTML = '<strong>'+esc(item.name)+'</strong><span>'+esc(item.area)+'</span>'+
        '<button type="button" class="mini-link" data-map-item="'+esc(item.id)+'">Vaata kuulutust</button>'+
        '<button type="button" class="mini-link" data-contact="'+esc(item.id)+'">Võta ühendust</button>';
      content.append(row);
    }
    const marker = L.marker(group.point,{icon,title}).bindPopup(content,{maxHeight:280}).addTo(mapLayer);
    marker.getElement().setAttribute('aria-label',title);
  }
  if (fit) {
    const points = [...grouped.values()].map(group=>group.point);
    if (points.length) map.fitBounds(points,{padding:[35,35],maxZoom:14});
    else map.setView(TARTU_CENTER,12);
  }
}

function areaAtPoint(point, district) {
  const normalized = district.toLocaleLowerCase('et');
  const named = AREAS.slice(0,-2).find(area=>normalized.includes(area.name.toLocaleLowerCase('et')));
  if (named) return named.name;
  let best = null;
  let distance = Infinity;
  for (const area of AREAS.slice(0,-2)) {
    const next = Math.hypot(area.coords[0]-point[0], (area.coords[1]-point[1])*0.53);
    if (next < distance) {
      best = area.name;
      distance = next;
    }
  }
  return distance > 0.022 ? 'Tartu lähiümbrus' : best;
}

function setPoint(point, {center=false, updateArea=false, district=''} = {}) {
  const output = $('point-status');
  if (point && (point[0]<58.22 || point[0]>58.56 || point[1]<26.38 || point[1]>27.1)) {
    output.textContent = 'Vali asukoht Tartu piirkonnas.';
    return false;
  }
  selectedPoint = point ? point.map(value=>Math.round(value*500)/500) : null;
  if (selectedPoint && updateArea) $('form-area').value = areaAtPoint(point,district);
  output.textContent = selectedPoint ? 'Ligikaudne punkt valitud. Saad seda veel muuta.' : 'Punktita kuulutust kuvatakse piirkonna keskpunktis.';
  $('clear-point').hidden = !selectedPoint;
  if (pickerMark) {
    pickerMark.remove();
    pickerMark = null;
  }
  if (selectedPoint && picker) {
    pickerMark = L.circleMarker(selectedPoint,{radius:9,color:'#fff',weight:3,fillColor:'#174638',fillOpacity:1,interactive:false}).addTo(picker);
    if (center) picker.setView(selectedPoint,15);
  }
  return true;
}

function setPlacement(active) {
  placingFromMap = active;
  $('map-add').setAttribute('aria-pressed',String(active));
  $('map-add').textContent = active ? 'Loobu punkti valimisest' : 'Lisa kuulutus kaardilt';
  $('map-center-point').hidden = !active;
  $('list-map').classList.toggle('choosing-point',active);
  $('map-instructions').textContent = active ? 'Klõpsa kaardil, kuhu soovid kuulutuse lisada.' : 'Kaart näitab ligikaudseid asukohti.';
}

function addFromMap({lat,lng}) {
  if (viewOnly || !placingFromMap) return;
  if (lat<58.22 || lat>58.56 || lng<26.38 || lng>27.1) {
    $('map-instructions').textContent = 'Vali asukoht Tartu piirkonnas.';
    return;
  }
  if (editingId && !confirm('Alustada uue kuulutusega? Salvestamata muudatused lähevad kaotsi.')) return;
  if (editingId) resetListingForm();
  setPoint([lat,lng],{center:true,updateArea:true});
  setPlacement(false);
  location.hash = '#lisa';
  $('listing-form').elements.name.focus({preventScroll:true});
}

function initMaps() {
  $('map-toggle').addEventListener('click',()=>{
    const panel = $('list-map-panel');
    const open = panel.hidden;
    panel.hidden = !open;
    $('listing-layout').classList.toggle('has-map',open);
    $('map-toggle').setAttribute('aria-expanded',String(open));
    $('map-toggle').querySelector('span').textContent = open ? 'Peida kaart' : 'Vaata kaardil';
    if (!open) {
      setPlacement(false);
      return;
    }
    if (!window.L) {
      $('map-add').disabled = true;
      $('map-instructions').textContent = 'Kaardi laadimine ebaõnnestus. Kuulutusi saad vaadata loendist.';
      return;
    }
    if (!map) {
      map = setupMap('list-map',12);
      mapLayer = L.layerGroup().addTo(map);
      map.on('click',event=>addFromMap(event.latlng));
    }
    requestAnimationFrame(()=>{
      if (panel.hidden) return;
      map.invalidateSize();
      renderMap(visibleListings(),true);
    });
  });
  $('map-add').addEventListener('click',()=>setPlacement(!placingFromMap));
  $('map-center-point').addEventListener('click',()=>addFromMap(map.getCenter()));
  $('list-map').addEventListener('click',event=>{
    const jump = event.target.closest('[data-map-item]');
    const contact = event.target.closest('[data-contact]');
    if (jump) {
      const card = [...$('listing-grid').children].find(element=>element.dataset.id===jump.dataset.mapItem);
      if (card) {
        map.closePopup();
        card.focus({preventScroll:true});
        card.scrollIntoView({block:'center'});
      }
    }
    if (contact) showContact(contact.dataset.contact);
  });

  if (window.L) {
    picker = setupMap('form-map',13);
    picker.on('click',({latlng})=>setPoint([latlng.lat,latlng.lng],{updateArea:true}));
    $('form-center-point').addEventListener('click',()=>{
      const center = picker.getCenter();
      setPoint([center.lat,center.lng],{updateArea:true});
    });
  } else {
    $('form-map').hidden = true;
    $('form-center-point').hidden = true;
  }
  $('clear-point').addEventListener('click',()=>setPoint(null));
  $('form-area').addEventListener('change',()=>{
    if (selectedPoint || !picker) return;
    const area = AREAS.find(item=>item.name===$('form-area').value);
    if (area) picker.setView(area.coords,14);
  });
  $('address-button').addEventListener('click',searchAddress);
  $('address-input').addEventListener('keydown',event=>{
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (!$('address-button').disabled) searchAddress();
  });
  const results = $('address-results');
  $('address-input').addEventListener('input',()=>{
    results.replaceChildren();
    $('address-status').textContent = '';
  });
}

async function searchAddress() {
  const input = $('address-input');
  const button = $('address-button');
  const results = $('address-results');
  const status = $('address-status');
  const address = input.value.trim();
  results.replaceChildren();
  if (address.length < 4) {
    status.textContent = 'Sisesta vähemalt neli märki aadressist.';
    input.focus();
    return;
  }
  button.disabled = true;
  status.textContent = 'Otsin aadressi…';
  try {
    const matches = await api('/api/address',{method:'POST',data:{address}});
    if (input.value.trim() !== address) return;
    status.textContent = matches.length ? 'Vali sobiv aadress.' : 'Tartu piirkonnas vastet ei leitud. Täpsusta otsingut või märgi punkt kaardil.';
    for (const match of matches) {
      const row = document.createElement('li');
      const select = document.createElement('button');
      select.type = 'button';
      select.textContent = match.label;
      select.addEventListener('click',()=>{
        if (setPoint(match.point,{center:true,updateArea:true,district:match.area})) {
          input.value = '';
          results.replaceChildren();
          status.textContent = 'Aadressi järgi valiti ligikaudne punkt.';
          input.focus();
        }
      });
      row.append(select);
      results.append(row);
    }
  } catch (error) {
    if (input.value.trim() === address) status.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}
