import "./About.css"

export const About = () => {
  return (
    <div className="about-container">

      <div className="about-card">

        {/* HERO */}
        <div className="about-hero">

          <img src="https://img.freepik.com/free-vector/ecommerce-shopping-concept-illustration_114360-8204.jpg" alt="ecommerce" />

          <h1>About Our E-Commerce Platform</h1>

        </div>

        {/* DESCRIPTION */}

        <p>
          This is an E-Commerce application built using React,
          Axios, Redux Toolkit, and modern frontend technologies.
          It provides a smooth online shopping experience with
          responsive design and cart management features.
        </p>

        <p>
          Users can browse products, search items, filter categories,
          add products to cart, increase quantity, and view total
          billing dynamically just like real-world shopping websites.
        </p>

        {/* FEATURES */}

        <h2>✨ Key Features</h2>

        <div className="features">

          <div className="box">
            🛍️ Product Listing (API)
          </div>

          <div className="box">
            🔍 Search & Filtering
          </div>

          <div className="box">
            🛒 Add / Remove Cart
          </div>

          <div className="box">
            💰 Auto Total Bill
          </div>

          <div className="box">
            💾 LocalStorage Storage
          </div>

          <div className="box">
            📄 Pagination
          </div>

          <div className="box">
            ➕➖ Quantity Control
          </div>

          <div className="box">
            📱 Responsive UI
          </div>

        </div>

        {/* GALLERY */}

        <h2>🖼️ Shopping Experience</h2>

        <div className="gallery">

          <img src="https://d2908q01vomqb2.cloudfront.net/c5b76da3e608d34edb07244cd9b875ee86906328/2021/05/10/eCommerce.jpeg" />

          <img src="https://uaewebsitedevelopment.com/wp-content/uploads/2022/08/UI-and-UX.jpg" />
          <img src="https://slidebazaar.com/wp-content/uploads/2022/10/ecommerce-powerpoint-template.jpg" />
          <img src="https://t4.ftcdn.net/jpg/06/22/39/91/360_F_622399137_jlEDsEN0pUMZA6jMKShRoq2po69QBQXj.jpg" />

        </div>

      </div>

    </div>
  )
}