import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SearchBar() {
  const { isSearchOpen, setIsSearchOpen } = useAuth();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) inputRef.current?.focus();
  }, [isSearchOpen]);

  if (!isSearchOpen) return null;

  const submitSearch = (event) => {
    event.preventDefault();
    const value = query.trim();
    if (!value) return;
    navigate(`/search?q=${encodeURIComponent(value)}`);
    setIsSearchOpen(false);
  };

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'var(--paper)', padding: '12vh 7vw' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span className="eyebrow">Search the FD Trend journal</span>
        <button className="header-link" type="button" onClick={() => setIsSearchOpen(false)}>CLOSE</button>
      </div>
      <form onSubmit={submitSearch}>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="search-input"
          placeholder="Search stories, designers, trends..."
          aria-label="Search FD Trend"
        />
      </form>
      <p className="story-excerpt" style={{ marginTop: 15 }}>Enter a keyword and press Enter to see matching stories, trends, designers and collections.</p>
    </div>
  );
}
