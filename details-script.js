const urlParams = new URLSearchParams(window.location.search);
const movieId = parseInt(urlParams.get('id'));

async function loadMovieDetails() {
  try {
    let moviesData = JSON.parse(localStorage.getItem('moviesData'));
    
    if (!moviesData) {
      const response = await fetch('./movies.json');
      const data = await response.json();
      moviesData = data.movies;
    }
    
    const movie = moviesData.find(m => m.id === movieId);
    
    if (movie) {
      displayMovieDetails(movie);
    } else {
      showMovieNotFound();
    }
  } catch (error) {
    console.error('Error loading movie details:', error);
    showMovieNotFound();
  }
}

function displayMovieDetails(movie) {
  const movieDetails = document.getElementById('movieDetails');
  
  // Get all quality options from downloadLinks object
  const qualities = Object.keys(movie.downloadLinks);
  
  movieDetails.innerHTML = `
    <div class="movie-header">
      <div class="poster-section">
        <img src="${movie.poster}" alt="${movie.title}" class="movie-poster-large">
      </div>
      
      <div class="info-section">
        <h1>${movie.title} ${movie.subtitle}</h1>
        
        <div class="movie-info-table">
          <div class="info-row">
            <span class="info-label">iMDB Rating:</span>
            <span class="info-value">
              <a href="${movie.imdbLink}" target="_blank" class="imdb-link">
                <i class="fas fa-star"></i> ${movie.imdbRating}/10
              </a>
            </span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Genre:</span>
            <span class="info-value">${movie.genre}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Stars:</span>
            <span class="info-value">${movie.stars}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Director:</span>
            <span class="info-value">${movie.director}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Language:</span>
            <span class="info-value">${movie.language}</span>
          </div>
          
          <div class="info-row">
            <span class="info-label">Quality:</span>
            <span class="info-value">${qualities.join(' | ')}</span>
          </div>
        </div>
        
        <div class="additional-meta">
          <div class="meta-badge">
            <i class="fas fa-calendar"></i> ${movie.year}
          </div>
          <div class="meta-badge">
            <i class="fas fa-clock"></i> ${movie.duration}
          </div>
        </div>
      </div>
    </div>
    
    <div class="description-section">
      <h2><i class="fas fa-info-circle"></i> Movie Description</h2>
      <p>${movie.description}</p>
    </div>
    
    <div class="download-section">
      <h2><i class="fas fa-download"></i> Download Links</h2>
      
      <div class="quality-download-grid">
        ${qualities.map(quality => `
          <div class="quality-download-item">
            <div class="quality-name">${quality}</div>
            <div class="quality-size">${movie.fileSizes[quality]}</div>
            <a href="${movie.downloadLinks[quality]}" class="download-quality-btn" download>
              <i class="fas fa-download"></i> Download ${quality}
            </a>
          </div>
        `).join('')}
      </div>
      
      <div class="download-info-box">
        <div class="info-item">
          <i class="fas fa-shield-alt"></i>
          <span>100% Safe & Secure</span>
        </div>
        <div class="info-item">
          <i class="fas fa-bolt"></i>
          <span>High Speed Servers</span>
        </div>
        <div class="info-item">
          <i class="fas fa-check-circle"></i>
          <span>No Ads | Direct Links</span>
        </div>
      </div>
    </div>
    
    <div class="screenshots-section">
      <h2><i class="fas fa-images"></i> Movie Screenshots</h2>
      <div class="screenshots-grid">
        ${movie.screenshots.map((screenshot, index) => `
          <div class="screenshot-item">
            <img src="${screenshot}" alt="Screenshot ${index + 1}">
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  document.title = `${movie.title} ${movie.subtitle} - Download | Movie Hub`;
}

function showMovieNotFound() {
  document.getElementById('movieDetails').innerHTML = `
    <div style="text-align: center; padding: 100px 20px;">
      <i class="fas fa-exclamation-circle" style="font-size: 5rem; color: #666;"></i>
      <h2 style="margin-top: 20px;">Movie Not Found</h2>
      <p style="color: #999; margin-top: 10px;">The movie you're looking for doesn't exist.</p>
      <a href="index.html" style="display: inline-block; margin-top: 30px; padding: 15px 30px; background: linear-gradient(135deg, #6366f1, #ec4899); color: white; text-decoration: none; border-radius: 10px; font-weight: 700;">Go Back Home</a>
    </div>
  `;
}

loadMovieDetails();
