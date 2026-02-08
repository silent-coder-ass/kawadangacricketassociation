import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage for persisted session
        const storedUser = localStorage.getItem('kca_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        const { email, password, role } = userData;
        const cleanEmail = email ? email.trim() : '';
        const cleanPassword = password ? password.trim() : '';

        if (role === 'admin') {
            // Hardcoded Admin Credentials
            if (cleanEmail.toLowerCase() === 'hussain789' && cleanPassword === '88975') {
                const adminUser = { email: cleanEmail, role: 'admin', name: 'Admin' };
                setUser(adminUser);
                localStorage.setItem('kca_user', JSON.stringify(adminUser));
                return true;
            } else {
                return false;
            }
        }

        if (role === 'user') {
            // Check if team exists in localStorage (Mock DB)
            const teams = JSON.parse(localStorage.getItem('kca_teams') || '[]');
            // Case-insensitive email match
            const team = teams.find(t => t.email && t.email.trim().toLowerCase() === cleanEmail.toLowerCase());

            if (team) {
                // If team has a password (new teams), verify it
                if (team.password && team.password !== cleanPassword) {
                    return false; // Wrong password
                }

                const teamUser = { email: team.email, role: 'user', name: team.captainName };
                setUser(teamUser);
                localStorage.setItem('kca_user', JSON.stringify(teamUser));
                return true;
            } else {
                return false;
            }
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('kca_user');
    };

    const value = {
        user,
        login,
        logout,
        isAuthenticated: !!user,
        role: user?.role,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
