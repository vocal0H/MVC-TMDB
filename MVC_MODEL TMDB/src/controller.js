import { MovieModel } from './model.js';
import {renderMovieGallery, renderFavoritesList, renderSeriesGallery} from './component/component.js';

let allMovies = [];
let allSeries = [];


export const MovieController = {
  async init() {
    allMovies = await MovieModel.getPopularMovies();
    allSeries = await MovieModel.getPopularSeries();

    renderMovieGallery(allMovies);
    renderSeriesGallery(allSeries);

    this.updateFavoritesList();
  },


  addFavorite(movieId) {
    MovieModel.saveFavorite(movieId);
    this.updateFavoritesList();
  },


  removeFavorite(movieId) {
    MovieModel.removeFavorite(movieId);
    this.updateFavoritesList();
  },


  updateFavoritesList() {
    const favoriteIds = MovieModel.getFavorites();
    const favoriteMovies = allMovies.filter(movie => favoriteIds.includes(movie.id));
    const favoriteSeries = allSeries.filter(serie => favoriteIds.includes(serie.id));
    renderFavoritesList([...favoriteMovies, ...favoriteSeries]);
  },

  
    // ✅ Renvoie tous les films (utile pour la recherche)
  getAllMovies() {
    return allMovies;
  },

  // ✅ Renvoie toutes les séries (utile pour une recherche série, si tu veux)
  getAllSeries() {
    return allSeries;
  }
};
