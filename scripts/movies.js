// IMPORT JSON FORMATTED DATA
import {movies} from "../data/movies.mjs";

const showMovies = document.querySelector("#showMovies");
const popupBox = document.querySelector("#popupBox");
const popupInfo = document.querySelector("#popupBox div");
const closeButton = document.querySelector("#closeButton");
const pageTitle = document.querySelector("#pageTitle");

// DISPLAY ALL THE MOVIES
function displayMovies(movieList) {
  showMovies.innerHTML = "";

  movieList.forEach((movie) => {
    const movieCard = document.createElement("section");

    movieCard.innerHTML = `
      <h2>${movie.title}</h2>
      <img src="images/${movie.image_url}" 
           alt="${movie.title}" 
           width="300" 
           height="450"
           loading="lazy">
      <button>Movie Details</button>
    `;

    movieCard.querySelector("button").addEventListener("click", () => showStuff(movie));

    showMovies.appendChild(movieCard);
  });
}

// SHOW MOVIE INFORMATION
function showStuff(m) {
  popupInfo.innerHTML = `
    <h2>${m.title}</h2>
    <p><span>Studio: </span>${m.studio}</p>
    <p><span>Director: </span>${m.director}</p>
    <p><span>Release Date: </span>${m.release_date}</p>
    <p><span>Rating: </span>${m.rating}</p>
    <p><span>Summary: </span>${m.summary}</p>
  `;

  popupBox.showModal();
}

// CLOSE DIALOG
closeButton.addEventListener("click", () => popupBox.close());

// FILTER MOVIES
function filterMovies(studio, buttonId) {
  if (studio === "All") {
    displayMovies(movies);
    pageTitle.textContent = "Animated Movies";
  } else {
    const filteredMovies = movies.filter((movie) => movie.studio === studio);

    displayMovies(filteredMovies);
    pageTitle.textContent = `${studio} Movies`;
  }

  // WAYFINDING
  document.querySelectorAll("#navbar button").forEach((button) => {
    button.classList.remove("active");
  });

  document.querySelector(`#${buttonId}`).classList.add("active");
}

// ALL MOVIES
document.querySelector("#all").addEventListener("click", () => {
  filterMovies("All", "all");
});

// PIXAR
document.querySelector("#pixar").addEventListener("click", () => {
  filterMovies("Pixar", "pixar");
});

// DISNEY
document.querySelector("#disney").addEventListener("click", () => {
  filterMovies("Walt Disney Animation Studios", "disney");
});

// DREAMWORKS
document.querySelector("#dreamworks").addEventListener("click", () => {
  filterMovies("DreamWorks Animation", "dreamworks");
});

// STUDIO GHIBLI
document.querySelector("#ghibli").addEventListener("click", () => {
  filterMovies("Studio Ghibli", "ghibli");
});

// SONY
document.querySelector("#sony").addEventListener("click", () => {
  filterMovies("Sony Pictures Animation", "sony");
});

// INITIAL DISPLAY
displayMovies(movies);
