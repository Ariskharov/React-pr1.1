import { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    // eslint-disable-next-line no-unused-vars
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        }
    }, []);

    const login = (userData) => {
        // In a real app, you'd validate against a backend here.
        // For this mock, we assume successful login if data is provided.
        // If you wanted to match against registered users, you'd need to store them too.
        // For now, simpler: just set the user session.

        // Simulate finding a user (optional: strictly match registered user)
        const registeredUser = JSON.parse(localStorage.getItem('registeredUser'));

        if (registeredUser && registeredUser.email === userData.email && registeredUser.password === userData.password) {
            setUser(registeredUser);
            setIsAuthenticated(true);
            localStorage.setItem('user', JSON.stringify(registeredUser));
            navigate('/');
            return { success: true };
        } else {
            // Fallback for demo if no registration flow was strictly enforced or just mock login
            // But requested flow implies registration -> login.
            // Let's enforce checking against 'registeredUser' for better realism if possible,
            // OR just allow login with what was just registered.
            return { success: false, message: "Invalid email or password" };
        }
    };

    const register = (userData) => {
        // Save to 'database' (localStorage)
        const userToSave = { ...userData };
        delete userToSave.confirmPassword; // Don't save confirmed password

        localStorage.setItem('registeredUser', JSON.stringify(userToSave));

        // Auto login after register? Or redirect to login? 
        // Let's redirect to login to show the flow.
        navigate('/login');
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
