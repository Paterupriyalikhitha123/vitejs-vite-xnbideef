import React, { useState } from 'react';
import './App.css';

export default function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [error, setError] = useState('');

  const searchBooks = async () => {
    if (!query) {
      setError('Please enter a book title!');
      setBooks([]);
      return;
    }
    setError('');

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();

      if (data.docs.length === 0) {
        setError('No books found. Try another title.');
        setBooks([]);
        return;
      }

      setBooks(data.docs.slice(0, 12)); // show top 12 results
    } catch (err) {
      setError('Something went wrong. Please try again later.');
    }
  };

  return (
    <div className="app">
      <h1 className="title">📚 Book Finder</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search for a book..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={searchBooks}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="grid">
        {books.map((book, index) => (
          <div key={index} className="card">
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
              />
            ) : (
              <div className="placeholder"></div>
            )}
            <h3>{book.title}</h3>
            <p>{book.author_name ? book.author_name[0] : 'Unknown Author'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
