const API_KEY = "d07266c1";

export async function searchMovies(name) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${name}`
  );

  const data = await response.json();

  console.log(data);

  if (data.Search) {
    return data.Search;
  } else {
    return [];
  }
}

export async function getMovieDetails(id) {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );

  const data = await response.json();

  return data;
}