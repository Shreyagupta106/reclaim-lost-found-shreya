import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import { ItemCard, PageFrame } from "../components";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
 const {user}=useAuth();
 const [items,setItems]=useState([]); const [claims,setClaims]=useState([]); const [error,setError]=useState(""); const [loading,setLoading]=useState(true);
 useEffect(()=>{Promise.all([API.get("/items"),API.get("/claims")]).then(([i,c])=>{setItems(i.data.items||[]);setClaims(c.data.claims||[]);}).catch(e=>setError(e.response?.data?.message||"Could not load your dashboard.")).finally(()=>setLoading(false));},[]);
 return <PageFrame eyebrow="YOUR SPACE" title={`Good to see you, ${user?.name?.split(" ")[0]||"there"}.`} description="Keep track of reports, explore new listings and follow up on claims." actions={<Link className="button-primary" to="/report-lost">+ New report</Link>}>
  {error&&<div className="alert-error">{error}</div>}
  <div className="stat-grid"><div className="stat-card"><span>Community reports</span><strong>{items.length}</strong></div><div className="stat-card"><span>Lost items</span><strong>{items.filter(x=>x.type==="Lost").length}</strong></div><div className="stat-card"><span>Found items</span><strong>{items.filter(x=>x.type==="Found").length}</strong></div><div className="stat-card"><span>Pending claims</span><strong>{claims.filter(x=>x.status==="Pending").length}</strong></div></div>
  <div className="section-row"><div><p className="eyebrow">QUICK ACTIONS</p><h2>What would you like to do?</h2></div></div><div className="action-grid"><Link to="/report-lost" className="action-card"><span className="action-symbol">↗</span><h3>Report something lost</h3><p>Share where and when you last saw it.</p><span className="action-arrow">→</span></Link><Link to="/report-found" className="action-card"><span className="action-symbol teal-symbol">⌕</span><h3>Report something found</h3><p>Help get a belonging back to its owner.</p><span className="action-arrow">→</span></Link><Link to="/items" className="action-card"><span className="action-symbol">◎</span><h3>Browse community reports</h3><p>Search listings and review potential matches.</p><span className="action-arrow">→</span></Link></div>
  <div className="section-row recent-heading"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Recently reported items</h2></div><Link className="text-link" to="/items">Browse all <span>→</span></Link></div>{loading?<p className="state-message">Loading reports…</p>:items.length?<div className="listing-grid">{items.slice(0,3).map(item=><ItemCard key={item._id} item={item}/>)}</div>:<div className="empty-state"><h3>No reports yet</h3><p>Once someone reports an item, it will appear here.</p><Link className="button-primary" to="/report-lost">Create first report</Link></div>}
 </PageFrame>;
}
