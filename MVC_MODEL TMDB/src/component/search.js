import { MovieController } from '../controller.js';
import {
  renderMovieGallery,
  renderSeriesGallery
} from './component.js';

export function setupSearch() {
  const toggleBtn = document.getElementById('toggle-search');
  const searchContainer = document.getElementById('search-container');
  const searchInput = document.getElementById('search-input');

  const moviesTitle = document.getElementById('movies');
  const seriesTitle = document.getElementById('series');

  toggleBtn.addEventListener('click', () => {
    searchContainer.classList.toggle('hidden');
    searchInput.focus();
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    const allMovies = MovieController.getAllMovies();
    const allSeries = MovieController.getAllSeries();

    // Filtrer les films
    const filteredMovies = allMovies.filter(movie =>
      movie.title.toLowerCase().includes(query)
    );

    // Filtrer les séries
    const filteredSeries = allSeries.filter(serie =>
      serie.name.toLowerCase().includes(query)
    );

    // Afficher les résultats filtrés
    renderMovieGallery(filteredMovies);
    renderSeriesGallery(filteredSeries);

    // Masquer ou afficher les titres
    moviesTitle.style.display = query ? 'none' : 'block';
    seriesTitle.style.display = query ? 'none' : 'block';
  });
}
