
// Datos de ejemplo (edita aquí para cargar tus inmuebles desde un backend o archivo JSON).
window.PROPERTIES = [
  {
    "id": 1,
    "name": "Casa Familiar en Santa Tecla",
    "type": "Casa",
    "price": 165000,
    "location": "Santa Tecla, La Libertad",
    "bedrooms": 3,
    "bathrooms": 2,
    "area": 180,
    "description": "Casa amplia y luminosa con jardín, ubicada cerca de colegios y centros comerciales.",
    "gallery": [
      "https://picsum.photos/seed/casa1/960/640"
    ]
  },
  {
    "id": 2,
    "name": "Apartamento Moderno en San Benito",
    "type": "Apartamento",
    "price": 120000,
    "location": "San Salvador, San Benito",
    "bedrooms": 2,
    "bathrooms": 2,
    "area": 95,
    "description": "Apartamento con acabados premium, seguridad 24/7 y amenidades como piscina y gimnasio.",
    "gallery": [
      "https://picsum.photos/seed/apto2/960/640"
    ]
  },
  {
    "id": 3,
    "name": "Terreno Residencial en Lourdes",
    "type": "Terreno",
    "price": 45000,
    "location": "Colón, La Libertad",
    "bedrooms": 0,
    "bathrooms": 0,
    "area": 300,
    "description": "Terreno plano listo para construir en zona de alta plusvalía.",
    "gallery": [
      "https://picsum.photos/seed/lote3/960/640"
    ]
  },
  {
    "id": 4,
    "name": "Local Comercial en Soyapango",
    "type": "Comercial",
    "price": 98000,
    "location": "Soyapango, San Salvador",
    "bedrooms": 0,
    "bathrooms": 1,
    "area": 140,
    "description": "Local con excelente exposición y flujo peatonal, ideal para retail o oficinas.",
    "gallery": [
      "https://picsum.photos/seed/local4/960/640"
    ]
  },
  {
    "id": 5,
    "name": "Casa de Playa en El Sunzal",
    "type": "Casa",
    "price": 275000,
    "location": "Tamanique, La Libertad",
    "bedrooms": 4,
    "bathrooms": 3,
    "area": 220,
    "description": "Casa frente al mar con terraza y piscina, perfecta para descanso o alquiler vacacional.",
    "gallery": [
      "https://picsum.photos/seed/playa5/960/640"
    ]
  }
];

function toggleMenu() {
  const el = document.getElementById('main-nav');
  el.classList.toggle('open');
  if (el.classList.contains('open')) {
    el.style.display = 'flex';
  } else {
    el.style.display = '';
  }
}

function currency(n) {
  return '$ ' + Number(n).toLocaleString('es-SV') + ' USD';
}

function cardTemplate(p) {
  return `
  <article class="card">
    <img src="${(p.gallery && p.gallery[0]) || 'https://picsum.photos/seed/fallback/960/640'}" alt="${p.name}">
    <div class="card-body">
      <div class="badge">${p.type}</div>
      <h3>${p.name}</h3>
      <div class="muted small">${p.location}</div>
      <div class="price">${currency(p.price)}</div>
      <a href="propiedad.html?id=${p.id}">Ver detalle</a>
    </div>
  </article>`;
}

function renderFeatured() {
  const ctr = document.getElementById('featured');
  if (!ctr) return;
  ctr.innerHTML = PROPERTIES.slice(0, 3).map(cardTemplate).join('');
}

function goToSearch(e) {
  e.preventDefault();
  const type = document.getElementById('s-type').value;
  const loc = document.getElementById('s-location').value;
  const max = document.getElementById('s-maxprice').value;
  const params = new URLSearchParams();
  if (type) params.set('type', type);
  if (loc) params.set('loc', loc);
  if (max) params.set('max', max);
  window.location.href = 'propiedades.html?' + params.toString();
  return false;
}

function applyFilters() {
  const type = document.getElementById('f-type').value.trim();
  const loc = document.getElementById('f-location').value.trim().toLowerCase();
  const min = parseFloat(document.getElementById('f-min').value || '0');
  const max = parseFloat(document.getElementById('f-max').value || '0');
  const rooms = parseInt(document.getElementById('f-rooms').value || '0', 10);

  const filtered = PROPERTIES.filter(p => {
    const okType = !type || p.type === type;
    const okLoc = !loc || (p.location || '').toLowerCase().includes(loc);
    const okMin = !min || p.price >= min;
    const okMax = !max || p.price <= max;
    const okRooms = !rooms || (p.bedrooms || 0) >= rooms;
    return okType && okLoc && okMin && okMax && okRooms;
  });

  const list = document.getElementById('list');
  list.innerHTML = filtered.map(cardTemplate).join('') || '<p class="muted">No se encontraron resultados.</p>';
}

function resetFilters() {
  ['f-type','f-location','f-min','f-max','f-rooms'].forEach(id => document.getElementById(id).value = '');
  applyFilters();
}

function hydrateFilterFromURL() {
  const params = new URLSearchParams(location.search);
  if (params.has('type')) document.getElementById('f-type').value = params.get('type');
  if (params.has('loc')) document.getElementById('f-location').value = params.get('loc');
  if (params.has('max')) document.getElementById('f-max').value = params.get('max');
  applyFilters();
}

function renderDetail() {
  const ctr = document.getElementById('detail');
  if (!ctr) return;
  const id = parseInt(new URLSearchParams(location.search).get('id') || '0', 10);
  const p = PROPERTIES.find(x => x.id === id) || PROPERTIES[0];
  ctr.innerHTML = `
    <div class="detail">
      <div>
        <h1>${p.name}</h1>
        <div class="meta">
          <span>${p.type}</span>
          <span>${p.location}</span>
          <span>${p.bedrooms} hab.</span>
          <span>${p.bathrooms} baños</span>
          <span>${p.area} m²</span>
          <span class="price">${currency(p.price)}</span>
        </div>
        <p>${p.description}</p>
      </div>
      <div class="gallery">
        ${(p.gallery||[]).map(src => `<img src="${src}" alt="${p.name}">`).join('')}
      </div>
      <form class="contact-form" onsubmit="return handleContact(event)">
        <h3>Solicitar información</h3>
        <label>Nombre<input id="d-name" required></label>
        <label>Correo<input id="d-email" type="email" required></label>
        <label>Teléfono<input id="d-phone" required></label>
        <label>Mensaje<textarea id="d-message" rows="5" required>Estoy interesado/a en ${p.name} (ID #${p.id}). Por favor, contáctenme.</textarea></label>
        <button type="submit">Enviar</button>
      </form>
    </div>`;
}

function handleContact(e) {
  e.preventDefault();
  alert('¡Gracias! Hemos recibido su mensaje. Nos pondremos en contacto pronto.');
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  const list = document.getElementById('list');
  if (list) {
    hydrateFilterFromURL();
  }
  renderDetail();
});


(function(){
  const params = new URLSearchParams(location.search);
  if (params.get('alquiler') === '1') {
    console.log('Vista de alquiler (demo): ajustar fuente de datos para alquileres en un back real).');
  }
})();
