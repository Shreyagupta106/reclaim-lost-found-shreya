import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { useState } from "react";
import API from "./services/api";

export function AppHeader() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  return <header className="app-header"><Link to="/" className="logo">RECLAIM<span>.</span></Link><nav><NavLink to="/dashboard">Overview</NavLink><NavLink to="/items">Browse items</NavLink><NavLink to="/claims">Claims</NavLink></nav><div className="header-user"><span className="user-avatar">{(user?.name || "R").slice(0,1).toUpperCase()}</span><span>{user?.name || "Member"}</span><button className="logout-button" onClick={()=>{logout();navigate("/");}}>Log out</button></div></header>;
}

export function ItemCard({ item, allowClaim = false, hasPendingClaim = false }) {
 const { user } = useAuth();
 const ownerId = item.userId?._id || item.userId;
 const own = String(ownerId) === String(user?.id || user?._id);
 const canClaim = allowClaim && item.type === "Found" && !own && item.status !== "Returned";
 const alreadyPending = hasPendingClaim || item.status === "Claim Pending";
 const [isOpen, setIsOpen] = useState(false);
 const [message, setMessage] = useState("");
 const [submitting, setSubmitting] = useState(false);
 const [submitted, setSubmitted] = useState(false);
 const [error, setError] = useState("");
 const submitClaim = async (event) => {
  event.preventDefault();
  if (submitting || alreadyPending || submitted) return;
  setSubmitting(true); setError("");
  try { await API.post("/claims", { itemId: item._id, message }); setSubmitted(true); setMessage(""); setIsOpen(false); }
  catch (requestError) { setError(requestError.response?.data?.message || "Could not submit your claim. Please try again."); }
  finally { setSubmitting(false); }
 };
 return <article className="listing-card"><div className="listing-top"><span className={`pill ${item.type === "Found" ? "pill-found" : "pill-lost"}`}>{item.type}</span><span className="status-text">{submitted ? "Claim Pending" : item.status}</span></div><h3>{item.title}</h3><p className="listing-description">{item.description}</p><div className="listing-meta"><span>{item.category}</span><span>{item.location}</span><span>{item.date ? new Date(item.date).toLocaleDateString() : "Date not set"}</span></div><div className="listing-actions"><Link className="text-link" to={`/items/${item._id}`}>View details <span>→</span></Link>{canClaim && <button type="button" className="button-primary claim-item-button" disabled={alreadyPending || submitted} onClick={() => {setIsOpen(open => !open);setError("");}}>{submitted || alreadyPending ? "Claim pending" : isOpen ? "Close form" : "Claim item"}</button>}</div>{canClaim && isOpen && !alreadyPending && !submitted && <form className="card-claim-form" onSubmit={submitClaim}><label htmlFor={`claim-${item._id}`}>Why is this item yours?</label><textarea id={`claim-${item._id}`} value={message} onChange={event=>setMessage(event.target.value)} minLength={10} maxLength={1000} required placeholder="Describe a detail that helps verify your claim…"/><button className="button-primary" type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Submit claim"}</button></form>}{error&&<p className="claim-inline-error" role="alert">{error}</p>}{submitted&&<p className="claim-inline-success" role="status">Your claim was submitted and is pending review.</p>}</article>;
}

export function PageFrame({ eyebrow, title, description, actions, children }) {
 return <div className="workspace"><AppHeader/><main className="page-main"><div className="page-heading"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{actions}</div>{children}</main></div>;
}
