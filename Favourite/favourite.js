let allFavMovies = [];
const favContainer = document.getElementById("favourite-container");

// 📥 Fetch favourite data
async function getFavData() {
  try {
    const response = await fetch("http://localhost:3000/favourites");
    allFavMovies = await response.json();
    displayFav(allFavMovies);
  } catch (err) {
    console.log(err);
  }
}

// ❌ Remove from favourites
async function deleteFromFav(id) {
  try {
    await fetch(`http://localhost:3000/favourites/${id}`, {
      method: "DELETE",
    });

    alert("Removed from favourites ❌");
    getFavData();
  } catch (err) {
    console.log(err);
  }
}

// 🖼️ Display favourites
function displayFav(movies) {
  if (!favContainer) return;

  if (!movies.length) {
    favContainer.innerHTML = `<p>No favourite movies 😢</p>`;
    return;
  }

  favContainer.innerHTML = "";

  movies.forEach((movie) => {
    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
      <div class="movie-poster">
        <img src="${movie.poster}" alt="${movie.title}">
      </div>

      <div class="movie-info">
        <h3 class="movie-title">${movie.title}</h3>
        <p class="movie-year">${movie.year}</p>
        <p class="movie-category">${movie.Category}</p>
        <p class="movie-rating">⭐ ${movie.rating}</p>

        <div class="movie-buttons">
          <button class="remove-btn">Remove ❌</button>
        </div>
      </div>
    `;

    const removeBtn = card.querySelector(".remove-btn");
    removeBtn.addEventListener("click", () => {
      deleteFromFav(movie.id);
    });

    favContainer.appendChild(card);
  });
}

// 🚀 Load
getFavData();
