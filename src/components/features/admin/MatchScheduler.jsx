import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useData } from '@/context/DataContext';

const MatchScheduler = () => {
    const { teams, matches, scheduleMatch } = useData();

    const [formData, setFormData] = useState({
        teamAId: '',
        teamBId: '',
        date: '',
        time: '',
        venue: '',
    });

    // Only approved teams can play
    const approvedTeams = teams.filter(t => t.status === 'APPROVED');

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (Object.values(formData).some(v => !v)) {
            alert("Please fill all fields");
            return;
        }
        if (formData.teamAId === formData.teamBId) {
            alert("Cannot schedule match between same team");
            return;
        }

        scheduleMatch(formData);
        setFormData({ teamAId: '', teamBId: '', date: '', time: '', venue: '' });
        alert("Match Scheduled!");
    };

    const getTeamName = (id) => teams.find(t => t.id === id)?.teamName || 'Unknown';

    const generateFixtures = () => {
        if (approvedTeams.length < 2) {
            alert("Need at least 2 approved teams to generate fixtures.");
            return;
        }

        const newMatches = [];
        const startDate = new Date();
        startDate.setDate(startDate.getDate() + 1); // Start tomorrow

        // Simple Round Robin
        for (let i = 0; i < approvedTeams.length; i++) {
            for (let j = i + 1; j < approvedTeams.length; j++) {
                newMatches.push({
                    id: Date.now() + Math.random().toString(),
                    teamAId: approvedTeams[i].id,
                    teamBId: approvedTeams[j].id,
                    date: startDate.toISOString().split('T')[0], // All on same day for now, user can edit later
                    time: '10:00',
                    venue: 'TBD',
                    status: 'UPCOMING'
                });
                // Increment date for next match to avoid clash? Or just keep same.
                // Let's increment date every 2 matches to spread them out.
                if (newMatches.length % 2 === 0) {
                    startDate.setDate(startDate.getDate() + 1);
                }
            }
        }

        if (confirm(`Generated ${newMatches.length} matches. Save them all?`)) {
            newMatches.forEach(m => scheduleMatch(m));
            alert("All matches scheduled successfully!");
        }
    };

    return (
        <div className="space-y-6">
            <Card className="border-2 border-blue-100">
                <CardHeader>
                    <CardTitle className="flex justify-between items-center">
                        <span>🏆 Auto-Generator</span>
                        <Button
                            onClick={generateFixtures}
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                        >
                            ⚡ Generate Tournament Fixtures
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-gray-500">
                        Automatically pairs all <b>{approvedTeams.length} approved teams</b> against each other (Round Robin).
                    </p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Schedule Single Match</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="teamAId">Team A</Label>
                                <select
                                    id="teamAId"
                                    className="flex h-10 w-full rounded-md border border-neutral-300 bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.teamAId}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Team A</option>
                                    {approvedTeams.map(t => <option key={t.id} value={t.id}>{t.teamName}</option>)}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="teamBId">Team B</Label>
                                <select
                                    id="teamBId"
                                    className="flex h-10 w-full rounded-md border border-neutral-300 bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.teamBId}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Team B</option>
                                    {approvedTeams.map(t => <option key={t.id} value={t.id}>{t.teamName}</option>)}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="date">Date</Label>
                                <Input id="date" type="date" value={formData.date} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="time">Time</Label>
                                <Input id="time" type="time" value={formData.time} onChange={handleChange} />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="venue">Venue</Label>
                                <Input id="venue" placeholder="Ground Name" value={formData.venue} onChange={handleChange} />
                            </div>
                        </div>

                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">Schedule Match</Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Scheduled Matches</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {matches.length === 0 ? (
                            <li className="text-center text-gray-500">No matches scheduled</li>
                        ) : (
                            matches.map(match => (
                                <li key={match.id} className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 p-4 rounded border">
                                    <div>
                                        <div className="font-bold text-lg">
                                            {getTeamName(match.teamAId)} <span className="text-red-500">VS</span> {getTeamName(match.teamBId)}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {new Date(match.date).toLocaleDateString()} at {match.time} | {match.venue}
                                        </div>
                                    </div>
                                    <div className="mt-2 md:mt-0">
                                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded font-bold">UPCOMING</span>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
};

export default MatchScheduler;
