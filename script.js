let moviesData = [];

async function loadMovies() {
  try {
    const response = await fetch('./movies.json');
    const data = await response.json();
    moviesData = data.movies;
    
    localStorage.setItem('moviesData', JSON.stringify(moviesData));
    
    displayMovies(moviesData);
  } catch (error) {
    console.error('Error loading movies:', error);
    showError();
  }
}

const movieGrid = document.getElementById('movieGrid');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.querySelectorAll('.filter-btn');
const noResults = document.getElementById('noResults');

let currentCategory = 'all';
let searchQuery = '';

function displayMovies(moviesToShow) {
  movieGrid.innerHTML = '';
  
  if (moviesToShow.length === 0) {
    noResults.style.display = 'block';
    return;
  }
  
  noResults.style.display = 'none';
  
  moviesToShow.forEach(movie => {
    const movieCard = document.createElement('div');
    movieCard.classList.add('movie-card');
    movieCard.innerHTML = `
      <img class="movie-poster" src="${movie.poster}" alt="${movie.title}" />
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <div class="movie-meta">
          <span>${movie.year}</span>
          <span class="movie-rating"><i class="fas fa-star"></i> ${movie.imdbRating}</span>
        </div>
        <p class="movie-description">${movie.description}</p>
        <button class="download-btn" onclick="openDetailsPage(${movie.id})">
          <i class="fas fa-info-circle"></i> View Details
        </button>
      </div>
    `;
    movieGrid.appendChild(movieCard);
  });
}

function openDetailsPage(movieId) {
  window.open(`movie-details.html?id=${movieId}`, '_blank');
}

function filterMovies() {
  let filtered = moviesData;
  
  if (currentCategory !== 'all') {
    filtered = filtered.filter(movie => movie.category === currentCategory);
  }
  
  if (searchQuery) {
    filtered = filtered.filter(movie => 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  
  displayMovies(filtered);
}

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  filterMovies();
});

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentCategory = button.getAttribute('data-category');
    filterMovies();
  });
});

function showError() {
  movieGrid.innerHTML = `
    <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
      <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: #e74c3c; margin-bottom: 20px;"></i>
      <h2 style="color: #fff; margin-bottom: 10px;">Failed to Load Movies</h2>
      <p style="color: #999;">Please make sure movies.json file exists and use Live Server.</p>
    </div>
  `;
}

loadMovies();
