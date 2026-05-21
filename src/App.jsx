import React, { useState } from 'react';
import './App.css';

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=100&h=100&fit=crop';

export default function App() {
  // ==========================================
  // ALL JAVASCRIPT LOGIC
  // ==========================================
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: 'Inception',
      imageUrl: DEFAULT_AVATAR,
      rating: 5,
      review: 'A mind-bending masterpiece that keeps you on the edge of your seat. Nolan at his finest!',
      genre: 'Sci-Fi / Thriller',
      releaseYear: '2010',
      platform: 'Netflix'
    }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const initForm = { title: '', review: '', rating: 0, genre: '', releaseYear: '', platform: '' };
  const [formData, setFormData] = useState(initForm);
  const [error, setError] = useState('');
  const [hoverRating, setHoverRating] = useState(0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleRating = (rating) => {
    setFormData({ ...formData, rating });
    setError('');
  };

  const closeAndResetModal = () => {
    setIsModalOpen(false);
    setFormData(initForm);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.review || formData.rating === 0 || !formData.genre || !formData.releaseYear || !formData.platform) {
      return setError('Please fill all fields and provide a rating.');
    }
    
    // Add new review to existing array
    setMovies([{ ...formData, imageUrl: DEFAULT_AVATAR, id: Date.now() }, ...movies]);
    closeAndResetModal();
  };

  // ==========================================
  // ALL HTML (JSX) RENDERING
  // ==========================================
  return (
    <div className="app-container">
      <header className="header">
        <h1>Movie Reviews</h1>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          + Add Review
        </button>
      </header>

      <main className="cards-grid">
        {movies.length === 0 ? (
          <div className="empty-state">No reviews yet. Click "Add Review" to get started!</div>
        ) : (
          movies.map(movie => (
            <div key={movie.id} className="movie-card">
              <img src={movie.imageUrl} alt={`${movie.title} poster`} className="movie-poster" />
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-meta">
                  <span>{movie.genre}</span>
                  <span>{movie.releaseYear}</span>
                  <span>{movie.platform}</span>
                </div>
                <div className="movie-rating">
                  {[1, 2, 3, 4, 5].map(s => (
                    <span key={s}>{s <= movie.rating ? '★' : '☆'}</span>
                  ))}
                </div>
                <p className="movie-review">{movie.review}</p>
              </div>
            </div>
          ))
        )}
      </main>

      {/* Modal - only rendered when open */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Add Movie Review</h2>
              <button className="close-btn" onClick={closeAndResetModal}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title">Movie Name</label>
                <input name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Inception" />
              </div>
              <div className="form-group">
                <label htmlFor="genre">Genre</label>
                <input name="genre" value={formData.genre} onChange={handleChange} placeholder="e.g. Sci-Fi / Thriller" />
              </div>
              <div className="form-group form-row">
                <div>
                  <label htmlFor="releaseYear">Release Year</label>
                  <input
                    type="number"
                    name="releaseYear"
                    min="1900"
                    max="2099"
                    value={formData.releaseYear}
                    onChange={handleChange}
                    placeholder="2010"
                  />
                </div>
                <div>
                  <label htmlFor="platform">Platform</label>
                  <input name="platform" value={formData.platform} onChange={handleChange} placeholder="Netflix" />
                </div>
              </div>
              <div className="form-group">
                <label>Rating</label>
                <div className="star-rating-input">
                  {[1, 2, 3, 4, 5].map(star => (
                    <span
                      key={star}
                      className={`star ${star <= (hoverRating || formData.rating) ? 'active' : ''}`}
                      onClick={() => handleRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="review">Review</label>
                <textarea name="review" value={formData.review} onChange={handleChange} placeholder="Thoughts..." />
              </div>
              {error && <p className="error-text">{error}</p>}
              <button type="submit" className="btn-primary submit-btn">Submit Review</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
