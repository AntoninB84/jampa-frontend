import { Link } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";

export default function HomePage() {
    const { user, isAuthenticated, token, logout } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
            console.log("Logged out successfully");
        } catch (err) {
            console.error("Logout failed:", err);
        }
    };

    return (
        <div>
            <h1>Welcome to the Home Page</h1>
            
            {isAuthenticated ? (
                <div>
                    <h2>Auth Status: Logged In ✓</h2>
                    <p><strong>User:</strong> {user?.username} ({user?.email})</p>
                    <p><strong>Token:</strong> {token?.substring(0, 20)}...</p>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            ) : (
                <div>
                    <h2>Auth Status: Not Logged In</h2>
                    <Link to="/login">Go to Login</Link>
                </div>
            )}
            
            <hr />
            <Link to="/about">Go to About Page</Link>
        </div>
    );
}