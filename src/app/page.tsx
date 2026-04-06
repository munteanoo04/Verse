export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="logo">VERSE</div>
        <div className="nav-links">
          <a href="#">New Arrivals</a>
          <a href="#">Women</a>
          <a href="#">Men</a>
          <a href="#">Vintage Vault</a>
        </div>
        <div className="nav-actions">
          <button className="icon-btn">Search</button>
          <button className="icon-btn">Cart (0)</button>
        </div>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Timeless Elegance, Redefined.</h1>
            <p>Discover our curated collection of luxury vintage clothing. Pieces with history, crafted for the modern era.</p>
            <div className="hero-actions">
              <a href="#shop" className="btn-primary">Shop The Collection</a>
              <a href="#about" className="btn-outline">Our Story</a>
            </div>
          </div>
        </section>

        <section className="featured" id="shop">
          <h2>Heritage Pieces</h2>
          <div className="product-grid">
            <div className="product-card">
              <div className="image-placeholder"></div>
              <h3>The Classic Trench</h3>
              <p>$1,250</p>
            </div>
            <div className="product-card">
              <div className="image-placeholder"></div>
              <h3>Leather Aviator Jacket</h3>
              <p>$890</p>
            </div>
            <div className="product-card">
              <div className="image-placeholder"></div>
              <h3>Silk Monogram Scarf</h3>
              <p>$195</p>
            </div>
            <div className="product-card">
              <div className="image-placeholder"></div>
              <h3>Vintage Saddle Bag</h3>
              <p>$540</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
