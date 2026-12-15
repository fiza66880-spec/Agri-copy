
import{ useEffect, useState } from "react";
import apiRequest from"./services/api";

import {

  Leaf, Menu, Bell, Search, User, Mail, Lock,
  Eye, EyeOff, Tractor, Handshake, TrendingUp,
  Users, Home, MessageCircle, Store, Settings,
  ArrowRight
} from "lucide-react";

import "./App.css";

import Notifications from "./pages/Notifications";
import Messages from "./pages/Messages";
import Transport from "./pages/Transport";

const products = [
  { name: "Wheat", category: "Grains", price: "Rs. 3200 / 40 kg" },
  { name: "Rice", category: "Grains", price: "Rs. 4800 / 40 kg" },
  { name: "Corn", category: "Crops", price: "Rs. 2600 / 40 kg" },
  { name: "Potato", category: "Vegetables", price: "Rs. 1900 / 40 kg" },
  { name: "Tomato", category: "Vegetables", price: "Rs. 1500 / 40 kg" }
];

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    setMessage("Login demo: Backend abhi connect nahi hai.");
  }

  return (
    <section className="login-side">
      <div className="login-card">

        <div className="login-brand">
          <Leaf className="big-leaf" />
          <h1>Agri-Pool</h1>
          <h2>Seedha Kisan se Mandi</h2>
          <p>Grow · Sell · Share</p>
        </div>

        <div className="login-form-area">
          <h2>Welcome Back!</h2>
          <p>Login to your Agri-Pool account</p>

          <form onSubmit={handleLogin}>
            <label className="login-input">
              <User />
              <input
                type="text"
                placeholder="CNIC Number (e.g. 35201-1234567-8)"
                required
              />
            </label>

            <label className="login-input">
              <Mail />
              <input
                type="email"
                placeholder="Email Address"
                required
              />
            </label>

            <label className="login-input">
              <Lock />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                required
              />
              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Show password"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </label>

            <div className="login-options">
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                />
                Remember Me
              </label>

              <button
                type="button"
                onClick={() => setMessage("Password reset demo")}
              >
                Forgot Password?
              </button>
            </div>

            <button className="login-button" type="submit">
              <ArrowRight /> Login
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          <div className="or-line">
            <span></span>or continue with<span></span>
          </div>

          <div className="social-buttons">
            <button type="button">🌐 Google</button>
            <button type="button">f Facebook</button>
            <button type="button">in LinkedIn</button>
          </div>
        </div>

        <div className="login-footer">
          <Tractor />
          <h3>Smart Agriculture</h3>
          <p>for a Prosperous Pakistan</p>
        </div>

      </div>
    </section>
  );
}

function Dashboard() {
  const [search, setSearch] = useState("");
  const [secondSearch, setSecondSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");

const [marketProducts, setMarketProducts] = useState([]);
const [marketLoading, setMarketLoading] = useState(true);
const [marketError, setMarketError] = useState("");

useEffect(() => {
  const loadMarketProducts = async () => {
    try {
      const data = await apiRequest("/products");
      setMarketProducts(data.products || []);
      setMarketError("");
    } catch (error) {
      setMarketError(error.message);
    } finally {
      setMarketLoading(false);
    }
  };

  loadMarketProducts();
}, []);








  const query = (secondSearch || search).trim().toLowerCase();

  const results = products.filter(product =>
    `${product.name} ${product.category}`
      .toLowerCase()
      .includes(query)
  );

  function handleSearch(e) {
    e.preventDefault();
    setShowResults(true);
  }

  return (
    <section className="dashboard-side">
      <div className="dashboard-shell">

        <header className="top-header">
          <button className="menu-button" aria-label="Menu">
            <Menu />
          </button>

          <div className="brand">
            <Leaf />
            <div>
              <h1>Agri-Pool</h1>
              <p>Seedha Kisan se Mandi</p>
            </div>
          </div>

          <div className="header-actions">
            <button
              className="bell-button"
              aria-label="Notifications"
              onClick={() => setActiveTab("Notifications")}
            >
              <Bell />
              <span>3</span>
            </button>
            <div className="avatar">👩🏻</div>
          </div>
        </header>

        {activeTab === "Notifications" ? (
          <Notifications />
        ) : activeTab === "Messages" ? (
          <Messages />
        

        ) : activeTab === "Transport" ? (

          <Transport />  
        ) : activeTab === "Transport" ? (
  <Transport />
) : activeTab === "Market" ? (
  <section className="market-prices">
    <h2>Today's Market Prices</h2>
    <p>Latest agricultural product prices</p>

    <div className="market-cards">
      {products.map((product) => (
        <div className="market-card" key={product.name}>
          <h3>{product.name}</h3>
          <h2>{product.price}</h2>
          <p>{product.category}</p>
        </div>
      ))}
    </div>
  </section>
) : (

          <>
            <section className="hero">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200"
                alt="Agricultural field"
              />

              <form className="hero-search" onSubmit={handleSearch}>
                <Search />
                <input
                  placeholder="Search wheat, rice, crops..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                <button type="submit">Search</button>
              </form>

<video
  className="crop-video-player"
  src="/videos/crop-video.mp4"
  controls
  poster="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
/>



              <div className="video-controls">
                <span>▶</span>
                <span>0:00 / 0:15</span>
                <span>⛶</span>
              </div>
            </section>

            <form className="second-search" onSubmit={handleSearch}>
              <Search />
              <input
                placeholder="Search wheat, rice, crops..."
                value={secondSearch}
                onChange={e => setSecondSearch(e.target.value)}
              />
            </form>

            {showResults && (
              <section className="search-results">
                <div className="result-heading">
                  <h2>Search Results</h2>
                  <button
                    type="button"
                    onClick={() => setShowResults(false)}
                  >
                    Close
                  </button>
                </div>

                {!query ? (
                  <p>Product ka naam likhein.</p>
                ) : results.length ? (
                  results.map(product => (
                    <div className="product-result" key={product.name}>
                      <div>
                        <h3>{product.name}</h3>
                        <p>{product.category}</p>
                      </div>
                      <strong>{product.price}</strong>
                    </div>
                  ))
                ) : (
                  <p>No product found.</p>
                )}
              </section>
            )}

            <section className="benefits">
              <div className="benefit green">
                <Tractor />
                <h3>Smart<br />Farming</h3>
              </div>

              <div className="benefit orange">
                <Handshake />
                <h3>Fair<br />Trade</h3>
              </div>

              <div className="benefit mint">
                <TrendingUp />
                <h3>Better<br />Future</h3>
              </div>

              <div className="benefit blue">
                <Users />
                <h3>Stronger<br />Community</h3>
              </div>
            </section>


<section className="market-prices">
  <div className="market-heading">
    <div>
      <h2>Today's Market Prices</h2>
      <p>Latest agricultural product prices</p>
    </div>
    <span>View All →</span>
  </div>

  <div className="market-cards">
    <div className="market-card">
      <span className="market-icon">🌾</span>
      <h3>Wheat</h3>
      <h2>Rs. 3,200</h2>
      <p>Per 40 kg</p>
    </div>

    <div className="market-card">
      <span className="market-icon">🍚</span>
      <h3>Rice</h3>
      <h2>Rs. 4,800</h2>
      <p>Per 40 kg</p>
    </div>

    <div className="market-card">
      <span className="market-icon">🌽</span>
      <h3>Maize</h3>
      <h2>Rs. 2,600</h2>
      <p>Per 40 kg</p>
    </div>
  </div>
</section>




<section className="explore-map">
  <div className="map-heading">
    <h2>Explore Map</h2>
    <p>Explore agricultural markets across Pakistan</p>
  </div>

  <div className="map-container">
    <iframe
      title="Pakistan Agricultural Markets Map"
      src="https://www.openstreetmap.org/export/embed.html?bbox=60%2C23%2C78%2C37&layer=mapnik"
      loading="lazy"
    />
  </div>

  <a
    className="map-link"
    href="https://www.openstreetmap.org/search?query=agricultural%20markets%20Pakistan"
    target="_blank"
    rel="noreferrer"
  >
    Explore Markets →
  </a>
</section>



<section className="about-section">
  <div className="about-content">
    <span className="about-tag">ABOUT US</span>
    <h2>Welcome to Agri-Pool</h2>

    <p>
      Agri-Pool is a digital agriculture platform that connects
      farmers, sellers and buyers in one place.
    </p>

    <p>
      Our mission is to help farmers get fair prices, make
      agricultural trading easier and build a stronger farming
      community in Pakistan.
    </p>

    <div className="about-features">
      <div>
        <span>🌱</span>
        <h3>Grow Together</h3>
      </div>

      <div>
        <span>🤝</span>
        <h3>Fair Trade</h3>
      </div>

      <div>
        <span>🚜</span>
        <h3>Smart Farming</h3>
      </div>
    </div>
  </div>
</section>




            <div className="role-heading">
              <Leaf />
              <h2>Choose Your Role</h2>
              <Leaf />
            </div>

            <section className="roles">
              <button
                className="role-card"
                onClick={() => setActiveTab("Farmer")}
              >
                <span>👨🏽‍🌾</span>
                <h3>Farmer</h3>
                <p>Grow Better</p>
                <ArrowRight />
              </button>

              <button
                className="role-card"
                onClick={() => setActiveTab("Seller")}
              >
                <span>🏪</span>
                <h3>Seller</h3>
                <p>Sell Smart</p>
                <ArrowRight />
              </button>

              <button
                className="role-card"
                onClick={() => setActiveTab("Client")}
              >
                <span>👩🏻‍🌾</span>
                <h3>Client</h3>
                <p>Buy Easy</p>
                <ArrowRight />
              </button>
            </section>

            <div
              className="notification-card"
              onClick={() => setActiveTab("Notifications")}
              role="button"
              tabIndex={0}
            >
              <Bell />
              <div>
                <h3>New Notification</h3>
                <p>A seller has listed 500 kg Wheat</p>
              </div>
              <span>2m ago</span>
              <b>›</b>
            </div>
          </>
        )}

        <nav className="bottom-nav">
          {[
            ["Home", Home],
            ["Notifications", Bell],
            ["Messages", MessageCircle],
            ["Transport", Tractor],
            ["Market", Store],
            ["Settings", Settings]
          ].map(([name, Icon]) => (
            <button
              key={name}
              className={activeTab === name ? "active" : ""}
              onClick={() => setActiveTab(name)}
            >
              <Icon />
              <span>{name}</span>
              {name === "Notifications" && <i>3</i>}
            </button>
          ))}
        </nav>

      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="app-layout">
      <Login />
      <Dashboard />
    </main>
  );
}

































