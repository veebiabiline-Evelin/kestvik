const CATEGORIES=[
  {id:"riided",name:"Riided",image:"kategooriate pildid/riided.jpg",icon:"◌"},
  {id:"mööbel",name:"Mööbel",image:"kategooriate pildid/mööbel.jpg",icon:"▱"},
  {id:"tehnika",name:"Tehnika",image:"kategooriate pildid/tehnika.jpg",icon:"⌘"},
  {id:"jalanõud",name:"Jalanõud",image:"kategooriate pildid/jalanõud.jpg",icon:"⌑"},
  {id:"köögitarbed",name:"Köögitarbed",image:"kategooriate pildid/Köögitarbed.jpg",icon:"◒"},
  {id:"mänguasjad",name:"Mänguasjad",image:"kategooriate pildid/mänguasjad.jpg",icon:"◇"},
  {id:"raamatud",name:"Raamatud",image:"kategooriate pildid/raamatud.jpg",icon:"▤"},
  {id:"muu",name:"Muu",image:"kategooriate pildid/muu.jpg",icon:"✳"}
];
const AREAS=[
  {name:"Kesklinn",coords:[58.3786,26.7290]},{name:"Annelinn",coords:[58.3718,26.7646]},{name:"Karlova",coords:[58.3680,26.7263]},
  {name:"Supilinn",coords:[58.3858,26.7130]},{name:"Tähtvere",coords:[58.3864,26.7048]},{name:"Veeriku",coords:[58.3742,26.6868]},
  {name:"Ropka",coords:[58.3573,26.7227]},{name:"Ränilinn",coords:[58.3590,26.6830]},{name:"Ihaste",coords:[58.3573,26.7990]},
  {name:"Raadi",coords:[58.4015,26.7380]},{name:"Jaamamõisa",coords:[58.3970,26.7580]},{name:"Variku",coords:[58.3440,26.7330]},
  {name:"Tartu lähiümbrus",coords:[58.3650,26.8250]},{name:"Muu",coords:[58.3786,26.7290]}
];
const PLACES=[
  {name:"Humana kogumiskonteinerid",kind:"Tekstiili kogumine",address:"11 kogumiskohta Tartus: Võru 79, Vitamiini 1, Lembitu 2, Turu 14, Ujula 2a, Sõbra 58, Kalda tee 43, Nõlvaku 2, Anne 57, Kalda tee 1c, Jaama 173",categories:["riided","jalanõud","muu"],items:"Puhtad terved riided, jalanõud, kotid, vööd ja mänguasjad. Riided pane kinnisesse kotti.",url:"https://humanae.ee/",urlLabel:"Vaata Humana infot",condition:"good",area:"Tartu"},
  {name:"Uuskasutuskeskus — Annelinn",kind:"Korduskasutuspood",address:"Kalda tee 24, Tartu",categories:["riided","mööbel","köögitarbed","mänguasjad","raamatud","jalanõud","muu"],items:"Riided, jalanõud, mööbel, nõud, raamatud, mänguasjad ja muud kasutuskõlblikud koduesemed.",url:"https://uuskasutus.ee/",urlLabel:"Vaata vastuvõtutingimusi",condition:"good",area:"Annelinn"},
  {name:"Uuskasutuskeskus — Riia tänav",kind:"Korduskasutuspood",address:"Riia 11, Tartu",categories:["riided","köögitarbed","mänguasjad","raamatud","jalanõud","muu"],items:"Riided, jalanõud, raamatud, kodutarbed, nõud ja heas korras kasutatud esemed.",url:"https://uuskasutus.ee/",urlLabel:"Vaata vastuvõtutingimusi",condition:"good",area:"Kesklinn"},
  {name:"Tartu Taaskasutuskeskus",kind:"Korduskasutuspood",address:"Lehola 7, Tartu",categories:["mööbel","köögitarbed","tehnika","mänguasjad","raamatud","muu"],items:"Kasutuskõlblik mööbel, valgustid, nõud, raamatud, mänguasjad, tööriistad, kodutehnika ja hobivahendid.",url:"https://taaskasutuskeskus.ee/",urlLabel:"Vaata vastuvõtutingimusi",condition:"good",area:"Tartu lähiümbrus"},
  {name:"Sõbralt Sõbrale — Jõe keskus",kind:"Korduskasutuspood",address:"Sõbra 58, Tartu",categories:["riided","mööbel","köögitarbed","mänguasjad","raamatud","jalanõud","muu"],items:"Heas korras riided, jalanõud, mööbel, kodukaubad, raamatud, mänguasjad ja nõud.",url:"https://sobraltsobrale.ee/",urlLabel:"Vaata kauplusi ja infot",condition:"good",area:"Karlova"},
  {name:"Tehnikaringlus",kind:"Elektroonika korduskasutus",address:"Võru 10, Tartu",categories:["tehnika"],items:"Arvutid, telefonid, printerid, väikesed kodumasinad, elektrilised tööriistad ja muud elektroonikaseadmed. Kontrolli enne viimist vastuvõtutingimusi.",url:"https://tartu.ee/korduskasutus",urlLabel:"Kontrolli ametlikku infot",condition:"good",area:"Karlova"},
  {name:"Tartu Ringkasutuspank",kind:"Ehitusmaterjalide korduskasutus",address:"Jaamamõisa 30, Tartu",categories:["mööbel","muu"],items:"Kasutuskõlblikud ehitusmaterjalid, ülejäägid, uksed, aknad ja muud korduskasutatavad ehitusdetailid.",url:"https://tartu.ee/korduskasutus",urlLabel:"Kontrolli ametlikku infot",condition:"good",area:"Jaamamõisa"},
  {name:"Tartu Majaomanike Ühingu korduvkasutuskeskus",kind:"Korduskasutuskeskus",address:"Jaamamõisa 30, Tartu",categories:["mööbel","köögitarbed","raamatud","muu"],items:"Kasutuskõlblik mööbel, valgustid, nõud, köögitarbed, raamatud ja majapidamistarbed.",url:"https://tartu.ee/korduskasutus",urlLabel:"Kontrolli ametlikku infot",condition:"good",area:"Jaamamõisa"},
  {name:"MTÜ Tartu Pereliit",kind:"Heategevuslik annetus",address:"Rehepapi tee 35, Soinaste",categories:["tehnika","mänguasjad","raamatud","muu"],items:"Mänguasjad, raamatud, tehnika ja muud peredele vajalikud kasutatud esemed.",url:"https://tartu.ee/korduskasutus",urlLabel:"Küsi vastuvõtu kohta",condition:"good",area:"Tartu lähiümbrus"},
  {name:"Tartu Perekeskus",kind:"Heategevuslik annetus",address:"Tartu, kokkuleppel",categories:["riided","jalanõud","mänguasjad","raamatud","muu"],items:"Puhtad ja terved riided, jalanõud, voodipesu, tekid, padjad, raamatud, arendavad mänguasjad ja spordivahendid. Vastuvõtt kokkulepitud ajal.",url:"https://turvakodu.ee/",urlLabel:"Võta enne ühendust",condition:"good",area:"Tartu"},
  {name:"Selli tänava korduskasutusruum",kind:"Jäätmejaama korduskasutusruum",address:"Selli 19, Tartu",categories:["mööbel","köögitarbed","mänguasjad","muu"],items:"Sobiv kasutuskõlblik mööbel, kodutarbed, spordivarustus, tööriistad, ehitusmaterjalid ja sanitaartehnika. Vastuvõtt sõltub eseme liigist ja tingimustest.",url:"https://tartu.ee/korduskasutus",urlLabel:"Kontrolli ametlikku infot",condition:"good",area:"Annelinn"},
  {name:"Jaama tänava korduskasutusruum",kind:"Jäätmejaama korduskasutusruum",address:"Jaama 72c, Tartu",categories:["mööbel","köögitarbed","mänguasjad","muu"],items:"Kasutuskõlblik mööbel, kodutarbed, spordivarustus ja tööriistad. Tingimused sõltuvad esemest; kontrolli enne viimist.",url:"https://tartu.ee/teenus/jaatmejaamad",urlLabel:"Kontrolli ametlikku infot",condition:"good",area:"Jaamamõisa"},
  {name:"Tartu jäätmejaamad — katkised või määrdunud esemed",kind:"Jäätmejaam",address:"Selli 19 või Jaama 72c, Tartu",categories:["riided","mööbel","tehnika","köögitarbed","mänguasjad","raamatud","jalanõud","muu"],items:"Kui eset ei saa enam korduskasutada, uuri jäätmejaamast selle liigile vastuvõtu tingimusi ja võimalikku tasu. Ära vii korduskasutuskõlblikku eset jäätmena ära.",url:"https://tartu.ee/teenus/jaatmejaamad",urlLabel:"Tartu linna ametlik info",condition:"damaged",area:"Tartu"}
];
const CONDITION_LABELS={good:"Hea ja kasutuskõlblik",worn:"Kasutusjälgedega, kuid kasutatav",damaged:"Katkine või määrdunud"};
const $=id=>document.getElementById(id);
const esc=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
function fillOptions(select,placeholder=false){for(const category of CATEGORIES){const option=document.createElement("option");option.value=category.id;option.textContent=category.name;select.append(option)}}
function initCategories(){fillOptions($("filter-category"));fillOptions($("place-category"));fillOptions($("form-category"));const grid=$("category-grid");grid.innerHTML=CATEGORIES.map(category=>`<button class="category-card" type="button" data-category="${esc(category.id)}"><img src="${esc(category.image)}" alt="" loading="lazy"><span>${esc(category.name)}</span></button>`).join("");for(const selector of [$("filter-area"),$("form-area")])for(const area of AREAS){const option=document.createElement("option");option.value=area.name;option.textContent=area.name;selector.append(option)}}
function filteredPlaces(){const category=$("place-category").value;const condition=$("item-condition").value;if(!category)return[];if(condition==="damaged")return PLACES.filter(place=>place.condition==="damaged"&&place.categories.includes(category));return PLACES.filter(place=>place.condition!=="damaged"&&place.categories.includes(category))}
function renderPlaces(){const category=$("place-category").value,condition=$("item-condition").value;const grid=$("place-grid"),note=$("routing-note");if(!category){grid.innerHTML="";note.textContent="Vali kategooria, et näha sobivaid taaskasutuskohti.";return}const places=filteredPlaces();if(condition==="damaged")note.textContent="Ese on märgitud katkise või määrdununa. Näitame jäätmejaama infot ja soovitame enne viimist kontrollida vastuvõtutingimusi.";else note.textContent="Näidatud on korduskasutuskohad, mis võivad valitud kategooria eseme vastu võtta. Kontrolli tingimusi enne kohale minekut.";grid.innerHTML=places.length?places.map(place=>`<article class="place-card"><div class="place-top"><div><span class="place-kind">${esc(place.kind)}</span><h3>${esc(place.name)}</h3></div><span aria-hidden="true">↗</span></div><p>${esc(place.address)} · ${esc(place.area)}</p><p class="place-items">${esc(place.items)}</p><a href="${esc(place.url)}" target="_blank" rel="noopener noreferrer">${esc(place.urlLabel)} ↗</a></article>`).join(""):'<div class="empty-state"><div><strong>Sellele valikule pole kohta lisatud.</strong><p>Kontrolli sobivust kohaliku omavalitsuse ametlikust infost.</p><a href="https://tartu.ee/korduskasutus" target="_blank" rel="noopener noreferrer">Tartu korduskasutuse info ↗</a></div></div>'}
function setCategory(category){$("filter-category").value=category;document.querySelectorAll(".category-card").forEach(card=>card.classList.toggle("active",card.dataset.category===category));$("esemed").scrollIntoView({behavior:"smooth"});renderListings()}
function readPhoto(file){return new Promise((resolve,reject)=>{if(!file)return resolve("");if(!["image/jpeg","image/png","image/webp"].includes(file.type)||file.size>5*1024*1024)return reject(Error("Lisa JPG-, PNG- või WebP-pilt, mis on kuni 5 MB."));const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error("Foto avamine ebaõnnestus."));reader.readAsDataURL(file)})}
let listings = [];
let viewOnly = false;
let listingRequest = 0;
let editingId = null;
let saving = false;
let editRequest = 0;
const form = $('listing-form');

async function api(url,{method='GET',data}={}) {
  let response;
  try {
    response = await fetch(url,{
      method,
      credentials:viewOnly ? 'omit' : 'same-origin',
      headers:data ? {'Content-Type':'application/json'} : {},
      body:data ? JSON.stringify(data) : undefined
    });
  } catch {
    throw Error('Kestviku serveriga ei saadud ühendust.');
  }
  const value = await response.json().catch(()=>null);
  if (!response.ok || value === null) {
    throw Error(value?.error || 'Kestviku serveriga ei saadud ühendust.');
  }
  return value;
}

function visibleListings() {
  const query = $('search').value.trim().toLocaleLowerCase('et');
  const category = $('filter-category').value;
  const area = $('filter-area').value;
  return listings.filter(item=>
    (!query || (item.name+' '+item.description).toLocaleLowerCase('et').includes(query)) &&
    (!category || item.category===category) && (!area || item.area===area));
}

function renderListings(event) {
  const filtered = visibleListings();
  const emptyHint = viewOnly ? 'Proovi teist otsingut.' : 'Lisa kuulutus või muuda otsingut.';
  $('result-count').textContent = filtered.length ? filtered.length+' kuulutus'+(filtered.length===1?'':'t') : 'Sobivaid kuulutusi ei leitud';
  $('listing-grid').innerHTML = filtered.length ? filtered.map(renderCard).join('') :
    '<div class="empty-state"><div><strong>Siin on ruumi headele asjadele.</strong><p>'+emptyHint+'</p><a class="text-link" href="#lisa">Lisa kuulutus →</a></div></div>';
  if (mapLayer) renderMap(filtered,Boolean(event));
}

function renderCard(item) {
  const category = CATEGORIES.find(entry=>entry.id===item.category);
  const photo = item.photo
    ? '<img class="item-photo" src="'+esc(item.photo)+'" alt="'+esc(item.name)+'">'
    : '<div class="item-photo" aria-label="Fotot pole lisatud">'+(category?.icon||'✳')+'</div>';
  const ownerActions = !viewOnly && item.canEdit
    ? '<button class="mini-link" type="button" data-edit="'+esc(item.id)+'">Muuda</button>'+
      '<button class="delete-link" type="button" data-delete="'+esc(item.id)+'">Eemalda</button>'
    : '';
  return '<article class="item-card" tabindex="-1" data-id="'+esc(item.id)+'">'+photo+
    '<div class="item-info"><span class="condition-badge '+esc(item.condition)+'">'+esc(CONDITION_LABELS[item.condition])+'</span>'+
    '<h3>'+esc(item.name)+'</h3><p class="item-meta">'+esc(item.area)+' · '+esc(category?.name||'Muu')+' · Tasuta</p>'+
    '<p class="item-desc">'+esc(item.description)+(item.pickupTime?'<br><small>Saab kätte: '+esc(item.pickupTime)+'</small>':'')+
    '</p><div class="card-actions"><button class="mini-link" type="button" data-contact="'+esc(item.id)+'">Soovin seda eset ↗</button>'+
    ownerActions+'</div></div></article>';
}

async function refreshListings(fit = false) {
  const sequence = ++listingRequest;
  try {
    const result = await api('/api/listings');
    if (sequence !== listingRequest) return;
    listings = result;
    $('listings-message').hidden = true;
    renderListings(fit);
  } catch (error) {
    if (sequence !== listingRequest) return;
    showListingMessage(error.message);
    $('result-count').textContent = 'Kuulutusi ei saanud laadida';
  }
}

function changeView(viewer) {
  if (saving || viewer === viewOnly) return;
  viewOnly = viewer;
  editRequest++;
  document.body.dataset.view = viewer ? 'viewer' : 'normal';
  $('normal-view').setAttribute('aria-pressed',String(!viewer));
  $('viewer-view').setAttribute('aria-pressed',String(viewer));
  if (viewer) {
    setPlacement(false);
    if (location.hash === '#lisa') location.hash = '#esemed';
  }
  showListingMessage('');
  renderListings();
  refreshListings();
}

function showListingMessage(message) {
  const field = $('listings-message');
  field.textContent = message;
  field.hidden = !message;
}

async function showContact(id) {
  const item = listings.find(entry=>entry.id===id);
  if (!item) return;
  const dialog = $('contact-dialog');
  const details = $('contact-details');
  $('contact-title').textContent = 'Soovin: '+item.name;
  details.textContent = 'Laadin kontaktandmeid…';
  if (!dialog.open) dialog.showModal();
  try {
    const {contactName,phone,email} = await api('/api/listings/'+id+'/contact');
    if (!dialog.open) return;
    details.innerHTML = '<p><strong>'+esc(contactName)+'</strong></p>'+
      (phone?'<a class="contact-entry" href="tel:'+esc(phone.replace(/[^+\d]/g,''))+'">☎ '+esc(phone)+'</a>':'')+
      (email?'<a class="contact-entry" href="mailto:'+esc(email)+'">✉ '+esc(email)+'</a>':'');
  } catch (error) {
    details.textContent = error.message;
  }
}

function setFormMessage(message, success = false) {
  const status = $('form-message');
  status.textContent = message;
  status.classList.toggle('success',success);
}

function showFormMode(photo = '') {
  $('listing-form-title').textContent = editingId ? 'Muuda kuulutust' : 'Lisa kuulutus';
  $('submit-label').textContent = editingId ? 'Salvesta muudatused' : 'Avalda kuulutus';
  $('cancel-edit').hidden = !editingId;
  $('current-photo').hidden = !photo;
  $('remove-photo-row').hidden = !photo;
  if (photo) $('current-photo').setAttribute('src',photo);
  else $('current-photo').removeAttribute('src');
}

function clearAddressSearch() {
  $('address-input').value = '';
  $('address-results').replaceChildren();
  $('address-status').textContent = '';
}

function resetListingForm() {
  form.reset();
  editingId = null;
  editRequest++;
  setPoint(null);
  clearAddressSearch();
  showFormMode();
  validateContact();
  updateCondition();
  setFormMessage('');
}

async function editListing(id) {
  if (viewOnly || saving) return;
  const sequence = ++editRequest;
  try {
    const item = await api('/api/listings/'+id+'/edit');
    if (sequence !== editRequest) return;
    resetListingForm();
    editingId = id;
    for (const field of ['name','category','description','condition','area','contactName','phone','email','pickupTime']) {
      form.elements[field].value = item[field] || '';
    }
    form.elements.consent.checked = true;
    setPoint(item.point,{center:true});
    if (!item.point && picker) picker.setView(visiblePoint(item)||TARTU_CENTER,14);
    validateContact();
    updateCondition();
    showFormMode(item.photo);
    location.hash = '#lisa';
    form.elements.name.focus({preventScroll:true});
  } catch (error) {
    showListingMessage(error.message);
  }
}

async function removeListing(id) {
  if (viewOnly || saving || !confirm('Kas eemaldada see kuulutus kõigi vaatajate jaoks?')) return;
  try {
    await api('/api/listings/'+id,{method:'DELETE'});
    if (editingId === id) resetListingForm();
    if (map) map.closePopup();
    await refreshListings();
  } catch (error) {
    showListingMessage(error.message);
  }
}

function validateContact() {
  const {phone,email} = form.elements;
  const message = phone.value.trim() || email.value.trim() ? '' : 'Lisa vähemalt telefoninumber või e-posti aadress.';
  phone.setCustomValidity(message);
  email.setCustomValidity(message);
}

function updateCondition() {
  const damaged = form.elements.condition.value === 'damaged';
  $('damaged-route').hidden = !damaged;
  $('condition-help').textContent = damaged
    ? 'Selle seisukorraga eset ei avaldata tasuta kuulutusena. Vaata sobivat jäätmejaama.'
    : 'Katkise või määrdunud eseme puhul näitame sobivaid jäätmejaama juhiseid.';
  if (damaged && form.elements.category.value) {
    $('place-category').value = form.elements.category.value;
    $('item-condition').value = 'damaged';
    renderPlaces();
  }
}

async function saveListing(event) {
  event.preventDefault();
  if (viewOnly || saving || !form.reportValidity()) return;
  if (form.elements.condition.value === 'damaged') {
    updateCondition();
    setFormMessage('Sellele esemele leiad sobiva jäätmejaama.');
    location.hash = '#kuhu';
    $('routing-note').focus();
    return;
  }
  const existing = editingId;
  const data = Object.fromEntries(new FormData(form));
  const file = form.elements.photo.files[0];
  const removePhoto = form.elements.removePhoto.checked;
  delete data.photo;
  delete data.removePhoto;
  delete data.address;
  data.point = selectedPoint;
  data.consent = form.elements.consent.checked;
  const submit = $('listing-submit');
  saving = true;
  submit.disabled = true;
  $('cancel-edit').disabled = true;
  setFormMessage('Salvestan kuulutust…');
  try {
    if (file) data.photo = await readPhoto(file);
    else if (removePhoto) data.photo = '';
    await api('/api/listings'+(existing?'/'+existing:''),{method:existing?'PATCH':'POST',data});
    resetListingForm();
    $('search').value = '';
    $('filter-category').value = '';
    $('filter-area').value = '';
    markSelectedCategory();
    location.hash = '#esemed';
    await refreshListings(true);
    if ($('listings-message').hidden) showListingMessage(existing?'Muudatused salvestati.':'Kuulutus avaldati.');
  } catch (error) {
    setFormMessage(error.message);
  } finally {
    saving = false;
    submit.disabled = false;
    $('cancel-edit').disabled = false;
  }
}

function markSelectedCategory() {
  document.querySelectorAll('.category-card').forEach(card=>card.classList.toggle('active',card.dataset.category===$('filter-category').value));
}

function init() {
  initCategories();
  initMaps();
  renderPlaces();
  $('search').addEventListener('input',renderListings);
  $('filter-category').addEventListener('change',event=>{
    markSelectedCategory();
    renderListings(event);
  });
  $('filter-area').addEventListener('change',renderListings);
  $('place-category').addEventListener('change',renderPlaces);
  $('item-condition').addEventListener('change',renderPlaces);
  $('category-grid').addEventListener('click',event=>{
    const card = event.target.closest('[data-category]');
    if (card) setCategory(card.dataset.category);
  });
  $('listing-grid').addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (button?.dataset.contact) showContact(button.dataset.contact);
    if (button?.dataset.edit) editListing(button.dataset.edit);
    if (button?.dataset.delete) removeListing(button.dataset.delete);
  });
  $('dialog-close').addEventListener('click',()=>$('contact-dialog').close());
  $('contact-dialog').addEventListener('click',event=>{
    if (event.target===$('contact-dialog')) $('contact-dialog').close();
  });
  form.elements.phone.addEventListener('input',validateContact);
  form.elements.email.addEventListener('input',validateContact);
  form.elements.condition.addEventListener('change',updateCondition);
  form.elements.category.addEventListener('change',updateCondition);
  $('cancel-edit').addEventListener('click',resetListingForm);
  form.addEventListener('submit',saveListing);
  $('filters').addEventListener('submit',event=>event.preventDefault());
  $('menu-toggle').addEventListener('click',()=>{
    const open = document.querySelector('.main-nav').classList.toggle('open');
    $('menu-toggle').setAttribute('aria-expanded',String(open));
    $('menu-toggle').textContent = open?'×':'☰';
  });
  document.addEventListener('keydown',event=>{
    if ((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k') {
      event.preventDefault();
      $('search').focus();
    }
  });
  $('normal-view').addEventListener('click',()=>changeView(false));
  $('viewer-view').addEventListener('click',()=>changeView(true));
  validateContact();
  refreshListings(true);
}

init();
