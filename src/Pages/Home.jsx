import "./Home.css"
import { useNavigate } from "react-router-dom"

export const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="home-wrapper">

      {/* HERO */}
      <div className="hero">
        <div className="hero-content">
          <div>
            <h1>Welcome to Product Hub 🛒</h1>
            <p>
              Explore products, discover categories, and enjoy a seamless
              shopping experience built with React.
            </p>

            <button onClick={() => navigate("/products")}>
              Start Shopping 🚀
            </button>
          </div>

          <img
            src="https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg"
            alt="shopping"
          />
        </div>
      </div>

      {/* FEATURES */}
      <h2 className="title">Why Choose Us?</h2>

      <div className="highlights">
        <div className="box">🛍️ Wide Product Range</div>
        <div className="box">⚡ Fast Shopping Experience</div>
        <div className="box">🔒 Secure User Access</div>
        <div className="box">🛒 Smart Cart Management</div>
      </div>

      {/* TRENDING */}
      <h2 className="title">Trending Collections</h2>

      <div className="grid">
        <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30" alt="watch" />
        <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff" alt="shoes" />
        <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e" alt="headphones" />
        <img src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9" alt="mobile" />
      </div>

      {/* CTA */}
      <div className="cta">
        <h2>Ready to Explore Products?</h2>
        <p>Start browsing and experience smart shopping today.</p>

        <button onClick={() => navigate("/products")}>
          Go to Products 🛍️
        </button>
      </div>

    </div>
  )
}