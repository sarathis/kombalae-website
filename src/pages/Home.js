import HeroSlider from "../components/HeroSlider";

function Home() {
  return (
    <div>

      {/* 🔷 HERO SECTION */}
      <div
        style={{
          background: "linear-gradient(135deg, #0d6efd, #0a58ca)",
          color: "white",
          padding: "60px 0",
          textAlign: "center"
        }}
      >
        <div className="container">
          <h1 style={{ fontWeight: "bold" }}>Kombalae & Co.</h1>
          <p style={{ fontSize: "18px" }}>
            Real Estate | Construction | Finance Consultants
          </p>
        </div>
      </div>

      {/* 🔥 SLIDER */}
      <div className="container mt-4">
        <HeroSlider />
      </div>

      {/* 🔍 SEARCH SECTION */}
      <div className="container mt-5">

        <div
          className="p-4 shadow rounded"
          style={{
            background: "#f8fbff",
            border: "1px solid #dbeafe"
          }}
        >
          <h3 className="mb-4 text-primary">🔍 Search Property</h3>

          <div className="row g-3">

            {/* Budget */}
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark">
                Search by Budget
              </label>
              <select
                className="form-select"
                style={{
                  borderColor: "#0d6efd"
                }}
              >
                <option>Select Budget</option>
                <option>10L - 50L</option>
                <option>50L - 1Cr</option>
                <option>1Cr+</option>
              </select>
            </div>

            {/* Type */}
            <div className="col-md-6">
              <label className="form-label fw-semibold text-dark">
                Search by Property Type
              </label>
              <select
                className="form-select"
                style={{
                  borderColor: "#0d6efd"
                }}
              >
                <option>Select Type</option>
                <option>Villa</option>
                <option>Land</option>
                <option>Tea Estate</option>
                <option>Farmhouse</option>
              </select>
            </div>

          </div>

          {/* Button */}
          <div className="text-center mt-4">
            <button
              className="btn btn-primary px-4"
              style={{
                background: "#0d6efd",
                border: "none",
                fontWeight: "bold"
              }}
            >
              Search Properties
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;