let allCartMovies = [];
const cartContainer = document.getElementById("cart-container");

// 📥 Fetch cart data
async function getCartData() {
  try {
    const response = await fetch("http://localhost:3000/cart");
    allCartMovies = await response.json();
    displayCart(allCartMovies);
  } catch (err) {
    console.log(err);
  }
}

// ❌ Delete from cart
async function deleteFromCart(id) {
  try {
    await fetch(`http://localhost:3000/cart/${id}`, {
      method: "DELETE",
    });

    alert("Movie removed from cart ❌");
    getCartData(); // refresh cart
  } catch (err) {
    console.log(err);
  }
}

// 🖼️ Display cart items
function displayCart(movies) {
  if (!cartContainer) return;

  if (!movies || movies.length === 0) {
    cartContainer.innerHTML = `<p>No movies in cart 😢</p>`;
    return;
  }

  cartContainer.innerHTML = "";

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
      <button class="delete-btn">Remove ❌</button>
    </div>
  </div>
`;
    // delete button
    const deleteBtn = card.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", () => {
      deleteFromCart(movie.id);
    });

    cartContainer.appendChild(card);
  });
}

// 🚀 Load cart on page open
getCartData();
