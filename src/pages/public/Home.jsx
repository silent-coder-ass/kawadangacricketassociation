import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { useData } from '@/context/DataContext';

const Home = () => {
  const { matches, teams } = useData();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-cricket-dark to-blue-900 p-4 text-white">
      <div className="w-full max-w-4xl text-center space-y-8">

        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="mx-auto bg-white/10 w-24 h-24 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm shadow-xl ring-4 ring-white/20">
            <span className="text-5xl">🏏</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Under KCA <span className="text-cricket-green">Cricket</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            The official match registration and management system. Register your team, track schedules, and stay updated.
          </p>
        </div>

        {/* Sticky Note Notice Board */}
        {useData().notices.length > 0 && (
          <div className="w-full max-w-6xl mx-auto px-4 mb-12">
            <div className="text-center mb-8">
              <span className="inline-block px-4 py-1 rounded-full bg-yellow-400 text-yellow-900 font-bold text-sm tracking-wide uppercase mb-2 shadow-sm">Updated</span>
              <h2 className="text-3xl md:text-5xl font-black text-white drop-shadow-md">
                📌 Official Notice Board
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {useData().notices.slice(0, 8).map((notice, index) => {
                const rotation = index % 2 === 0 ? 'rotate-1' : '-rotate-1';
                const colors = [
                  'bg-yellow-200 text-yellow-900',
                  'bg-blue-200 text-blue-900',
                  'bg-pink-200 text-pink-900',
                  'bg-green-200 text-green-900'
                ];
                const colorClass = colors[index % colors.length];

                return (
                  <div
                    key={notice.id}
                    className={`${colorClass} p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 ${rotation} hover:rotate-0 relative`}
                    style={{ minHeight: '200px' }}
                  >
                    {/* Pin */}
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-red-500 shadow-sm border-2 border-white/50"></div>

                    <h3 className="text-xl font-bold mb-3 leading-tight border-b border-black/10 pb-2">{notice.title}</h3>
                    <p className="text-sm font-medium opacity-90 leading-relaxed whitespace-pre-wrap">{notice.message}</p>

                    <div className="absolute bottom-4 right-4 text-xs font-bold opacity-60">
                      {new Date(notice.date).toLocaleDateString()}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-lg mx-auto pt-8">
          <Link to="/login" className="w-full">
            <Button className="w-full h-14 text-lg bg-blue-600 text-white hover:bg-blue-700 font-bold shadow-lg transition-transform hover:scale-105">
              Login
            </Button>
          </Link>
          <Link to="/register-team" className="w-full">
            <Button className="w-full h-14 text-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-lg transition-transform hover:scale-105">
              Register Team
            </Button>
          </Link>
        </div>

        {/* Upcoming Matches Section */}
        {matches.length > 0 && (
          <div className="pt-12 w-full max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-yellow-400 border-b border-white/20 pb-2 inline-block">
              📅 Upcoming Matches
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              {matches
                .filter(m => m.status === 'UPCOMING')
                .map((match) => {
                  const teamA = teams.find(t => t.id === match.teamAId);
                  const teamB = teams.find(t => t.id === match.teamBId);
                  return (
                    <Card key={match.id} className="bg-white/10 border-white/20 backdrop-blur-md text-white hover:bg-white/15 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-mono text-yellow-300 py-1 px-2 bg-black/20 rounded">
                            {match.date} • {match.time}
                          </span>
                          <span className="text-xs text-blue-200">{match.venue}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2 font-bold text-lg">
                          <span className="truncate w-5/12 text-right">{teamA?.teamName || 'Team A'}</span>
                          <span className="text-sm text-yellow-400 font-extrabold w-2/12 text-center">VS</span>
                          <span className="truncate w-5/12 text-left">{teamB?.teamName || 'Team B'}</span>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
            </div>
          </div>
        )}

        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <Card className="bg-white/5 border-white/10 backdrop-blur-md text-white">
            <CardContent className="pt-6">
              <div className="mb-2 text-2xl">📋</div>
              <h3 className="font-bold text-lg mb-1">Easy Registration</h3>
              <p className="text-sm text-blue-200">Simple online form for team managers to register their squads.</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 backdrop-blur-md text-white">
            <CardContent className="pt-6">
              <div className="mb-2 text-2xl">🗓️</div>
              <h3 className="font-bold text-lg mb-1">Match Scheduling</h3>
              <p className="text-sm text-blue-200">Automated schedules and real-time updates for venue and timings.</p>
            </CardContent>
          </Card>
          <Card className="bg-white/5 border-white/10 backdrop-blur-md text-white">
            <CardContent className="pt-6">
              <div className="mb-2 text-2xl">📢</div>
              <h3 className="font-bold text-lg mb-1">Instant Updates</h3>
              <p className="text-sm text-blue-200">Get notified about important announcements and match results.</p>
            </CardContent>
          </Card>
        </div>

        <footer className="pt-8 text-sm text-blue-300">
          &copy; {new Date().getFullYear()} Under KCA Cricket Association
        </footer>
      </div>
    </div>
  );
};

export default Home;
