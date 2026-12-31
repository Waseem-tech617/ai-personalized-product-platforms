


import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import "./signlogin.css";
import { UserContext } from '../UserContext';
import { Eye, EyeOff } from 'lucide-react'; // You can use lucide-react or any icon library

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { user, setUser } = useContext(UserContext);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    const handleSubmit = async e => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });

            const contentType = res.headers.get("Content-Type");
            if (contentType && contentType.includes("text/html")) {
                const html = await res.text();
                console.log("Received HTML response instead of JSON:", html);
                setError("An unexpected error occurred. Please try again.");
                return;
            }

            const data = await res.json();

            if (res.ok) {
                const userData = {
                    id: data.userId,
                    username: data.username,
                    email: form.email,
                };
                setUser(userData);
                localStorage.setItem('user', JSON.stringify(userData));
                navigate('/home');
            } else {
                setError(data.error || 'Invalid credentials');
            }
        } catch (err) {
            console.error("Error:", err);
            setError('Server error');
        }
    };

    return (
        <div className="design">
            <div className="login-container">
                <div className="login-form">
                    <h2>Login</h2>
                    {error && <p className="error-message">{error}</p>}
                    <form onSubmit={handleSubmit}>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                        <div className="password-field">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                required
                            />
                            <span onClick={togglePasswordVisibility} className="eye-icon">
                                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                            </span>
                        </div>
                        <button type="submit">Login</button>
                    </form>
                    <div className="signup-link">
                        Don't have an account? <Link to="/signup">Sign Up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
