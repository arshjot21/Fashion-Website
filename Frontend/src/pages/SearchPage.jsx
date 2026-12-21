import React, { useEffect, useState } from 'react';
import { useSearchParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { pickImage } from '../data';

export default function SearchPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get('q') || '';
  const [input, setInput] = useState(query);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setInput(query);
    if (!query.trim()) {
      setData(null);
      setError('');
      return;
    }
    let active = true;
    setLoading(true);
    setError('');
    api.search(query.trim())
      .then((result) => { if (active) setData(result); })
      .catch((err) => { if (active) setError(err.message || 'Unable to search right now.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [query]);

  const submit = (event) => {
    event.preventDefault();
    const value = input.trim();
    if (value) navigate(`/search?q=${encodeURIComponent(value)}`);
  };

  const articles = data?.articles || [];
  const trends = data?.trends || [];
  const designers = data?.designers || [];
  const collections = data?.collections || [];
  const total = articles.length + trends.length + designers.length + collections.length;

  return (
    <div className="container search-page">
      <div className="eyebrow">Journal search</div>
      <h1 className="display">Search.</h1>
      <form onSubmit={submit}>
        <input
          className="search-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Try tailoring, denim, designers..."
          aria-label="Search FD Trend"
        />
      </form>
      {!query && <p className="story-excerpt">Enter a keyword to search articles, trends, designers and collections.</p>}
      {loading && <p className="story-excerpt" role="status">Searching…</p>}
      {error && <p className="story-excerpt" role="alert">{error} Check that the FD Trend backend is running and try again.</p>}
      {data && !loading && !error && (
        <div className="search-results">
          <p className="story-excerpt">{total ? `${total} result${total === 1 ? '' : 's'} for “${query}”` : `No results found for “${query}”. Try another keyword.`}</p>

          {articles.length > 0 && <>
            <h2 className="eyebrow">Articles</h2>
            {articles.map((item, index) => (
              <Link className="archive-card" to={`/articles/${item.slug || item.id}`} key={`article-${item.id}`}>
                <img src={pickImage(item.cover_image, index)} alt={item.title} loading="lazy" />
                <div><div className="story-tag">{item.category_name}</div><h3>{item.title}</h3><p>{item.excerpt}</p></div>
              </Link>
            ))}
          </>}

          {trends.length > 0 && <>
            <h2 className="eyebrow">Trends</h2>
            {trends.map((item) => (
              <Link className="archive-card" to={`/trends/${item.slug}`} key={`trend-${item.id}`}>
                <img src={pickImage(item.image)} alt={item.name} loading="lazy" />
                <div><div className="story-tag">Trend</div><h3>{item.name}</h3><p>{item.description}</p></div>
              </Link>
            ))}
          </>}

          {designers.length > 0 && <>
            <h2 className="eyebrow">Designers</h2>
            {designers.map((item) => (
              <Link className="archive-card" to={`/designers/${item.id}`} key={`designer-${item.id}`}>
                <img src={pickImage(item.profile_image)} alt={item.name} loading="lazy" />
                <div><div className="story-tag">Designer</div><h3>{item.name}</h3><p>{item.design_style}</p></div>
              </Link>
            ))}
          </>}

          {collections.length > 0 && <>
            <h2 className="eyebrow">Collections</h2>
            {collections.map((item) => (
              <div className="archive-card" key={`collection-${item.id}`}>
                <img src={pickImage(item.cover_image)} alt={item.name} loading="lazy" />
                <div><div className="story-tag">{item.season} {item.year}</div><h3>{item.name}</h3><p>{item.designer_name}</p></div>
              </div>
            ))}
          </>}
        </div>
      )}
    </div>
  );
}
