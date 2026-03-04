
const apiKey = "a0c2d2d";

/* -------------------- FAVORITES STORAGE -------------------- */

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

/* -------------------- SEARCH MOVIES -------------------- */

async function searchMovie() {
    const movieName = document.getElementById("searchInput").value;
    const container = document.getElementById("moviesContainer");
    const loading = document.getElementById("loading");

    if (movieName.trim() === "") return;

    container.innerHTML = "";
    loading.classList.remove("hidden");

    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${movieName}`);
        const data = await response.json();

        loading.classList.add("hidden");

        if (data.Response === "False") {
            container.innerHTML = "<p>No movies found.</p>";
            return;
        }

        data.Search.forEach(movie => {
            const card = document.createElement("div");
            card.classList.add("movie-card");

            card.innerHTML = `
                <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200"}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button onclick="addToFavorites(event, '${movie.imdbID}', '${movie.Title}', '${movie.Year}', '${movie.Poster}')">
                    ⭐ Add to Favorites
                </button>
            `;

            card.onclick = () => getMovieDetails(movie.imdbID);

            container.appendChild(card);
        });

    } catch (error) {
        loading.classList.add("hidden");
        container.innerHTML = "<p>Something went wrong.</p>";
        console.error(error);
    }
}

/* -------------------- MOVIE DETAILS MODAL -------------------- */

async function getMovieDetails(id) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${id}`);
        const movie = await response.json();

        const modal = document.getElementById("movieModal");
        const details = document.getElementById("modalDetails");

        details.innerHTML = `
            <h2>${movie.Title}</h2>
            <p><strong>Year:</strong> ${movie.Year}</p>
            <p><strong>Genre:</strong> ${movie.Genre}</p>
            <p><strong>IMDB Rating:</strong> ${movie.imdbRating}</p>
            <p><strong>Plot:</strong> ${movie.Plot}</p>
        `;

        modal.style.display = "flex";

    } catch (error) {
        console.error(error);
    }
}

function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

/* -------------------- ADD TO FAVORITES -------------------- */

function addToFavorites(event, id, title, year, poster) {
    event.stopPropagation(); // prevent modal open

    const exists = favorites.some(movie => movie.id === id);

    if (exists) {
        alert("Already in favorites!");
        return;
    }

    const movie = { id, title, year, poster };

    favorites.push(movie);
    localStorage.setItem("favorites", JSON.stringify(favorites));

    displayFavorites();
}

/* -------------------- DISPLAY FAVORITES -------------------- */

function displayFavorites() {
    const container = document.getElementById("favoritesContainer");
    container.innerHTML = "";

    if (favorites.length === 0) {
        container.innerHTML = "<p>No favorites added yet.</p>";
        return;
    }

    favorites.forEach(movie => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.poster}">
            <h3>${movie.title}</h3>
            <p>${movie.year}</p>
            <button onclick="removeFavorite('${movie.id}')">❌ Remove</button>
        `;

        container.appendChild(card);
    });
}

/* -------------------- REMOVE FAVORITE -------------------- */

function removeFavorite(id) {
    favorites = favorites.filter(movie => movie.id !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
}

/* -------------------- LOAD FAVORITES ON PAGE LOAD -------------------- */

displayFavorites();