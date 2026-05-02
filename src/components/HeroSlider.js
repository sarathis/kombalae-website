import properties from "../data/properties";
import "./HeroSlider.css"; // IMPORTANT

function HeroSlider() {

  const featured = properties.filter(p => p.featured).slice(0, 3);

  return (
    <div id="heroCarousel" className="carousel slide hero-slider" data-bs-ride="carousel">

      <div className="carousel-inner">

        {featured.map((property, index) => (
          <div
            key={property.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
          >
            <div
              className="hero-slide"
              style={{
                backgroundImage: `url(${property.media.thumbnail})`
              }}
            >
              {/* Overlay */}
              <div className="hero-overlay"></div>

              {/* Content */}
              <div className="hero-content container">
                <h2>{property.title}</h2>
                <p className="hero-desc">{property.description}</p>

                <div className="hero-meta">
                  <span className="price">{property.priceLabel}</span>
                  <span className="location">{property.location.area}</span>
                </div>

                <button className="btn btn-light hero-btn">
                  View Details →
                </button>
              </div>
            </div>
          </div>
        ))}

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#heroCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>

    </div>
  );
}

export default HeroSlider;