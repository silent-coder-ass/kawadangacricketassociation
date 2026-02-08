import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';

import emailjs from '@emailjs/browser';
import { EMAILJS_CONFIG } from '@/config/emailConfig';

const TeamRegistration = () => {
    const { registerTeam } = useData();
    const { user } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        teamName: '',
        captainName: '',
        mobile: '',
        email: user?.email || '',
        password: '',
        homeGround: '',
        totalPlayers: '11',
    });

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.teamName || !formData.captainName || !formData.mobile || !formData.email || !formData.password) {
            alert("Please fill in all required fields.");
            return;
        }

        try {
            const finalData = {
                ...formData,
                email: formData.email.trim().toLowerCase()
            };

            // 1. Register Team Locally
            registerTeam(finalData);

            // 2. Send Email Backup
            if (EMAILJS_CONFIG.SERVICE_ID && EMAILJS_CONFIG.SERVICE_ID !== "YOUR_SERVICE_ID_HERE") {
                try {
                    await emailjs.send(
                        EMAILJS_CONFIG.SERVICE_ID,
                        EMAILJS_CONFIG.TEMPLATE_ID,
                        {
                            teamName: finalData.teamName,
                            captainName: finalData.captainName,
                            mobile: finalData.mobile,
                            email: finalData.email,
                            password: finalData.password,
                        },
                        EMAILJS_CONFIG.PUBLIC_KEY
                    );
                    console.log("Backup email sent successfully.");
                } catch (emailError) {
                    console.error("Failed to send backup email:", emailError);
                    // We don't block registration if email fails, just log it.
                }
            } else {
                console.warn("EmailJS not configured. Skipping email backup.");
            }

            alert("Team Registered Successfully! Please login to view status.");
            navigate('/login');
        } catch (error) {
            console.error("Registration failed", error);
            alert("Failed to register team.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 relative">
            <Link to="/" className="absolute top-4 left-4">
                <Button variant="outline" className="gap-2">
                    🏠 Home
                </Button>
            </Link>
            <Card className="max-w-md mx-auto">
                <CardHeader>
                    <CardTitle>Team Registration</CardTitle>
                    <CardDescription>Enter your team details to register for the tournament.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="teamName">Team Name *</Label>
                                <Input id="teamName" value={formData.teamName} onChange={handleChange} placeholder="e.g. Royal Strikers" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="captainName">Captain Name *</Label>
                                <Input id="captainName" value={formData.captainName} onChange={handleChange} placeholder="Full Name" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="mobile">Captain Mobile *</Label>
                                <Input id="mobile" type="tel" value={formData.mobile} onChange={handleChange} placeholder="+91 98765 43210" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="email">Email ID *</Label>
                                <Input id="email" type="email" value={formData.email} onChange={handleChange} placeholder="team@example.com" required />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Create Login Password *</Label>
                            <Input
                                id="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter a secure password"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="homeGround">Home Ground / Area</Label>
                            <Input id="homeGround" value={formData.homeGround} onChange={handleChange} placeholder="e.g. Central Park Ground" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="totalPlayers">Total Players</Label>
                            <Input id="totalPlayers" type="number" value={formData.totalPlayers} onChange={handleChange} placeholder="11" />
                        </div>

                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Submit Registration</Button>
                    </form>
                </CardContent>
                <CardFooter className="flex justify-center">
                    <Link to="/">
                        <Button variant="link">Cancel and Return Home</Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    );
};

export default TeamRegistration;
