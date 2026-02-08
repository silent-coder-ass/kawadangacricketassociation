import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import TeamList from '@/components/features/admin/TeamList';
import MatchScheduler from '@/components/features/admin/MatchScheduler';
import NoticeBoard from '@/components/features/admin/NoticeBoard';

const AdminDashboard = () => {
    const { logout } = useAuth();
    const { teams, matches, notices } = useData();
    const [activeTab, setActiveTab] = useState('overview');

    const pendingTeams = teams.filter(t => t.status === 'PENDING').length;
    const upcomingMatches = matches.filter(m => m.status === 'UPCOMING').length;

    const renderContent = () => {
        switch (activeTab) {
            case 'teams':
                return <TeamList />;
            case 'matches':
                return <MatchScheduler />;
            case 'notices':
                return <NoticeBoard />;
            default:
                return (
                    <div className="grid gap-4 md:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Teams</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{teams.length}</div>
                                <p className="text-xs text-muted-foreground">{pendingTeams} pending approval</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Matches Scheduled</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{upcomingMatches}</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Active Notices</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{notices.length}</div>
                            </CardContent>
                        </Card>
                    </div>
                );
        }
    };

    return (
        <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-cricket-dark">Admin Panel</h1>
                    <p className="text-muted-foreground">Manage tournament, teams, and schedules.</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/">
                        <Button variant="outline">🏠 Home</Button>
                    </Link>
                    <Button variant="outline" onClick={logout}>Logout</Button>
                </div>
            </div>

            <div className="flex gap-2 border-b pb-2 overflow-x-auto">
                {['overview', 'teams', 'matches', 'notices'].map(tab => (
                    <Button
                        key={tab}
                        variant={activeTab === tab ? 'default' : 'ghost'}
                        onClick={() => setActiveTab(tab)}
                        className="capitalize"
                    >
                        {tab}
                    </Button>
                ))}
            </div>

            <div className="mt-4">
                {renderContent()}
            </div>
        </div>
    );
};

export default AdminDashboard;
