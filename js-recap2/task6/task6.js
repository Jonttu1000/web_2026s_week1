const countInput = prompt('How many movies would you like to rate?');
const result = document.querySelector('#result');
const movieCount = Number(countInput);

if (countInput === null || !Number.isInteger(movieCount) || movieCount < 1) {
  result.textContent = 'Please enter a positive whole number of movies.';
} else {
  const movies = [];

  for (let index = 0; index < movieCount; index += 1) {
    const title = prompt(`Enter the title of movie ${index + 1}:`);
    const ratingInput = prompt(`Enter a rating from 1 to 5 for ${title}:`);
    const rating = Number(ratingInput);

    if (title === null || title.trim() === '' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
      alert('Please restart and enter a movie title and a whole-number rating from 1 to 5.');
      result.textContent = 'Movie information was incomplete or invalid.';
      break;
    }

    movies.push({title, rating});
  }

  if (movies.length === movieCount) {
    movies.sort((firstMovie, secondMovie) => secondMovie.rating - firstMovie.rating);

    const heading = document.createElement('h2');
    heading.textContent = 'Movies sorted by rating';
    result.append(heading);

    const movieList = document.createElement('ul');

    for (const movie of movies) {
      const listItem = document.createElement('li');
      listItem.textContent = `${movie.title}: ${movie.rating}/5`;
      movieList.append(listItem);
    }

    result.append(movieList);

    const highestRatedMovie = movies[0];
    const highestRated = document.createElement('p');
    highestRated.textContent =
      `Highest-rated movie: ${highestRatedMovie.title} (${highestRatedMovie.rating}/5).`;
    result.append(highestRated);
  }
}
