import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ReportLostItem from "./pages/ReportLostItem";
import Items from "./pages/Items";
import ItemDetail from "./pages/ItemDetail";
import Claims from "./pages/Claims";
import "./App.css";

export function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function Home() {
  const { isAuthenticated } = useAuth();
  return <div className="app">
    <nav className="navbar"><Link to="/" className="logo">RECLAIM<span>.</span></Link><div className="nav-links"><a href="#how-it-works">How it works</a><a href="#features">Features</a>{isAuthenticated ? <Link className="nav-button" to="/dashboard">Dashboard</Link> : <><Link to="/login">Log in</Link><Link className="nav-button" to="/register">Get started</Link></>}</div></nav>
    <section className="hero"><div className="hero-content"><p className="hero-tag">A SMARTER LOST &amp; FOUND COMMUNITY</p><h1>Lost something?<br/><span>Let’s bring it back.</span></h1><p className="hero-description">Report missing belongings, browse found items and connect with the people who can help return what matters.</p><div className="hero-buttons">{isAuthenticated ? <Link className="primary-button" to="/items">Browse items <span>→</span></Link> : <><Link className="primary-button" to="/register">Get started <span>→</span></Link><Link className="secondary-button" to="/login">Log in</Link></>}</div><div className="hero-note"><span className="note-dot"/>Simple reports · Thoughtful matching · Secure claims</div></div><div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-a"/><div className="art-orbit orbit-b"/><div className="art-core">R</div><div className="art-card art-found"><span className="art-icon teal">⌕</span><div><strong>Found nearby</strong><small>Blue card holder · Library</small></div></div><div className="art-card art-lost"><span className="art-icon blue">↗</span><div><strong>Potential match</strong><small>Shared location &amp; details</small></div></div></div></section>
    <section className="feature-band" id="features"><div><strong>01</strong><h3>Report clearly</h3><p>Share the details that help others recognize an item.</p></div><div><strong>02</strong><h3>Search confidently</h3><p>Filter community reports and review potential matches.</p></div><div><strong>03</strong><h3>Reconnect safely</h3><p>Claims go to the person who reported the found item.</p></div></section>
    <section className="how-section" id="how-it-works"><p className="eyebrow">HOW RECLAIM WORKS</p><h2>A few details can make<br/>all the difference.</h2><p>Start with a report, explore the listings, then use a claim to coordinate a return.</p><Link className="text-link" to={isAuthenticated ? "/dashboard" : "/register"}>Start with RECLAIM <span>→</span></Link></section>
    <footer className="footer"><Link to="/" className="logo footer-logo">RECLAIM<span>.</span></Link><p>Every lost item deserves a way back home.</p><span>© 2026 RECLAIM</span></footer>
  </div>;
}

function App() { return <BrowserRouter><Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/><Route path="/report-lost" element={<ProtectedRoute><ReportLostItem type="Lost"/></ProtectedRoute>}/><Route path="/report-found" element={<ProtectedRoute><ReportLostItem type="Found"/></ProtectedRoute>}/><Route path="/items" element={<ProtectedRoute><Items/></ProtectedRoute>}/><Route path="/items/:id" element={<ProtectedRoute><ItemDetail/></ProtectedRoute>}/><Route path="/claims" element={<ProtectedRoute><Claims/></ProtectedRoute>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></BrowserRouter>; }
export default App;
