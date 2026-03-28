import { useState, useMemo } from 'react'
import './App.css'

const PRODUCTS = [
  { id: 1, name: 'Wireless Earbuds', category: 'Electronics', price: 1299, rating: 4.5, emoji: '🎧' },
  { id: 2, name: 'Running Shoes', category: 'Sports', price: 2499, rating: 4.2, emoji: '👟' },
  { id: 3, name: 'Cotton T-Shirt', category: 'Clothing', price: 399, rating: 4.0, emoji: '👕' },
  { id: 4, name: 'Smartphone Stand', category: 'Electronics', price: 599, rating: 3.8, emoji: '📱' },
  { id: 5, name: 'Yoga Mat', category: 'Sports', price: 899, rating: 4.6, emoji: '🧘' },
  { id: 6, name: 'Denim Jacket', category: 'Clothing', price: 1799, rating: 4.3, emoji: '🧥' },
  { id: 7, name: 'Bluetooth Speaker', category: 'Electronics', price: 2199, rating: 4.7, emoji: '🔊' },
  { id: 8, name: 'Water Bottle', category: 'Sports', price: 349, emoji: '🍶', rating: 4.1 },
  { id: 9, name: 'Casual Sneakers', category: 'Clothing', price: 1599, rating: 4.4, emoji: '👞' },
]

const CATEGORIES = ['All', 'Electronics', 'Sports', 'Clothing']

function Stars({ rating }) {
  return (
    <span className="stars">
      {'★'.repeat(Math.floor(rating))}{'☆'.repeat(5 - Math.floor(rating))}
      <span className="rating-num">{rating}</span>
    </span>
  )
}

export default function App() {
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    let result = PRODUCTS

    if (category !== 'All') result = result.filter(p => p.category === category)
    if (search.trim()) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))

    if (sortBy === 'price-asc') result = [...result].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') result = [...result].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)

    return result
  }, [category, sortBy, search])

  return (
    <div className="app">
      <header className="header">
        <h1>Product Listing</h1>
        <p className="subtitle">{filtered.length} products found</p>
      </header>

      <div className="toolbar">
        <input
          className="search-input"
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <div className="filters">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="default">Sort: Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="empty">No products match your search.</p>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-img">{product.emoji}</div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                <Stars rating={product.rating} />
                <div className="product-footer">
                  <span className="product-price">₹{product.price.toLocaleString()}</span>
                  <button className="add-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
