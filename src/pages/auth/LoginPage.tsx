import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {login, isLoading, error, clearError} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        try {
            const response = await login({ email, password });
            if(response) {
                console.log("Login successful:", response);
                console.log("LocalStorage after login:", localStorage.getItem('persist:auth'));
                navigate("/"); // Redirect to home page
            } else {
                console.log("Login failed. No response data.");
            }
        } catch (err) {
            console.log("Login failed. Please try again.", err);
        }
    };

    const goToRegister = () => {
        navigate("/register");
    }

    return <div>
    <h1>Login Page</h1>
    {error && <p style={{color: 'red'}}>{error}</p>}
    <form
        onSubmit={handleSubmit}
    >
        <div>
            <label htmlFor="email">Email:</label>
            <input 
                type="email" 
                id="email" 
                name="email" 
                value={email}
                required 
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
            />
        </div>
        <div>
            <label htmlFor="password">Password:</label>
            <input 
                type="password" 
                id="password" 
                name="password" 
                value={password}
                required 
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
            />
        </div>
        <button 
            type="submit"
            disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
        </button>

        <button 
            type="button"
            onClick={goToRegister}
            disabled={isLoading}>
            Register
        </button>
    </form>
    </div>;
};