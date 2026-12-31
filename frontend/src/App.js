
import React, { useState, useContext, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation, useNavigate } from 'react-router-dom';
import './App.css';
import Login from './components/Login';
import SignupPage from './components/SignupPage';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Electronics from "./components/Electronics";
import Home from "./components/Home";
import HomeFurniture from "./components/HomeFurniture";
import BeautyPersonalCare from "./components/BeautyPersonalCare";
import Health_Fitness from "./components/Health_Fitness";
import Food_Beverage from "./components/Food_Beverage";
import Categories from "./components/Categories";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Dashboard from "./components/Dashboard";
import About from "./components/About";
import User_DashBord from "./components/User_DashBord";
import Payment from "./components/Payment";
import WhiteList from "./components/WhiteList";
import "./styles.css";
import { UserProvider, UserContext } from './UserContext';
import Recommendation from './components/Recommendation';

const AppContent = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const { user, setUser } = useContext(UserContext);
    

    const hideLayout = location.pathname === "/login" || location.pathname === "/signup";

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('user');
        navigate("/login");
    };

    // TEMPORARY: Clear user data on every start (for development only)
    useEffect(() => {
        localStorage.removeItem('user'); // Remove in production
    }, []);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            console.log("App.js: User data loaded from localStorage:", JSON.parse(storedUser));
        } else {
            console.log("App.js: No user data found in localStorage.");
        }
    }, [setUser]);

    console.log("App.js: Current UserContext value:", user);

    return (
        <div className="app-container">
            {user && !hideLayout && <Navbar handleLogout={handleLogout} />}
        
            <Routes>
                <Route path="/" element={<Navigate to={user ? "/home" : "/login"} replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/electronics" element={user ? <Electronics /> : <Navigate to="/login" />} />
                <Route path="/home" element={user ? <Home products={products} setProducts={setProducts} /> : <Navigate to="/login" />} />
                <Route path="/homefurniture" element={user ? <HomeFurniture /> : <Navigate to="/login" />} />
                <Route path="/beautyPersonalCare" element={user ? <BeautyPersonalCare /> : <Navigate to="/login" />} />
                <Route path="/health_Fitness" element={user ? <Health_Fitness /> : <Navigate to="/login" />} />
                <Route path="/food_Beverage" element={user ? <Food_Beverage /> : <Navigate to="/login" />} />
                <Route path="/categories" element={user ? <Categories /> : <Navigate to="/login" />} />
                <Route path="/blog" element={user ? <Blog /> : <Navigate to="/login" />} />
                <Route path="/contact" element={user ? <Contact /> : <Navigate to="/login" />} />
                <Route path="/dashboard" element={user ? <Dashboard products={products} /> : <Navigate to="/login" />} />
                <Route path="/about" element={user ? <About /> : <Navigate to="/login" />} />
                <Route path="/user_DashBord" element={user ? <User_DashBord /> : <Navigate to="/login" />} />
                <Route path="/payment" element={user ? <Payment /> : <Navigate to="/login" />} />
                <Route path="/whiteList" element={user ? <WhiteList /> : <Navigate to="/login" />} />
                <Route path='/Recommendation' element={user ? <Recommendation /> : <Navigate to='/login'/>}/>
            </Routes>

            {user && !hideLayout && <Footer />}
        </div>
    );
};

function App() {
    return (
        <Router>
            <UserProvider>
                <AppContent />
            </UserProvider>
        </Router>
    );
}

export default App;
