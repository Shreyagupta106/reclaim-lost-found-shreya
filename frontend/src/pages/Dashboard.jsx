import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="dashboard-container">

            <nav className="dashboard-nav">
                <h2>Reclaim.</h2>

                <div>
                    <span>Welcome, {user?.name || "User"}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </nav>

            <section className="dashboard-hero">
                <h1>Your Reclaim Dashboard</h1>
                <p>
                    Lost something or found something?
                    Let's help reunite it with its owner.
                </p>
            </section>

            <section className="dashboard-actions">

                <div className="dashboard-card">
                    <h2>🔍 Report Lost Item</h2>
                    <p>Report something you have lost.</p>
                    <Link to="/report-lost">Report Lost</Link>
                </div>

                <div className="dashboard-card">
                    <h2>📦 Report Found Item</h2>
                    <p>Help someone recover their belongings.</p>
                    <Link to="/report-found">Report Found</Link>
                </div>

                <div className="dashboard-card">
                    <h2>🧭 Browse Items</h2>
                    <p>Search through lost and found items.</p>
                    <Link to="/items">Browse Items</Link>
                </div>

                <div className="dashboard-card">
                    <h2>📋 My Claims</h2>
                    <p>Track your submitted claims.</p>
                    <Link to="/claims">View Claims</Link>
                </div>

            </section>

        </div>
    );
}

export default Dashboard;