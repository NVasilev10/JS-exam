const API_URL = 'http://localhost:3030/jsonstore/movies';

// DOM Elements
const titleInput = document.getElementById('title');
const directorInput = document.getElementById('director');
const yearInput = document.getElementById('year');
const addMovieBtn = document.getElementById('add-movie');
const editMovieBtn = document.getElementById('edit-movie');
const loadMoviesBtn = document.getElementById('load-movies');
const movieList = document.getElementById('movie-list');

let currentEditingId = null;

// Load all movies from server
async function loadMovies() {
  try {
    const response = await fetch(API_URL);
    const movies = await response.json();
    renderMovies(movies);
  } catch (error) {
    console.error('Error loading movies:', error);
  }
}

// Render movies to DOM
function renderMovies(movies) {
  movieList.innerHTML = '';
  
  Object.values(movies).forEach(movie => {
    const movieDiv = document.createElement('div');
    movieDiv.className = 'movie';
    movieDiv.innerHTML = `
      <div class="content">
        <p>${movie.title}</p>
        <p>${movie.director}</p>
        <p>${movie.year}</p>
      </div>
      <div class="buttons-container">
        <button class="change-btn">Edit</button>
        <button class="delete-btn">Remove</button>
      </div>
    `;
    
    // Edit button handler
    movieDiv.querySelector('.change-btn').addEventListener('click', () => {
      editMovie(movie);
    });
    
    // Delete button handler
    movieDiv.querySelector('.delete-btn').addEventListener('click', () => {
      deleteMovie(movie._id);
    });
    
    movieList.appendChild(movieDiv);
  });
}

// Add new movie
async function addMovie() {
  const title = titleInput.value.trim();
  const director = directorInput.value.trim();
  const year = yearInput.value.trim();
  
  if (!title || !director || !year) {
    alert('Please fill in all fields');
    return;
  }
  
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, director, year })
    });
    
    if (response.ok) {
      clearInputFields();
      loadMovies();
    }
  } catch (error) {
    console.error('Error adding movie:', error);
  }
}

// Edit mode - populate form and remove from list
function editMovie(movie) {
  currentEditingId = movie._id;
  titleInput.value = movie.title;
  directorInput.value = movie.director;
  yearInput.value = movie.year;
  
  // Toggle buttons
  addMovieBtn.disabled = true;
  editMovieBtn.disabled = false;
  
  // Remove movie from DOM
  const movieElements = movieList.querySelectorAll('.movie');
  movieElements.forEach(element => {
    if (element.querySelector('.content p:first-child').textContent === movie.title) {
      element.remove();
    }
  });
}

// Update movie
async function updateMovie() {
  if (!currentEditingId) return;
  
  const title = titleInput.value.trim();
  const director = directorInput.value.trim();
  const year = yearInput.value.trim();
  
  if (!title || !director || !year) {
    alert('Please fill in all fields');
    return;
  }
  
  try {
    const response = await fetch(`${API_URL}/${currentEditingId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title, director, year })
    });
    
    if (response.ok) {
      clearInputFields();
      currentEditingId = null;
      addMovieBtn.disabled = false;
      editMovieBtn.disabled = true;
      loadMovies();
    }
  } catch (error) {
    console.error('Error updating movie:', error);
  }
}

// Delete movie
async function deleteMovie(movieId) {
  try {
    const response = await fetch(`${API_URL}/${movieId}`, {
      method: 'DELETE'
    });
    
    if (response.ok) {
      loadMovies();
    }
  } catch (error) {
    console.error('Error deleting movie:', error);
  }
}

// Clear input fields
function clearInputFields() {
  titleInput.value = '';
  directorInput.value = '';
  yearInput.value = '';
}

// Event listeners
loadMoviesBtn.addEventListener('click', loadMovies);
addMovieBtn.addEventListener('click', addMovie);
editMovieBtn.addEventListener('click', updateMovie);