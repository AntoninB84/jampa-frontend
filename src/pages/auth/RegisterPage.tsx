import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";

export default function RegisterPage() {
    
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const {register, isLoading, error, clearError} = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        clearError();

        try {
            const response = await register({ username, email, password });
            if(response) {
                console.log("Registration successful:", response);
                navigate("/");
            } else {
                console.log("Registration failed. No response data.");
            }
        } catch (err) {
            console.log("Registration failed. Please try again.", err);
        }
    };

    return <div>
    <h1>Register Page</h1>
    {error && <p style={{color: 'red'}}>{error}</p>}
    <form
        onSubmit={handleSubmit}
    >
        <div>
            <label htmlFor="username">Username:</label>
            <input 
                type="text" 
                id="username" 
                name="username" 
                value={username}
                required 
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLoading}
            />
        </div>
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
            {isLoading ? "Registering..." : "Register"}
        </button>
    </form>
</div>;
}