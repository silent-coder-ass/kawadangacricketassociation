import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useData } from '@/context/DataContext';

const TeamList = () => {
    const { teams, updateTeamStatus } = useData();

    const handleStatusChange = (teamId, status) => {
        if (confirm(`Are you sure you want to ${status.toLowerCase()} this team?`)) {
            updateTeamStatus(teamId, status);
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Registered Teams</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-gray-100 uppercase">
                            <tr>
                                <th className="px-4 py-3">Team Name</th>
                                <th className="px-4 py-3">Captain</th>
                                <th className="px-4 py-3">Contact</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teams.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-4 py-3 text-center text-muted-foreground">No teams registered.</td>
                                </tr>
                            ) : (
                                teams.map(team => (
                                    <tr key={team.id} className="border-b">
                                        <td className="px-4 py-3 font-medium">{team.teamName}</td>
                                        <td className="px-4 py-3">{team.captainName}</td>
                                        <td className="px-4 py-3">
                                            <div>{team.mobile}</div>
                                            <div className="text-xs text-gray-500">{team.email}</div>
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${team.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                                team.status === 'REJECTED' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                {team.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 space-x-2">
                                            {team.status === 'PENDING' && (
                                                <div className="flex gap-2">
                                                    <Button
                                                        size="sm"
                                                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 shadow-sm"
                                                        onClick={() => handleStatusChange(team.id, 'APPROVED')}
                                                    >
                                                        ✓ Approve
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 shadow-sm"
                                                        onClick={() => handleStatusChange(team.id, 'REJECTED')}
                                                    >
                                                        ✕ Reject
                                                    </Button>
                                                </div>
                                            )}
                                            {team.status === 'REJECTED' && (
                                                <Button size="sm" variant="secondary" onClick={() => handleStatusChange(team.id, 'APPROVED')}>Re-Approve</Button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
};

export default TeamList;
