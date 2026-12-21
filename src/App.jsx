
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


function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [message, setMessage] = useState("");
  const [cnic, setCnic] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const [forgotMode, setForgotMode] = useState(false);
  const [resetToken, setResetToken] = useState(
    window.location.pathname.startsWith("/reset-password/")
      ? window.location.pathname.split("/").pop()
      : ""
  );
  const [newPassword, setNewPassword] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ cnic, email, password })
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      onLogin(data.user);
      setMessage("Login successful! Welcome to Agri-Pool.");
    } catch (error) {
      setMessage(error.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    if (!email) {
      setMessage("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email })
      });
      setMessage(data.message);
    } catch (error) {
      setMessage(error.message || "Could not send reset link.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResetPassword() {
    if (newPassword.length < 8) {
      setMessage("Password must be at least 8 characters.");
      return;
    }

    try {
      setLoading(true);
      const data = await apiRequest(`/auth/reset-password/${resetToken}`, {
        method: "POST",
        body: JSON.stringify({ password: newPassword })
      });

      setMessage(data.message);
      setNewPassword("");
      setResetToken("");
      window.history.replaceState({}, "", "/");
    } catch (error) {
      setMessage(error.message || "Password reset failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {resetToken ? (
        <div className="login-form-area">
          <h2>Reset Password</h2>
          <p>Enter your new password</p>

          <input
            type="password"
            placeholder="New Password (minimum 8 characters)"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button type="button" onClick={handleResetPassword} disabled={loading}>
            {loading ? "Updating..." : "Update Password"}
          </button>

          {message && <p className="message">{message}</p>}
        </div>
      ) : forgotMode ? (
        <div className="login-form-area">
          <h2>Forgot Password?</h2>
          <p>Enter your registered email address</p>

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="button" onClick={handleForgotPassword} disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>

          <button
            type="button"
            onClick={() => {
              setForgotMode(false);
              setMessage("");
            }}
          >
            Back to Login
          </button>

          {message && <p className="message">{message}</p>}
        </div>
      ) : (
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
                    placeholder="CNIC Number"
                    value={cnic}
                    onChange={e => setCnic(e.target.value)}
                    required
                  />
                </label>

                <label className="login-input">
                  <Mail />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                  />
                </label>

                <label className="login-input">
                  <Lock />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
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
                    onClick={() => {
                      setForgotMode(true);
                      setMessage("");
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button
                  className="login-button"
                  type="submit"
                  disabled={loading}
                >
                  <ArrowRight />
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>

              {message && <p className="message">{message}</p>}

              <div className="or-line">
                <span></span>or continue with<span></span>
              </div>

<div className="social-buttons">

  <a href="https://www.google.com"
     target="_blank"
     rel="noopener noreferrer">
    <img src="https://cdn.simpleicons.org/google/4285F4" alt="Google" />
    Google
  </a>

  <a href="https://www.facebook.com"
     target="_blank"
     rel="noopener noreferrer">
    <img src="https://cdn.simpleicons.org/facebook/0866FF" alt="Facebook" />
    Facebook
  </a>

  <a href="https://www.linkedin.com"
     target="_blank"
     rel="noopener noreferrer">
    <img
  src="https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg"
  alt="LinkedIn"
/>
    LinkedIn
  </a>

</div>

            
            </div>

            <div className="login-footer">
              <Tractor />
              <h3>Smart Agriculture</h3>
              <p>for a Prosperous Pakistan</p>
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Dashboard({ onLogout }) {

  const [search, setSearch] = useState("");
  const [secondSearch, setSecondSearch] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);
const [sellerOrders, setSellerOrders] = useState([]);
const [ordersLoading, setOrdersLoading] = useState(false);

async function loadSellerOrders() {
  try {
    setOrdersLoading(true);

    const data = await apiRequest("/orders/my-orders");
    setSellerOrders(data.orders || []);

  } catch (error) {
    alert(error.message);
  } finally {
    setOrdersLoading(false);
  }
}

async function handleUpdateOrderStatus(orderId, status) {
  try {
    const data = await apiRequest(`/orders/${orderId}/status`, {
      method: "PUT",
      body: JSON.stringify({ status })
    });

    alert(data.message);

    setSellerOrders((prevOrders) =>
      prevOrders.map((order) =>
        order._id === orderId
          ? { ...order, status }
          : order
      )
    );

  } catch (error) {
    alert(error.message);
  }
}

const [productName, setProductName] = useState("");
const [productCategory, setProductCategory] = useState("");
const [productQuantity, setProductQuantity] = useState("");
const [productUnit, setProductUnit] = useState("kg");
const [productPrice, setProductPrice] = useState("");
const [productDescription, setProductDescription] = useState("");
const [productLoading, setProductLoading] = useState(false);
const [productImage, setProductImage] = useState(null);
const [myProducts, setMyProducts] = useState([]);
const [editingProduct, setEditingProduct] = useState(null);
const [editLoading, setEditLoading] = useState(false);
const [myProductsLoading, setMyProductsLoading] = useState(false);
const handleRoleSelect = async (role) => {
  try {
    const data = await apiRequest("/users/role", {
      method: "PUT",
      body: JSON.stringify({ role })
    });

    localStorage.setItem("user", JSON.stringify(data.user));
setActiveTab(role);
    alert(`${role} role selected successfully!`);
  } catch (error) {
    alert(error.message || "Role selection failed");
  }
};
const handleLoadMyProducts = async () => {
  try {
    setMyProductsLoading(true);

    const data = await apiRequest("/products/my");

    setMyProducts(data.products || []);
    setActiveTab("MyProducts");
  } catch (error) {
    alert(error.message || "My Products could not be loaded");
  } finally {
    setMyProductsLoading(false);
  }
};


const handleEditProduct = async (e) => {
  e.preventDefault();

  if (!editingProduct) return;

  try {
    setEditLoading(true);

    await apiRequest(`/products/${editingProduct._id}`, {
      method: "PUT",
      body: JSON.stringify({
        name: editingProduct.name,
        category: editingProduct.category,
        quantity: Number(editingProduct.quantity),
        unit: editingProduct.unit,
        price: Number(editingProduct.price),
        description: editingProduct.description,
        image: editingProduct.image
      })
    });

    setMyProducts((prev) =>
      prev.map((product) =>
        product._id === editingProduct._id
          ? { ...product, ...editingProduct }
          : product
      )
    );
const updated = await apiRequest("/products");
setMarketProducts(updated.products || []);
    setEditingProduct(null);
    alert("Crop updated successfully!");
  } catch (error) {
    alert(error.message || "Crop could not be updated");
  } finally {
    setEditLoading(false);
  }
};


const handleDeleteProduct = async (productId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this crop?"
  );

  if (!confirmDelete) return;

  try {
    await apiRequest(`/products/${productId}`, {
      method: "DELETE"
    });

    setMyProducts((prev) =>
      prev.filter((product) => product._id !== productId)
    );
const updated = await apiRequest("/products");
setMarketProducts(updated.products || []);

    alert("Crop deleted successfully!");
  } catch (error) {
    alert(error.message || "Crop could not be deleted");
  }
};

const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image!");
    e.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be less than 5 MB!");
    e.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onloadend = () => {
    setProductImage(reader.result);
  };

  reader.readAsDataURL(file);
};


const handleEditImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select a valid image!");
    e.target.value = "";
    return;
  }

  if (file.size > 5 * 1024 * 1024) {
    alert("Image size must be less than 5 MB!");
    e.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onloadend = () => {
    setEditingProduct((prev) => ({
      ...prev,
      image: reader.result
    }));
  };

  reader.readAsDataURL(file);
};

const handleAddCrop = async (e) => {
  e.preventDefault();

  if (!productImage) {
    alert("Please upload a product image!");
    return;
  }

  try {
    setProductLoading(true);

    const data = await apiRequest("/products", {
      method: "POST",
      body: JSON.stringify({
        name: productName,
        category: productCategory,
        quantity: Number(productQuantity),
        unit: productUnit,
        price: Number(productPrice),
        description: productDescription,
        image: productImage
      })
    });

    alert("Product added successfully!");

    setProductName("");
    setProductCategory("");
    setProductQuantity("");
    setProductUnit("kg");
    setProductPrice("");
    setProductDescription("");
    setProductImage(null);

    const updated = await apiRequest("/products");
    setMarketProducts(updated.products || []);

  } catch (error) {
    alert(error.message || "Product could not be added");
  } finally {
    setProductLoading(false);
  }
};

const [orderQuantity, setOrderQuantity] = useState(1);
const [orderLoading, setOrderLoading] = useState(false);

async function handlePlaceOrder() {
  if (!selectedProduct?._id) {
    alert("Product not found");
    return;
  }

  if (Number(orderQuantity) <= 0) {
    alert("Please enter a valid quantity");
    return;
  }

  try {
    setOrderLoading(true);

    const data = await apiRequest("/orders", {
      method: "POST",
      body: JSON.stringify({
        productId: selectedProduct._id,
        quantity: Number(orderQuantity)
      })
    });

    alert(data.message || "Order placed successfully!");
    setSelectedProduct(null);
    setOrderQuantity(1);

  } catch (error) {
    alert(error.message);
  } finally {
    setOrderLoading(false);
  }
}


const handleContactSeller = () => {
  const seller = selectedProduct?.seller;

  if (!seller) {
    alert("Seller details not available!");
    return;
  }

  alert(
    `Seller Name: ${seller.name || "N/A"}\nSeller Email: ${seller.email || "N/A"}`
  );
};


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

 const results = marketProducts.filter((product) =>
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
          <button
            className="menu-button"
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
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
            <div className="avatar">
  <img src="/avatars/farmer.png" alt="Profile" />
</div>
          </div>
        </header>

        {menuOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setMenuOpen(false)}
          >
            <div
              className="sidebar"
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Agri-Pool Menu</h2>

              {[
                ["Home", Home],
                ["Market", Store],
                ["Messages", MessageCircle],
                ["Notifications", Bell],
                ["Transport", Tractor],
              ].map(([name, Icon]) => (
                <button
                  key={name}
                  onClick={() => {
                    setActiveTab(name);
                    setMenuOpen(false);
                  }}
                >
                  <Icon />
                  <span>{name}</span>
                </button>
              ))}

              <button onClick={() => setMenuOpen(false)}>
                Close Menu
              </button>

              <button
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
              >
                Logout
              </button>
            </div>
          </div>
        )}
{activeTab === "Farmer" ? (
  <section className="farmer-dashboard">
    <h2>Welcome to Farmer Dashboard 🌾</h2>
    <p>Manage your crops and agricultural products.</p>
<img
  src="/farmer-field.gif"
  alt="Animated wheat field"
  className="farmer-field-banner"
/>

<form className="farmer-crop-form" onSubmit={handleAddCrop}>

  <h3>Add Your Crop 🌱</h3>

  <input
    type="text"
    placeholder="Crop Name"
    value={productName}
    onChange={(e) => setProductName(e.target.value)}
    required
  />

  <input
    type="text"
    placeholder="Category (Grains, Vegetables...)"
    value={productCategory}
    onChange={(e) => setProductCategory(e.target.value)}
    required
  />

  <input
    type="number"
    placeholder="Quantity"
    value={productQuantity}
    onChange={(e) => setProductQuantity(e.target.value)}
    min="0.01"
    step="any"
    required
  />

  <select
    value={productUnit}
    onChange={(e) => setProductUnit(e.target.value)}
  >
    <option value="kg">Kg</option>
    <option value="ton">Ton</option>
  </select>

  <input
    type="number"
    placeholder="Price (Rs.)"
    value={productPrice}
    onChange={(e) => setProductPrice(e.target.value)}
    min="0.01"
    step="any"
    required
  />

  <textarea
    placeholder="Crop Description"
    value={productDescription}
    onChange={(e) => setProductDescription(e.target.value)}
  />

<input
  type="file"
  accept="image/*"
  onChange={handleImageChange}
  required
/>

  <button type="submit" disabled={productLoading}>
    {productLoading ? "Adding Crop..." : "Add Crop"}
  </button>

</form>
    <div className="farmer-options">
      <button onClick={() => setActiveTab("Market")}>
        View Market Prices
      </button>

<button onClick={handleLoadMyProducts}>
  My Products 📦
</button>
<button
  className="my-products-home-btn"
  onClick={() => setActiveTab("Home")}
>
  ← Back to Home
</button>
     
    </div>
    </section>
) : activeTab === "Seller" ? (

  <section className="farmer-dashboard seller-dashboard">

    <h2>Welcome to Seller Dashboard 🏪</h2>
    <p>Manage and sell your agricultural products.</p>

    <img
      src="/farmer-field.gif"
      alt="Agricultural products"
      className="farmer-field-banner"
    />

    <form className="farmer-crop-form" onSubmit={handleAddCrop}>

      <h3>Add Your Product 📦</h3>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) => setProductName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Category"
        value={productCategory}
        onChange={(e) => setProductCategory(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Quantity"
        value={productQuantity}
        onChange={(e) => setProductQuantity(e.target.value)}
        min="0.01"
        step="any"
        required
      />

      <select
        value={productUnit}
        onChange={(e) => setProductUnit(e.target.value)}
      >
        <option value="kg">Kg</option>
        <option value="ton">Ton</option>
      </select>

      <input
        type="number"
        placeholder="Price (Rs.)"
        value={productPrice}
        onChange={(e) => setProductPrice(e.target.value)}
        min="0.01"
        step="any"
        required
      />

      <textarea
        placeholder="Product Description"
        value={productDescription}
        onChange={(e) => setProductDescription(e.target.value)}
      />

<input
  type="file"
  accept="image/*"
  onChange={handleImageChange}
  required
/>

      <button type="submit" disabled={productLoading}>
        {productLoading ? "Adding Product..." : "Add Product"}
      </button>

    </form>
<div className="farmer-options">

  <button onClick={() => setActiveTab("Market")}>
    View Market
  </button>

  <button
    className="seller-my-products-btn"
    onClick={handleLoadMyProducts}
  >
    📦 My Products
  </button>

<button
  className="seller-orders-btn"
  onClick={() => {
    loadSellerOrders();
    setActiveTab("MyOrders");
  }}
>
  📋 My Orders
</button>

  <button
    className="my-products-home-btn"
    onClick={() => setActiveTab("Home")}
  >
    🏠 Back to Home
  </button>

</div>


  </section>

) : activeTab === "MyOrders" ? (

  <section className="market-prices seller-orders-dashboard">

    <h2>📋 My Orders</h2>
    <p>Manage orders received from clients.</p>

    <button onClick={() => setActiveTab("Seller")}>
      Back to Seller Dashboard
    </button>

    {ordersLoading ? (
      <p>Loading orders...</p>
    ) : sellerOrders.length > 0 ? (

      <div className="market-cards">

        {sellerOrders.map((order) => (

          <div className="market-card" key={order._id}>



            <h3>{order.product?.name || "Product unavailable"}</h3>

            <p>
              Buyer: {order.buyer?.name || "Unknown"}
            </p>

            <p>
              Quantity: {order.quantity}
            </p>

            <p>
              Status: {order.status}
            </p>

            {order.status === "Pending" && (
              <div className="order-action-buttons">

                <button
                  onClick={() =>
                    handleUpdateOrderStatus(order._id, "Accepted")
                  }
                >
                  Accept
                </button>

                <button
                  onClick={() =>
                    handleUpdateOrderStatus(order._id, "Rejected")
                  }
                >
                  Reject
                </button>

              </div>
            )}

          </div>

        ))}

      </div>

    ) : (
      <p>No orders received yet.</p>
    )}

  </section>


) : activeTab === "Client" ? (

  <section className="market-prices client-dashboard">

    <h2>Welcome to Client Dashboard 🛒</h2>
    <p>Explore agricultural products and buy directly from sellers.</p>

    <img
      src="/farmer-field.gif"
      alt="Agriculture"
      className="farmer-field-banner"
    />

    <h3>Available Products 🌾</h3>

    {marketLoading ? (
      <p>Loading products...</p>
    ) : marketError ? (
      <p>{marketError}</p>
    ) : marketProducts.length > 0 ? (

      <div className="market-cards">

        {marketProducts.map((product) =>(
  
          <div className="market-card" key={product._id}>

{product.image && (
  <img
    src={product.image}
    alt={product.name}
    className="market-product-image"
  />
)}
            <h3>{product.name}</h3>
            <h2>Rs. {product.price}</h2>
            <p>Category: {product.category}</p>
            <p>Quantity: {product.quantity} {product.unit}</p>

<button
  type="button"
  onClick={() => {
    setSelectedProduct(product);
  }}
>
  View Details
</button>

          </div>

        ))}

      </div>

    ) : (
      <p>No products available yet.</p>
    )}

    {selectedProduct && (
      <div className="product-details">
{selectedProduct.image && (
  <img
    src={selectedProduct.image}
    alt={selectedProduct.name}
    className="market-product-image"
  />
)}


        <h2>{selectedProduct.name}</h2>
        <p>Category: {selectedProduct.category}</p>
        <p>Price: Rs. {selectedProduct.price}</p>
        <p>Quantity: {selectedProduct.quantity} {selectedProduct.unit}</p>
        <p>{selectedProduct.description}</p>

        <button onClick={handleContactSeller}>
          Contact Seller
        </button>

<input
  type="number"
  min="1"
  max={selectedProduct.quantity}
  value={orderQuantity}
  onChange={(e) => setOrderQuantity(e.target.value)}
  placeholder="Enter quantity"
/>

<button
  onClick={handlePlaceOrder}
  disabled={orderLoading}
>
  {orderLoading ? "Placing Order..." : "🛒 Order Product"}
</button>

        <button onClick={() => setSelectedProduct(null)}>
          Close Details
        </button>

      </div>
    )}

    <button onClick={() => setActiveTab("Home")}>
      Back to Home
    </button>

  </section>

) : activeTab === "MyProducts" ? (
  <section className="market-prices">
    <h2>My Products 📦</h2>


{editingProduct && (
  <form className="edit-product-form" onSubmit={handleEditProduct}>
    <h3>✏️ Edit Crop</h3>

    <input
      type="text"
      placeholder="Crop Name"
      value={editingProduct.name}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, name: e.target.value })
      }
      required
    />

    <input
      type="text"
      placeholder="Category"
      value={editingProduct.category}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, category: e.target.value })
      }
      required
    />

    <input
      type="number"
      placeholder="Quantity"
      value={editingProduct.quantity}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, quantity: e.target.value })
      }
      required
    />

    <select
      value={editingProduct.unit}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, unit: e.target.value })
      }
    >
      <option value="kg">kg</option>
      <option value="ton">ton</option>
      <option value="bag">bag</option>
    </select>

    <input
      type="number"
      placeholder="Price"
      value={editingProduct.price}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, price: e.target.value })
      }
      required
    />

    <textarea
      placeholder="Description"
      value={editingProduct.description || ""}
      onChange={(e) =>
        setEditingProduct({ ...editingProduct, description: e.target.value })
      }
    />

    {editingProduct.image && (
      <img
        src={editingProduct.image}
        alt={editingProduct.name}
        className="market-product-image"
      />
    )}

    <input
      type="file"
      accept="image/*"
      onChange={handleEditImageChange}
    />



    <button type="submit" disabled={editLoading}>
      {editLoading ? "Updating..." : "Save Changes"}
    </button>

    <button type="button" onClick={() => setEditingProduct(null)}>
      Cancel
    </button>
  </form>
)}

    {myProductsLoading ? (
      <p>Loading your products...</p>
    ) : myProducts.length > 0 ? (
      <div className="products-grid">
        {myProducts.map((product) => (
          <div className="product-card" key={product._id}>

{product.image && (
  <img
    src={product.image}
    alt={product.name}
    className="market-product-image"
  />
)}

            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Quantity: {product.quantity} {product.unit}</p>
            <p>Price: Rs. {product.price}</p>
            <p>{product.description}</p>
<button
  className="edit-product-btn"
  onClick={() => setEditingProduct({ ...product })}
>
  ✏️ Edit
</button>

<button
  className="delete-product-btn"
  onClick={() => handleDeleteProduct(product._id)}
>
  🗑️ Delete
</button>

          </div>
        ))}
      </div>
    ) : (
      <p>You haven't added any products yet.</p>
    )}

    <button
  className="my-products-home-btn"
  onClick={() => setActiveTab("Home")}
>
  🏠 Back to Home
</button>
  </section>
  ) : activeTab === "Notifications" ? (
<Notifications />
        ) : activeTab === "Messages" ? (
          <Messages />

        ) : activeTab === "Transport" ? (
          <Transport />

        ) : activeTab === "Market" ? (
          <section className="market-prices">
            <h2>Today's Market Prices</h2>
            <p>Latest agricultural product prices</p>

            {marketLoading ? (
              <p>Loading market prices...</p>
            ) : marketError ? (
              <p>{marketError}</p>
            ) : marketProducts.length > 0 ? (
              <div className="market-cards">
                {marketProducts.map((product) => (
                  <div
                    className="market-card"
                    key={product._id}
                    onClick={() => setSelectedProduct(product)}
                    role="button"
                    tabIndex={0}
                  >
                    <h3>{product.name}</h3>
                    <h2>Rs. {product.price}</h2>
                    <p>{product.category}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No products available.</p>
            )}

            {selectedProduct && (
              <div className="product-details">
                <h2>{selectedProduct.name} Details</h2>
                <p>Category: {selectedProduct.category}</p>
                <h3>Price: {selectedProduct.price}</h3>

                <button onClick={() => setSelectedProduct(null)}>
                  Close Details
                </button>

                <button onClick={handleContactSeller}>
                  Contact Seller
                </button>
              </div>
            )}
          </section>

        ) : (
          <>
            <section className="hero">
              <video
                className="crop-video-player"
              src="/crop-video.mp4/video.mp4"
                autoPlay
                muted
                loop
                playsInline
              />
            </section>

            <form className="second-search" onSubmit={handleSearch}>
              <Search />
              <input
                placeholder="Search wheat, rice, crops..."
                value={secondSearch}
                onChange={(e) => setSecondSearch(e.target.value)}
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
                  results.map((product) => (
                    <div className="product-result" key={product.name}>
                      <div>
<img
  src={
    product.name.toLowerCase().includes("wheat")
      ? "/avatars/wheat.jpg"
      : product.name.toLowerCase().includes("rice")
      ? "/avatars/rice.jpg"
      : product.name.toLowerCase().includes("corn")
      ? "/avatars/corn.jpg"
      : product.name.toLowerCase().includes("potato")
      ? "/avatars/potato.jpg"
      : product.name.toLowerCase().includes("tomato")
      ? "/avatars/tomato.jpg"
      : product.name.toLowerCase().includes("sugarcane") ||
        product.name.toLowerCase().includes("sugar cane")
      ? "/avatars/sugarcane.jpg"
      : "/avatars/wheat.jpg"
  }
  alt={product.name}
  className="market-product-image"
/>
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
    <img src="/avatars/smart-farming.jpg" alt="Smart Farming" />
    <h3>Smart<br />Farming</h3>
  </div>

  <div className="benefit orange">
    <img src="/avatars/fair-trade.jpg" alt="Fair Trade" />
    <h3>Fair<br />Trade</h3>
  </div>

  <div className="benefit mint">
    <img src="/avatars/better-future.jpg" alt="Better Future" />
    <h3>Better<br />Future</h3>
  </div>

  <div className="benefit blue">
    <img src="/avatars/stronger-community.jpg" alt="Stronger Community" />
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

              {marketLoading ? (
                <p>Loading market prices...</p>
              ) : marketError ? (
                <p>{marketError}</p>
              ) : marketProducts.length > 0 ? (
                <div className="market-cards">
                  {marketProducts.map((product) => (
                    <div className="market-card" key={product._id}>
                      <h3>{product.name}</h3>
                      <h2>Rs. {product.price}</h2>
                      <p>{product.category}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No products available.</p>
              )}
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
                    <img src="/avatars/grow-together.jpg" alt="Growing plant" />
                    <h3>Grow Together</h3>
                  </div>

                  <div>
                    <img src="/avatars/fair-trade.jpg" alt="Fair trade handshake" />
                    <h3>Fair Trade</h3>
                  </div>

                  <div>
                    <img src="/avatars/smart-farming.jpg" alt="Tractor in a field" />
                    <h3>Smart Farming</h3>
                  </div>
                </div>
              </div>

              <div className="role-heading">
                <Leaf />
                <h2>Choose Your Role</h2>
                <Leaf />
              </div>

              <section className="roles">
                  <button
  className="role-card"
  onClick={() => handleRoleSelect("Farmer")}
>
  <img src="/avatars/farmer.png" alt="Farmer" />
  <h3>Farmer</h3>
  <p>Grow Better</p>
  <ArrowRight />
</button>

                <button
                  className="role-card"
                onClick={() => handleRoleSelect("Seller")}
                >
                  <img src="/avatars/seller.png" alt="Seller" />
                  <h3>Seller</h3>
                  <p>Sell Smart</p>
                  <ArrowRight />
                </button>

                <button
                  className="role-card"
                  onClick={() => handleRoleSelect("Client")}
                >
                  <img src="/avatars/client.png" alt="Client" />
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
            </section>
          </>
        )}

        <nav className="bottom-nav">
          {[
            ["Home", Home],
            ["Notifications", Bell],
            ["Messages", MessageCircle],
            ["Transport", Tractor],
            ["Market", Store],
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
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  return (
    <main className="app-layout">
      {isLoggedIn ? (
        <Dashboard
  onLogout={() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  }}
/>
      ) : (
        <Login onLogin={() => setIsLoggedIn(true)} />
      )}
    </main>
  );
}






 