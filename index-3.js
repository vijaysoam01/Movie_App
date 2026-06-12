const carousalImages = [
  "https://wallpapercave.com/wp/wp1934740.jpg",
  "https://www.tallengestore.com/cdn/shop/products/Midway_2019_-_Hollywood_War_WW2_Original_Movie_Poster_560cd581-c16f-46e2-a498-b9c61f2fb676.jpg?v=1582782930",
  "https://wallpapercave.com/wp/wp10387943.jpg",
];

let allmovies = [];
// carousal
let currentSlide = 0;
const carousalContainer = document.getElementById("carousal-container");

// INIT
function initCarousal() {
  carousalContainer.innerHTML = `
    <button class="prev carousal-btn">Prev</button>
    <button class="next carousal-btn">Next</button>
  `;

  carousalImages.forEach((imageUrl, index) => {
    const slide = document.createElement("div");
    slide.className = "carousal-slide";

    if (index === 0) {
      slide.classList.add("active");
    }

    const img = document.createElement("img");
    img.src = imageUrl;
    img.className = "carousal-image";

    slide.appendChild(img);
    carousalContainer.appendChild(slide);
  });

  // Attach events AFTER rendering
  document.querySelector(".next").addEventListener("click", nextSlide);
  document.querySelector(".prev").addEventListener("click", prevSlide);
}

// SHOW SLIDE
function showSlide(index) {
  const slides = document.querySelectorAll(".carousal-slide");

  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

// NEXT
function nextSlide() {
  currentSlide = (currentSlide + 1) % carousalImages.length;
  showSlide(currentSlide);
}

// PREV
function prevSlide() {
  currentSlide =
    (currentSlide - 1 + carousalImages.length) % carousalImages.length;
  showSlide(currentSlide);
}

// AUTO SLIDE (optional 🔥)
setInterval(nextSlide, 3000);

// search input
const searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", handleSearch);
function handleSearch(e) {
  const searchText = e.target.value.toLowerCase();

  const filteredMovies = allmovies.filter((movie) => {
    return (
      movie.title.toLowerCase().includes(searchText) ||
      movie.Category.toLowerCase().includes(searchText)
    );
  });

  displaymovies(filteredMovies);
}

const moviecontainer = document.getElementById("movies-container");

async function getMoviesData() {
  try {
    const response = await fetch("http://localhost:3000/movies");
    allmovies = await response.json();
    displaymovies(allmovies);
  } catch (err) {
    console.log(err);
  }
}
async function addToFav(movie) {
  try {
    await fetch("http://localhost:3000/favourites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });

    alert("Added to favourites ❤️");
  } catch (err) {
    console.log(err);
  }
}

async function handleCart(movie) {
  try {
    let res = await fetch("http://localhost:3000/cart");
    let data = await res.json();

    // 🔥 FIX: compare by title (or imdbID if you have)
    let alreadyExists = data.find((item) => item.title === movie.title);

    if (alreadyExists) {
      alert("Movie already in cart ⚠️");
      return;
    }

    await fetch("http://localhost:3000/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(movie),
    });

    alert(`${movie.title} added to cart 🎬`);
  } catch (err) {
    console.log(err);
  }
}

function displaymovies(movies = allmovies) {
  if (!moviecontainer) {
    console.log("Movie container is missing");
  }
  if (!movies || movies.length == 0) {
    moviecontainer.innerHTML = `<p>movie not available <p>`;
  }
  moviecontainer.innerHTML = "";
  movies.forEach((movie) => {
    const card = document.createElement("div");

    card.className = "movie-card";
    card.innerHTML = `
    <div class="movie-poster">
      <img src=${movie.poster} class="movie-poster-img">
    </div>
    <div class="movie-info">
      <div class="movie-title">${movie.title}</div>
      <div class="movie-year">${movie.year}</div>
      <div class="movie-category">${movie.Category}</div> 
      <div class="movie-rating">${movie.rating}</div>   
      <div class="movie-buttons">
        <button class="nav-btn btn-cart">Cart</button>
        <button class="nav-btn btn-favourite">Favourite</button>
      </div>
    </div>
  `;

    // ✅ CART
    let cartBtn = card.querySelector(".btn-cart");
    cartBtn.addEventListener("click", () => {
      handleCart(movie);
    });

    // ✅ FAVOURITE (🔥 FIX HERE)
    let favBtn = card.querySelector(".btn-favourite");
    favBtn.addEventListener("click", () => {
      addToFav(movie);
    });

    moviecontainer.appendChild(card);
  });
}

const user = JSON.parse(localStorage.getItem("user"));
const authSection = document.getElementById("auth-section");

if (user) {
  // Get only first name
  const firstName = user.name?.split(" ")[0] || "User";

  authSection.innerHTML = `
    <div class="user-box">
      <span class="user-text">Hi, ${firstName}</span>
      <button id="logout-btn" class="nav-btn transparent-btn">Logout</button>
    </div>
  `;

  document.getElementById("logout-btn").addEventListener("click", () => {
    localStorage.removeItem("user");
    location.reload();
  });
}

getMoviesData();
initCarousal();
