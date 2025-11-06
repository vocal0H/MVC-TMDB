import { MovieController } from '../controller.js';
import { MovieModel } from '../model.js';
import { fetchMovieDetails, fetchSeriesDetails } from '../service.js';

// ---------- Helpers modal (unique) ----------
const modal = document.getElementById('movie-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.getElementById('close-modal');

function openModalHtml(html) {
  if (!modal) return;
  modalBody.innerHTML = html;
  modal.classList.add('open');
  document.body.classList.add('modal-open');

  // add key handler once
  window.addEventListener('keydown', onKeyDown);
}

function closeModal() {
  if (!modal) return;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
  modalBody.innerHTML = '';
  window.removeEventListener('keydown', onKeyDown);
}

function onKeyDown(e) {
  if (e.key === 'Escape') closeModal();
}

if (modal) {
  // click outside to close
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  // close button
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
}

// ---------- Show details (fetch + render) ----------
export async function showMovieDetails(movieId) {
  try {
    // show a loading skeleton to avoid white flash
    openModalHtml(`<p>Chargement...</p>`);
    const movie = await fetchMovieDetails(movieId);
    if (!movie) {
      openModalHtml(`<p>Impossible de charger les détails.</p>`);
      return;
    }

    const html = renderMovieDetailHtml(movie);
    openModalHtml(html);
  } catch (err) {
    console.error('showMovieDetails error', err);
    openModalHtml(`<p>Erreur lors du chargement.</p>`);
  }
}

export async function showSeriesDetails(seriesId) {
  try {
    openModalHtml(`<p>Chargement...</p>`);
    const series = await fetchSeriesDetails(seriesId);
    if (!series) {
      openModalHtml(`<p>Impossible de charger les détails.</p>`);
      return;
    }
    const html = renderSeriesDetailHtml(series);
    openModalHtml(html);
  } catch (err) {
    console.error('showSeriesDetails error', err);
    openModalHtml(`<p>Erreur lors du chargement.</p>`);
  }
}

// ---------- Detail HTML builders ----------
function renderMovieDetailHtml(m) {
  const poster = m.poster_path ? `https://image.tmdb.org/t/p/w500${m.poster_path}` : '';
  return `
    <div class="modal-body-layout">
      ${poster ? `<img src="${poster}" alt="${escapeHtml(m.title)}">` : ''}
      <div class="meta">
        <h2 id="modal-title">${escapeHtml(m.title)}</h2>
        <p><strong>Release:</strong> ${escapeHtml(m.release_date || 'N/A')}</p>
        <p><strong>Rating:</strong> ${escapeHtml(String(m.vote_average || 'N/A'))} / 10</p>
        <p><strong>Overview:</strong> ${escapeHtml(m.overview || 'Aucune description.')}</p>
        <p><strong>Runtime:</strong> ${escapeHtml(m.runtime ? m.runtime + ' min' : 'N/A')}</p>
        <p><strong>Genres:</strong> ${(m.genres || []).map(g => escapeHtml(g.name)).join(', ') || 'N/A'}</p>
      </div>
    </div>
  `;
}

function renderSeriesDetailHtml(s) {
  const poster = s.poster_path ? `https://image.tmdb.org/t/p/w500${s.poster_path}` : '';
  return `
    <div class="modal-body-layout">
      ${poster ? `<img src="${poster}" alt="${escapeHtml(s.name)}">` : ''}
      <div class="meta">
        <h2 id="modal-title">${escapeHtml(s.name)}</h2>
        <p><strong>First Air Date:</strong> ${escapeHtml(s.first_air_date || 'N/A')}</p>
        <p><strong>Rating:</strong> ${escapeHtml(String(s.vote_average || 'N/A'))} / 10</p>
        <p><strong>Overview:</strong> ${escapeHtml(s.overview || 'Aucune description.')}</p>
        <p><strong>Seasons:</strong> ${escapeHtml(String(s.number_of_seasons || 'N/A'))}</p>
        <p><strong>Genres:</strong> ${(s.genres || []).map(g => escapeHtml(g.name)).join(', ') || 'N/A'}</p>
      </div>
    </div>
  `;
}

// basic escaping to avoid accidental HTML injection
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

// ---------- Galleries (render + events) ----------
export function renderMovieGallery(movies) {
  const gallery = document.getElementById('gallery');
  if (!gallery) return;
  gallery.innerHTML = '';
  const favs = MovieModel.getFavorites();

  movies.forEach(movie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : ''}" alt="${escapeHtml(movie.title)}" />
      <div class="movie-title">${escapeHtml(movie.title)}</div>
      <button class="favorite-btn" data-id="${movie.id}">${favs.includes(movie.id) ? '➖' : '➕'}</button>
    `;

    // open modal when clicking the image or title area
    card.querySelector('img')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showMovieDetails(movie.id);
    });
    card.querySelector('.movie-title')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showMovieDetails(movie.id);
    });

    // favorite button
    card.querySelector('.favorite-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(e.currentTarget.dataset.id);
      if (MovieModel.getFavorites().includes(id)) MovieController.removeFavorite(id);
      else MovieController.addFavorite(id);
      // update both galleries + favorites
      renderMovieGallery(movies);
      MovieController.updateFavoritesList();
    });

    gallery.appendChild(card);
  });
}

export function renderSeriesGallery(series) {
  const gallery = document.getElementById('series-gallery');
  if (!gallery) return;
  gallery.innerHTML = '';
  const favs = MovieModel.getFavorites();

  series.forEach(serie => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${serie.poster_path ? `https://image.tmdb.org/t/p/w500${serie.poster_path}` : ''}" alt="${escapeHtml(serie.name)}" />
      <div class="movie-title">${escapeHtml(serie.name)}</div>
      <button class="favorite-btn" data-id="${serie.id}">${favs.includes(serie.id) ? '➖' : '➕'}</button>
    `;

    card.querySelector('img')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showSeriesDetails(serie.id);
    });
    card.querySelector('.movie-title')?.addEventListener('click', (e) => {
      e.stopPropagation();
      showSeriesDetails(serie.id);
    });

    card.querySelector('.favorite-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(e.currentTarget.dataset.id);
      if (MovieModel.getFavorites().includes(id)) MovieController.removeFavorite(id);
      else MovieController.addFavorite(id);
      renderSeriesGallery(series);
      MovieController.updateFavoritesList();
    });

    gallery.appendChild(card);
  });
}

// ---------- Favorites list renderer ----------
export function renderFavoritesList(favoritesMovies) {
  const favList = document.getElementById('favorites-list');
  if (!favList) return;
  favList.innerHTML = '';
  if (!favoritesMovies || favoritesMovies.length === 0) {
    favList.innerHTML = `<p>Aucun film favori pour l'instant.</p>`;
    return;
  }
  favoritesMovies.forEach(m => {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${m.poster_path ? `https://image.tmdb.org/t/p/w200${m.poster_path}` : ''}" alt="${escapeHtml(m.title || m.name)}" />
      <div class="movie-title">${escapeHtml(m.title || m.name)}</div>
    `;
    // allow click on favorite to show details too
    card.querySelector('img')?.addEventListener('click', () => {
      // prefer movie id logic; works for both movie and series
      showMovieDetails(m.id).catch(()=>showSeriesDetails(m.id));
    });
    favList.appendChild(card);
  });
}

// ---------- burger menu small helper (kept here) ----------
export function setupBurgerMenu() {
  const burger = document.getElementById('burger');
  const navBar = document.getElementById('nav-bar');
  if (!burger || !navBar) return;
  burger.addEventListener('click', () => {
    navBar.classList.toggle('active');
    burger.classList.toggle('open');
  });
}






