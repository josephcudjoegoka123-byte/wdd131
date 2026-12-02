
const destinations = [
  { name: `Accra`, region: `Greater Accra`, price: 120, rating: 4.8, img: `https://images.unsplash.com/photo-1577948000111-9c970dfe3743?w=800&q=70`, desc: `Capital city, beaches, Makola Market, Kwame Nkrumah Mausoleum and vibrant nightlife.` },
  { name: `Kumasi`, region: `Ashanti`, price: 95, rating: 4.7, img: `https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=70`, desc: `Heart of Ashanti Kingdom, Kejetia Market, Manhyia Palace and rich Kente weaving.` },
  { name: `Cape Coast`, region: `Central`, price: 85, rating: 4.9, img: `https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=70`, desc: `Historic Cape Coast Castle, Kakum National Park canopy walk and beautiful beaches.` },
  { name: `Ho`, region: `Volta`, price: 70, rating: 4.6, img: `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=70`, desc: `Mount Afadjato, Wli Waterfalls and peaceful Volta landscapes.` },
  { name: `Takoradi`, region: `Western`, price: 80, rating: 4.5, img: `https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800&q=70`, desc: `Twin city, harbour, beaches and gateway to Nzulezu stilt village.` },
  { name: `Tamale`, region: `Northern`, price: 65, rating: 4.6, img: `https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=70`, desc: `Northern culture, Mole National Park, shea butter markets and savannah safaris.` }
];

const foods = [
  { name: `Jollof Rice`, price: 25, desc: `Ghana's famous spicy tomato rice, served with chicken or fish.` },
  { name: `Waakye`, price: 18, desc: `Rice and beans with stew, egg, and shito - a classic breakfast.` },
  { name: `Banku & Tilapia`, price: 30, desc: `Fermented corn dough with grilled tilapia and pepper sauce.` }
];

const btn = document.querySelector('#menu');
const nav = document.querySelector('.navigation');

btn.addEventListener('click', () => {
  nav.classList.toggle('open');
  btn.classList.toggle('open');
});


function displayDestinations(filter = `All`) {
  const container = document.querySelector(`#destinationGrid`);
  if (!container) return;
  const filtered = destinations.filter((d) => filter === `All` || d.region === filter);
  container.innerHTML = filtered.map((d) => `
    <article class="card">
      <img src="${d.img}" alt="${d.name}, Ghana" loading="lazy" width="800" height="200">
      <div class="card-body">
        <h3>${d.name}</h3>
        <p><strong>Region:</strong> ${d.region} | ⭐ ${d.rating} | From $${d.price}/day</p>
        <p>${d.desc}</p>
        <button class="btn fav-btn" data-name="${d.name}">♡ Save to Favorites</button>
      </div>
    </article>
  `).join(``);
  attachFavButtons();
}

function getFavorites() {
  return JSON.parse(localStorage.getItem(`ghanaFavs`) || `[]`);
}
function saveFavorite(name) {
  let favs = getFavorites();
  if (favs.includes(name)) {
    favs = favs.filter((f) => f !== name);
  } else {
    favs.push(name);
  }
  localStorage.setItem(`ghanaFavs`, JSON.stringify(favs));
  updateFavCount();
  updateFavList();
}
function updateFavCount() {
  const el = document.querySelector(`#favCount`);
  if (el) el.textContent = `${getFavorites().length}`;
}
function updateFavList() {
  const el = document.querySelector(`#favList`);
  if (!el) return;
  const favs = getFavorites();
  if (favs.length === 0) {
    el.innerHTML = `<p>No favorites yet. Click ♡ on a destination to save it here!</p>`;
  } else {
    el.innerHTML = `<p class="fav">Your Favorites: ${favs.join(` • `)}</p>`;
  }
}
function attachFavButtons() {
  document.querySelectorAll(`.fav-btn`).forEach((btn) => {
    btn.addEventListener(`click`, () => saveFavorite(btn.dataset.name));
  });
}

function calculateTrip() {
  const destSelect = document.querySelector(`#tripDestination`);
  const days = document.querySelector(`#tripDays`);
  const result = document.querySelector(`#tripResult`);
  if (!destSelect || !days || !result) return;
  const found = destinations.find((d) => d.name === destSelect.value);
  const numDays = Number(days.value);
  if (!found || numDays <= 0) {
    result.innerHTML = `<p>Please choose a destination and valid number of days.</p>`;
    return;
  }
  const total = found.price * numDays;
  let message = ``;
  if (total < 300) {
    message = `Budget-friendly trip!`;
  } else if (total < 700) {
    message = `Great mid-range trip.`;
  } else {
    message = `Premium trip - worth every cedi!`;
  }
  result.innerHTML = `
    <h3>Your Trip Estimate</h3>
    <p><strong>${found.name}</strong> for ${numDays} days = <strong>$${total}</strong></p>
    <p>${message}</p>
    <p>Rating: ⭐ ${found.rating} - ${found.desc}</p>
  `;
}

function handlePlanForm() {
  const form = document.querySelector(`#planForm`);
  if (!form) return;
  form.addEventListener(`submit`, (e) => {
    e.preventDefault();
    const name = document.querySelector(`#visitorName`).value;
    const dest = document.querySelector(`#tripDestination`).value;
    const month = document.querySelector(`#tripMonth`).value;
    const saved = { name, dest, month };
    localStorage.setItem(`ghanaPlan`, JSON.stringify(saved));
    const out = document.querySelector(`#planOutput`);
    out.innerHTML = `<h3>Akwaaba, ${name}!</h3><p>Your trip to <strong>${dest}</strong> in <strong>${month}</strong> is saved. We will send you travel tips!</p>`;
  });
}


function initCommon() {
  const yearEl = document.querySelector(`#currentyear`);
  if (yearEl) yearEl.textContent = `${new Date().getFullYear()}`;
  const modEl = document.querySelector(`#lastModified`);
  if (modEl) modEl.textContent = `Last Modified: ${document.lastModified}`;
  const menuBtn = document.querySelector(`#menuBtn`);
  const nav = document.querySelector(`#mainNav`);
  if (menuBtn && nav) {
    menuBtn.addEventListener(`click`, () => {
      nav.style.display = nav.style.display === `flex` ? `none` : `flex`;
    });
  }
  const calcBtn = document.querySelector(`#calcBtn`);
  if (calcBtn) calcBtn.addEventListener(`click`, calculateTrip);
  const filterBtns = document.querySelectorAll(`.filter-bar button`);
  filterBtns.forEach((b) => {
    b.addEventListener(`click`, () => {
      filterBtns.forEach((x) => x.classList.remove(`active`));
      b.classList.add(`active`);
      displayDestinations(b.dataset.filter);
    });
  });

  const saved = JSON.parse(localStorage.getItem(`ghanaPlan`) || `null`);
  const savedEl = document.querySelector(`#savedPlan`);
  if (saved && savedEl) {
    savedEl.innerHTML = `<p>Welcome back, ${saved.name}! Your last plan was ${saved.dest} in ${saved.month}.</p>`;
  }
}

document.addEventListener(`DOMContentLoaded`, () => {
  initCommon();
  displayDestinations();
  updateFavCount();
  updateFavList();
  handlePlanForm();
});