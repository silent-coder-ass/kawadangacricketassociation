import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';

const UserDashboard = () => {
    const { user, logout } = useAuth();
    const { teams, matches, notices } = useData();

    // Find the team registered by this user (by email match)
    const myTeam = useMemo(() => {
        return teams.find(t => t.email === user?.email);
    }, [teams, user]);

    // Find upcoming matches for this team
    const myMatches = useMemo(() => {
        if (!myTeam) return [];
        return matches.filter(m =>
            (m.teamAId === myTeam.id || m.teamBId === myTeam.id) && m.status === 'UPCOMING'
        );
    }, [matches, myTeam]);

    if (!user) return null;

    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-cricket-dark">
                        {myTeam ? myTeam.teamName : "User Dashboard"}
                    </h1>
                    <p className="text-muted-foreground">Welcome, {user.email}</p>
                </div>
                <div className="flex gap-2">
                    <Link to="/">
                        <Button variant="outline">🏠 Home</Button>
                    </Link>
                    <Button variant="outline" onClick={logout}>Logout</Button>
                </div>
            </div>

            {!myTeam ? (
                <Card>
                    <CardContent className="pt-6 text-center">
                        <p className="mb-4">You haven't registered a team yet.</p>
                        <Link to="/register-team">
                            <Button>Register Team</Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Registration Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className={`text-2xl font-bold ${myTeam.status === 'APPROVED' ? 'text-green-600' :
                                    myTeam.status === 'REJECTED' ? 'text-red-600' : 'text-yellow-600'
                                    }`}>
                                    {myTeam.status}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {myTeam.status === 'PENDING' ? 'Waiting for approval' : 'Ready to play'}
                                </p>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Next Match</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">
                                    {myMatches.length > 0 ? new Date(myMatches[0].date).toLocaleDateString() : "--"}
                                </div>
                                <p className="text-xs text-muted-foreground">
                                    {myMatches.length > 0 ? `vs ${myMatches[0].teamAId === myTeam.id ? 'Opponent B' : 'Opponent A'}` : 'No matches scheduled'}
                                </p>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <Card>
                            <CardHeader><CardTitle>Latest Notices</CardTitle></CardHeader>
                            <CardContent>
                                {notices.length === 0 ? (
                                    <p className="text-muted-foreground text-sm">No notices at this time.</p>
                                ) : (
                                    <ul className="space-y-2">
                                        {notices.map(notice => (
                                            <li key={notice.id} className="border-b last:border-0 pb-2">
                                                <p className="font-semibold text-sm">{notice.title}</p>
                                                <p className="text-xs text-gray-500">{notice.message}</p>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </>
            )}
        </div>
    );
};

export default UserDashboard;
