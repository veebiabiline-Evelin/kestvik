import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { readFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const root = dirname(fileURLToPath(import.meta.url));
const photoLimit = 5 * 1024 * 1024;
const cookieName = 'kestvik_owner';
const cookiePattern = /^[a-f0-9]{64}$/;
const categories = new Set(['riided', 'mööbel', 'tehnika', 'jalanõud', 'köögitarbed', 'mänguasjad', 'raamatud', 'muu']);
const areas = new Set(['Kesklinn', 'Annelinn', 'Karlova', 'Supilinn', 'Tähtvere', 'Veeriku', 'Ropka', 'Ränilinn', 'Ihaste', 'Raadi', 'Jaamamõisa', 'Variku', 'Tartu lähiümbrus', 'Muu']);
const publicFiles = new Set(['index.html', 'app.js', 'listing-map.js', 'styles.css', 'hero.png', 'logo.png', 'logo-cropped.png']);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};

class RequestError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function json(response, status, value) {
  response.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  response.end(JSON.stringify(value));
}

async function readJson(request) {
  if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
    throw new RequestError(415, 'Vigane päringu vorming.');
  }
  const chunks = [];
  let length = 0;
  const limit = Math.ceil(photoLimit / 3) * 4 + 8192;
  for await (const chunk of request.iterator({destroyOnReturn:false})) {
    length += chunk.length;
    if (length > limit) {
      request.resume();
      throw new RequestError(413, 'Foto võib olla kuni 5 MB.');
    }
    chunks.push(chunk);
  }
  try {
    const data = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    if (data && typeof data === 'object' && !Array.isArray(data)) return data;
  } catch {}
  throw new RequestError(400, 'Vigased kuulutuse andmed.');
}

function ownerCookie(request) {
  const match = request.headers.cookie?.match(/(?:^|;\s*)kestvik_owner=([^;]+)/);
  return cookiePattern.test(match?.[1] || '') ? match[1] : '';
}

function ownerHash(token) {
  return token && createHash('sha256').update(token).digest('hex');
}

function validPoint(lat, lng) {
  return Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= 58.22 && lat <= 58.56 && lng >= 26.38 && lng <= 27.1;
}

function readPoint(point) {
  if (point == null) return null;
  if (!Array.isArray(point) || point.length !== 2 || !validPoint(...point)) {
    throw new RequestError(400, 'Vali asukoht Tartu piirkonnas.');
  }
  return point.map(value => Math.round(value * 500) / 500);
}

function readPhoto(value) {
  if (!value) return null;
  const match = typeof value === 'string' && /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/.exec(value);
  if (!match) throw new RequestError(400, 'Lisa JPG-, PNG- või WebP-pilt.');
  const bytes = Buffer.from(match[2], 'base64');
  if (bytes.length > photoLimit) throw new RequestError(413, 'Foto võib olla kuni 5 MB.');
  const signatures = {
    'image/jpeg': () => bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255,
    'image/png': () => bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a',
    'image/webp': () => bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP'
  };
  if (!signatures[match[1]]()) throw new RequestError(400, 'Fotofaili vorming on vigane.');
  return {type:match[1], bytes};
}

function listingData(data) {
  const fields = {name:70, description:500, pickupTime:100, contactName:60, phone:40, email:100};
  const item = {};
  for (const [field, max] of Object.entries(fields)) {
    item[field] = typeof data[field] === 'string' ? data[field].trim() : '';
    if (item[field].length > max) throw new RequestError(400, 'Üks väli on liiga pikk.');
  }
  if (!item.name || !item.description || !item.contactName || !categories.has(data.category) ||
      !areas.has(data.area) || !['good','worn'].includes(data.condition) || data.consent !== true) {
    throw new RequestError(400, 'Täida kohustuslikud väljad ja kontrolli eseme seisukorda.');
  }
  if (!item.phone && !item.email) throw new RequestError(400, 'Lisa telefoninumber või e-posti aadress.');
  if (item.phone && (!/^[+\d\s().-]+$/.test(item.phone) || item.phone.replace(/\D/g,'').length < 3)) {
    throw new RequestError(400, 'Kontrolli telefoninumbrit.');
  }
  if (item.email && !/^[^\s@?&#%]+@[^\s@?&#%]+\.[^\s@?&#%]+$/.test(item.email)) {
    throw new RequestError(400, 'Kontrolli e-posti aadressi.');
  }
  return {...item, category:data.category, area:data.area, condition:data.condition, point:readPoint(data.point)};
}

function publicListing(row, owner) {
  const {contactName, phone, email, ...item} = JSON.parse(row.data);
  return {...item, id:row.id, createdAt:row.created_at, photo:row.photo_type ? '/api/listings/'+row.id+'/photo' : '',
    canEdit:Boolean(owner && row.owner_hash === owner)};
}

async function staticResponse(request, response, pathname) {
  const name = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
  const filename = resolve(root, name);
  const local = relative(root, filename).replaceAll('\\', '/');
  const categoryImage = /^kategooriate pildid\/[^/]+\.(?:png|jpe?g|webp)$/i.test(local);
  if (name !== local || (!publicFiles.has(local) && !categoryImage)) {
    throw new RequestError(404, 'Lehte ei leitud.');
  }
  const file = await readFile(filename).catch(error => {
    if (error.code === 'ENOENT') throw new RequestError(404, 'Faili ei leitud.');
    throw error;
  });
  response.writeHead(200, {'Content-Type':types[extname(local).toLowerCase()], 'Content-Length':file.length});
  response.end(request.method === 'HEAD' ? undefined : file);
}

export async function createApp({dbPath = join(root, 'data', 'kestvik.sqlite'), secureCookies = false, lookup = fetch} = {}) {
  if (dbPath !== ':memory:') await mkdir(dirname(dbPath), {recursive:true});
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA busy_timeout = 5000;
    CREATE TABLE IF NOT EXISTS listings (
      id TEXT PRIMARY KEY, owner_hash TEXT NOT NULL, created_at TEXT NOT NULL,
      data TEXT NOT NULL, photo_type TEXT, photo BLOB
    );
  `);
  const query = {
    list:db.prepare('SELECT id, owner_hash, created_at, data, photo_type FROM listings ORDER BY created_at DESC, rowid DESC'),
    get:db.prepare('SELECT id, owner_hash, created_at, data, photo_type FROM listings WHERE id = ?'),
    photo:db.prepare('SELECT photo_type, photo FROM listings WHERE id = ?'),
    add:db.prepare('INSERT INTO listings VALUES (?, ?, ?, ?, ?, ?)'),
    edit:db.prepare('UPDATE listings SET data = ?, photo_type = ?, photo = ? WHERE id = ? AND owner_hash = ?'),
    editWithoutPhoto:db.prepare('UPDATE listings SET data = ? WHERE id = ? AND owner_hash = ?'),
    remove:db.prepare('DELETE FROM listings WHERE id = ? AND owner_hash = ?')
  };
  let lookupTimes = [];

  async function geocode(request, response) {
    // POST keeps typed addresses out of browser history and standard request URL logs.
    const {address} = await readJson(request);
    if (typeof address !== 'string' || address.trim().length < 4 || address.length > 120) {
      throw new RequestError(400, 'Sisesta vähemalt neli märki aadressist.');
    }
    const now = Date.now();
    lookupTimes = lookupTimes.filter(time => time > now - 60 * 60 * 1000);
    if (lookupTimes.length >= 5000 || lookupTimes.filter(time => time > now - 10 * 60 * 1000).length >= 1500) {
      throw new RequestError(429, 'Aadressiotsing on ajutiselt hõivatud. Proovi hiljem või märgi punkt kaardil.');
    }
    lookupTimes.push(now);
    const endpoint = new URL('https://inaadress.maaamet.ee/inaadress/gazetteer');
    const term = /\btartu\b/i.test(address) ? address.trim() : 'Tartu maakond, '+address.trim();
    endpoint.search = new URLSearchParams({address:term, results:'12'});
    let result;
    try {
      const upstream = await lookup(endpoint, {signal:AbortSignal.timeout(6000), headers:{Accept:'application/json'}});
      if (!upstream.ok) throw Error();
      result = await upstream.json();
      if (!Array.isArray(result.addresses)) throw Error();
    } catch {
      throw new RequestError(502, 'Aadressiteenus ei vasta. Proovi hiljem või märgi punkt kaardil.');
    }
    const seen = new Set();
    const matches = [];
    for (const entry of result.addresses) {
      if (!entry || !entry.viitepunkt_b || !entry.viitepunkt_l) continue;
      const lat = Number(entry.viitepunkt_b);
      const lng = Number(entry.viitepunkt_l);
      const label = entry.pikkaadress || entry.taisaadress;
      if (!validPoint(lat,lng) || typeof label !== 'string' || seen.has(label)) continue;
      seen.add(label);
      matches.push({label, point:[lat,lng], area:typeof entry.asum === 'string' ? entry.asum : ''});
      if (matches.length === 6) break;
    }
    json(response, 200, matches);
  }

  async function handle(request, response) {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    let url;
    try { url = new URL(request.url, 'http://localhost'); }
    catch { throw new RequestError(400, 'Vigane aadress.'); }
    const route = url.pathname;
    const method = request.method;
    const token = ownerCookie(request);
    const owner = ownerHash(token);

    if (['POST','PATCH','DELETE'].includes(method)) {
      const origin = request.headers.origin;
      const sameOrigin = !origin || (URL.canParse(origin) && new URL(origin).host === request.headers.host);
      if (request.headers['sec-fetch-site'] === 'cross-site' || !sameOrigin) {
        throw new RequestError(403, 'Päring peab tulema Kestviku lehelt.');
      }
    }
    if (route === '/api/address' && method === 'POST') return geocode(request,response);
    if (route === '/api/listings') {
      if (method === 'GET') return json(response, 200, query.list.all().map(row => publicListing(row,owner)));
      if (method === 'POST') {
        const input = await readJson(request);
        const item = listingData(input);
        const photo = readPhoto(input.photo);
        const identity = token || randomBytes(32).toString('hex');
        const id = randomUUID();
        query.add.run(id, ownerHash(identity), new Date().toISOString(), JSON.stringify(item), photo?.type || null, photo?.bytes || null);
        const secure = secureCookies || request.socket.encrypted ? '; Secure' : '';
        response.setHeader('Set-Cookie', cookieName+'='+identity+'; HttpOnly; SameSite=Lax; Path=/; Max-Age=31536000'+secure);
        return json(response, 201, publicListing(query.get.get(id),ownerHash(identity)));
      }
    }
    const match = /^\/api\/listings\/([a-f0-9-]{36})(?:\/(contact|photo|edit))?$/.exec(route);
    if (match) {
      const [,id,section] = match;
      const row = query.get.get(id);
      if (!row) throw new RequestError(404, 'Kuulutust ei leitud.');
      const isOwner = owner && owner === row.owner_hash;
      if (method === 'GET' && section === 'contact') {
        const {contactName,phone,email} = JSON.parse(row.data);
        return json(response, 200, {contactName,phone,email});
      }
      if (method === 'GET' && section === 'photo') {
        const {photo_type,photo} = query.photo.get(id);
        if (!photo) throw new RequestError(404, 'Fotot ei leitud.');
        response.writeHead(200, {'Content-Type':photo_type,'Cache-Control':'no-cache'});
        return response.end(photo);
      }
      if ((method === 'GET' && section === 'edit') || (!section && ['PATCH','DELETE'].includes(method))) {
        if (!isOwner) throw new RequestError(403, 'Kuulutust saab muuta ainult selle lisaja.');
        if (method === 'GET') return json(response, 200, {...JSON.parse(row.data),photo:row.photo_type ? '/api/listings/'+id+'/photo' : ''});
        if (method === 'DELETE') {
          return json(response, 200, {removed:Boolean(query.remove.run(id,owner).changes)});
        }
        const input = await readJson(request);
        const data = JSON.stringify(listingData(input));
        let result;
        if ('photo' in input) {
          const photo = readPhoto(input.photo);
          result = query.edit.run(data, photo?.type || null, photo?.bytes || null, id, owner);
        } else {
          result = query.editWithoutPhoto.run(data, id, owner);
        }
        if (!result.changes) throw new RequestError(404, 'Kuulutust ei leitud.');
        return json(response, 200, publicListing(query.get.get(id),owner));
      }
    }
    if (route.startsWith('/api/')) throw new RequestError(404, 'Päringut ei leitud.');
    if (method !== 'GET' && method !== 'HEAD') throw new RequestError(405, 'Päringumeetod ei ole lubatud.');
    return staticResponse(request,response,route);
  }

  const server = createServer((request,response) => {
    handle(request,response).catch(error => {
      if (response.destroyed || response.writableEnded) return;
      if (!error.status) console.error(error);
      json(response, error.status || 500, {error:error.status ? error.message : 'Serveris tekkis tõrge.'});
    });
  });
  server.once('close', () => db.close());
  return server;
}
