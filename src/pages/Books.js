import React, { useEffect, useState, useCallback } from 'react';
import { getBooks, getGenres } from '../services/api';
import BookCard from '../components/user/BookCard';
import './Books.css';

export default function Books() {
  const [books, setBooks]     = useState([]);
  const [genres, setGenres]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1, total: 0 });

  const [filters, setFilters] = useState({
    search: '', genre: '', minPrice: '', maxPrice: '', page: 1, sort: '-createdAt',
  });

  // Load genres once
  useEffect(() => {
    getGenres().then(res => setGenres(res.data.genres)).catch(() => {});
  }, []);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search)   params.search   = filters.search;
      if (filters.genre)    params.genre    = filters.genre;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      params.page  = filters.page;
      params.limit = 16;
      params.sort  = filters.sort;

      const res = await getBooks(params);
      setBooks(res.data.books);
      setPagination({ currentPage: res.data.currentPage, totalPages: res.data.totalPages, total: res.data.total });
    } catch { setBooks([]); }
    finally  { setLoading(false); }
  }, [filters]);

  useEffect(() => { loadBooks(); }, [loadBooks]);

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(f => ({ ...f, page: 1 }));
  };

  const resetFilters = () => setFilters({ search: '', genre: '', minPrice: '', maxPrice: '', page: 1, sort: '-createdAt' });

  return (
    <div className="page">
      <div className="container">
        <h1 className="page-title">Browse Books</h1>
        <p className="page-subtitle">{pagination.total} books available</p>

        {/* Search & filters */}
        <form className="filter-bar" onSubmit={handleSearch}>
          <input
            className="form-control search-input"
            placeholder="Search by title or author..."
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value, page: 1 }))}
          />

          <select
            className="form-control filter-select"
            value={filters.genre}
            onChange={e => setFilters(f => ({ ...f, genre: e.target.value, page: 1 }))}
          >
            <option value="">All Genres</option>
            {genres.map(g => <option key={g} value={g}>{g}</option>)}
          </select>

          {/* <input
            className="form-control price-input"
            type="number" placeholder="Min ₹"
            value={filters.minPrice}
            onChange={e => setFilters(f => ({ ...f, minPrice: e.target.value, page: 1 }))}
          />
          <input
            className="form-control price-input"
            type="number" placeholder="Max ₹"
            value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: e.target.value, page: 1 }))}
          /> */}

          <select
            className="form-control filter-select"
            value={filters.sort}
            onChange={e => setFilters(f => ({ ...f, sort: e.target.value, page: 1 }))}
          >
            <option value="-createdAt">Newest</option>
            <option value="price">Price: Low→High</option>
            <option value="-price">Price: High→Low</option>
            <option value="title">A–Z</option>
          </select>

          <button type="submit" className="btn btn-primary">Search</button>
          <button type="button" className="btn btn-ghost" onClick={resetFilters}>Reset</button>
        </form>

        {/* Results */}
        {loading ? (
          <div className="loader-wrap"><div className="spinner" /></div>
        ) : books.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📭</div>
            <h3>No books found</h3>
            <p>Try adjusting your search or filters</p>
            <button className="btn btn-outline" style={{ marginTop: '1rem' }} onClick={resetFilters}>Clear Filters</button>
          </div>
        ) : (
          <>
            <div className="books-grid fade-up">
              {books.map(book => <BookCard key={book._id} book={book} />)}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="pagination">
                <button
                  className="btn btn-ghost btn-sm"
                  disabled={pagination.currentPage === 1}
                  onClick={() => setFilters(f => ({ ...f, page: f.page - 1 }))}
                >← Prev</button>

                <span className="page-info">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <button
                  className="btn btn-ghost btn-sm"
                  disabled={pagination.currentPage === pagination.totalPages}
                  onClick={() => setFilters(f => ({ ...f, page: f.page + 1 }))}
                >Next →</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
