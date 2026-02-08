import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

const Login = () => {
    const [role, setRole] = useState('user');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (e) => {
        e.preventDefault();

        // Simple mock validation
        if (!email || !password) {
            alert("Please enter both username/email and password.");
            return;
        }

        // Call login from context
        const success = login({ email, password, role });

        if (success) {
            if (role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/user/dashboard');
            }
        } else {
            if (role === 'admin') {
                alert("Invalid Admin Credentials. Please check username and password.");
            } else {
                alert("Team not found. Please register your team first or check your email.");
            }
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 relative">
            <Link to="/" className="absolute top-4 left-4">
                <Button variant="outline" className="gap-2">
                    🏠 Home
                </Button>
            </Link>
            <Card className="w-full max-w-md shadow-xl border-t-4 border-t-cricket-dark">
                <CardHeader>
                    <div className="flex justify-center mb-4">
                        <div className="bg-blue-50 p-3 rounded-full">
                            <span className="text-3xl">🏏</span>
                        </div>
                    </div>
                    <CardTitle className="text-center text-2xl font-bold text-gray-800">Welcome Back</CardTitle>
                    <CardDescription className="text-center">Select your role and login.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4 mb-6 p-1 bg-gray-100 rounded-lg">
                        <button
                            type="button"
                            onClick={() => setRole('user')}
                            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${role === 'user'
                                ? 'bg-blue-600 text-white shadow-md ring-1 ring-blue-600'
                                : 'bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {role === 'user' && <span>✓</span>}
                            Team Manager
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole('admin')}
                            className={`flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-md transition-all duration-200 ${role === 'admin'
                                ? 'bg-blue-600 text-white shadow-md ring-1 ring-blue-600'
                                : 'bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {role === 'admin' && <span>✓</span>}
                            Admin
                        </button>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-5">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-gray-700 font-semibold">
                                {role === 'admin' ? 'Admin Username' : 'Registered Email'}
                            </Label>
                            <Input
                                id="email"
                                type="text"
                                placeholder={role === 'admin' ? "Enter Username" : "team@example.com"}
                                required
                                className="h-11 border-gray-300 focus:border-blue-600 focus:ring-blue-600"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password" className="text-gray-700 font-semibold">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                className="h-11 border-gray-300 focus:border-blue-600 focus:ring-blue-600"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <Button type="submit" className="w-full h-11 text-lg bg-blue-600 hover:bg-blue-700 transition-transform active:scale-[0.98]">
                            Login as {role === 'admin' ? 'Admin' : 'Manager'}
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="justify-center border-t border-gray-100 pt-4">
                    <Link to="/register-team" className="text-sm font-medium text-cricket-green hover:text-emerald-700 hover:underline">
                        Register a new team?
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
};

export default Login;
