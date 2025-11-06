// service.js

// fait les appels réseau

// Gère comment on va chercher les données (appel API)

const token = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2NjgzZTVlMjJlZjdmZDBkNjgyZDkyYzBlODdlNzU2NiIsIm5iZiI6MTczOTI2OTM1NS4wMTIsInN1YiI6IjY3YWIyNGViNmViMzZkMGRhZDliYTE2MSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.DRWmN0zqA1fHbiOipui77HSq0cSIez0Mbu6deyjVK40';

export async function fetchPopularMovies() {
  const url = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';

  try {
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Erreur lors du fetch des films :', error);
    return [];
  }
}



export async function fetchPopularSeries() {
  const url = 'https://api.themoviedb.org/3/tv/popular?language=en-US&page=1';

  try {
    const response = await fetch(url, {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${token}`
      }
    });

    const data = await response.json();
    return data.results;
  } catch (error) {
    console.error('Erreur lors du fetch des séries :', error);
    return [];
  }
}


// Fetch details
export async function fetchMovieDetails(movieId) {
  const url = `https://api.themoviedb.org/3/movie/${movieId}?language=en-US`;
  try {
    const res = await fetch(url, { headers:{ accept:'application/json', Authorization:`Bearer ${token}` }});
    return await res.json();
  } catch(e){ console.error(e); return null; }
}

export async function fetchSeriesDetails(seriesId) {
  const url = `https://api.themoviedb.org/3/tv/${seriesId}?language=en-US`;
  try {
    const res = await fetch(url, { headers:{ accept:'application/json', Authorization:`Bearer ${token}` }});
    return await res.json();
  } catch(e){ console.error(e); return null; }
}