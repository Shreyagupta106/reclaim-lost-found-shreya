import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

import "./App.css";

// PROTECTED ROUTE
function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();

    return isAuthenticated ? children : <Navigate to="/login" />;
}

// HOME PAGE
function Home() {
    const { isAuthenticated } = useAuth();

    return (
        <div className="app">

            <nav className="navbar">
                <Link to="/" className="logo">
                    <span className="logo-mark">R.</span>
                    reclaim<span className="logo-dot">.</span>
                </Link>

                <div className="nav-links">
                    <a href="#home">Home</a>
                    <a href="#explore">Explore Items</a>
                    <a href="#how">How it works</a>
                    <a href="#about">About</a>
                </div>

                <div className="nav-actions">
                    {isAuthenticated ? (
                        <Link to="/dashboard" className="nav-login">
                            Dashboard
                        </Link>
                    ) : (
                        <>
                            <Link to="/login" className="nav-login">
                                Log in
                            </Link>

                            <Link to="/register" className="nav-cta">
                                Get started ↗
                            </Link>
                        </>
                    )}
                </div>
            </nav>

            <section className="hero" id="home">
                <div className="hero-left">

                    <div className="eyebrow">
                        <span className="live-dot"></span>
                        A SMARTER WAY TO FIND WHAT'S LOST
                    </div>

                    <h1>
                        Lost things.<br />
                        <span>Found people.</span>
                    </h1>

                    <p className="hero-description">
                        Good things shouldn't stay lost. Reclaim brings people
                        together to reconnect with the belongings that matter.
                    </p>

                    <div className="hero-actions">
                        <Link to={isAuthenticated ? "/dashboard" : "/register"} className="hero-primary">
                            Report an item ↗
                        </Link>

                        <a href="#explore" className="hero-secondary">
                            Explore items →
                        </a>
                    </div>

                    <div className="hero-proof">
                        <div className="proof-avatars">
                            <span>S</span>
                            <span>A</span>
                            <span>R</span>
                            <span>+</span>
                        </div>

                        <div>
                            <strong>Community powered</strong>
                            <small>Helping belongings find their way home.</small>
                        </div>
                    </div>
                </div>

                <div className="hero-right">
                    <div className="visual-orbit orbit-one"></div>
                    <div className="visual-orbit orbit-two"></div>

                    <div className="visual-label">
                        <span className="live-dot"></span>
                        RECENT ACTIVITY
                    </div>

                    <div className="floating-item item-one">
                        <div className="item-image purple-bg">🎧</div>
                        <div className="floating-info">
                            <strong>Headphones</strong>
                            <small>Central Library</small>
                            <span className="found-label">FOUND ITEM</span>
                        </div>
                    </div>

                    <div className="floating-item item-two">
                        <div className="item-image orange-bg">👛</div>
                        <div className="floating-info">
                            <strong>Leather Wallet</strong>
                            <small>Student Cafeteria</small>
                            <span className="lost-label">LOST ITEM</span>
                        </div>
                    </div>

                    <div className="match-card">
                        <div className="match-icon">✦</div>
                        <div>
                            <strong>Possible match!</strong>
                            <small>Something might be yours.</small>
                        </div>
                        <span className="match-arrow">↗</span>
                    </div>

                    <div className="hero-center">
                        <div className="center-symbol">R</div>
                        <span>RECONNECT</span>
                    </div>

                    <div className="visual-caption">
                        <span>01 / 03</span>
                        <div></div>
                        <span>EVERY ITEM HAS A STORY</span>
                    </div>
                </div>
            </section>

            <section className="stats-strip">
                <div>
                    <strong>01</strong>
                    <span>Report what you've lost</span>
                </div>
                <div>
                    <strong>02</strong>
                    <span>Discover possible matches</span>
                </div>
                <div>
                    <strong>03</strong>
                    <span>Bring it back home</span>
                </div>
                <div className="stats-highlight">
                    <span className="live-dot"></span>
                    ONE COMMUNITY. MANY CONNECTIONS.
                </div>
            </section>

            <section className="explore-section" id="explore">
                <div className="section-top">
                    <div>
                        <span className="section-eyebrow">THE COMMUNITY BOARD</span>
                        <h2>
                            Lost something?<br />
                            <span>Start looking here.</span>
                        </h2>
                    </div>

                    <Link to="/items" className="view-all">
                        View all items ↗
                    </Link>
                </div>

                <div className="item-grid">
                    {[
                        { icon: "🎧", name: "Wireless Headphones", place: "Central Library", tag: "FOUND", color: "purple" },
                        { icon: "👛", name: "Brown Leather Wallet", place: "Main Cafeteria", tag: "LOST", color: "orange" },
                        { icon: "🔑", name: "Set of Keys", place: "Parking Area", tag: "FOUND", color: "blue" }
                    ].map((item, index) => (
                        <div className="item-card" key={index}>
                            <div className={`item-card-image ${item.color}-bg`}>
                                <span className="item-emoji">{item.icon}</span>
                                <span className={`item-badge ${item.tag.toLowerCase()}`}>
                                    {item.tag}
                                </span>
                                <span className="item-number">0{index + 1}</span>
                            </div>

                            <div className="item-card-info">
                                <h3>{item.name}</h3>
                                <p>⌖ {item.place}</p>
                                <Link to="/items">View details ↗</Link>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="explore-bottom">
                    <p>Looking for something specific?</p>
                    <Link to="/items">Browse all items →</Link>
                </div>
            </section>

            <section className="how-section" id="how">
                <div className="how-heading">
                    <span className="section-eyebrow">SIMPLE BY DESIGN</span>
                    <h2>
                        Three steps.<br />
                        <span>One happy reunion.</span>
                    </h2>
                    <p>Getting your belongings back shouldn't be complicated.</p>
                </div>

                <div className="how-grid">
                    <div className="how-card">
                        <span className="step-number">01 / REPORT</span>
                        <div className="how-icon">↗</div>
                        <h3>Tell us what's missing</h3>
                        <p>Create a report with the item's details, location and date.</p>
                    </div>

                    <div className="how-card active-how-card">
                        <span className="step-number">02 / DISCOVER</span>
                        <div className="how-icon">⌕</div>
                        <h3>Find your connection</h3>
                        <p>Explore reported items and discover possible matches.</p>
                    </div>

                    <div className="how-card">
                        <span className="step-number">03 / RECLAIM</span>
                        <div className="how-icon">✦</div>
                        <h3>Make it yours again</h3>
                        <p>Submit a claim and reconnect with your belongings.</p>
                    </div>
                </div>
            </section>

            <section className="bottom-cta" id="about">
                <div>
                    <span>EVERY LOST ITEM DESERVES A SECOND CHANCE.</span>
                    <h2>Let's bring things<br />back together.</h2>
                </div>

                <Link to="/register" className="nav-cta">
                    Join Reclaim ↗
                </Link>

                <div className="cta-decoration">R.</div>
            </section>

            <footer className="footer">
                <Link to="/" className="logo footer-logo">
                    <span className="logo-mark">R.</span>
                    reclaim<span className="logo-dot">.</span>
                </Link>

                <p>Lost something? Find it. Found something? Reclaim it.</p>

                <span>© 2026 Reclaim. Built to reconnect people.</span>
            </footer>
        </div>
    );
}

// MAIN APP
function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;