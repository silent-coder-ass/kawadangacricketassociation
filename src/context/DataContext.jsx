import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    const [teams, setTeams] = useState([]);
    const [matches, setMatches] = useState([]);
    const [notices, setNotices] = useState([]);

    // Load initial data from localStorage
    useEffect(() => {
        const storedTeams = localStorage.getItem('kca_teams');
        const storedMatches = localStorage.getItem('kca_matches');
        const storedNotices = localStorage.getItem('kca_notices');

        if (storedTeams) setTeams(JSON.parse(storedTeams));
        if (storedMatches) setMatches(JSON.parse(storedMatches));
        if (storedNotices) setNotices(JSON.parse(storedNotices));
    }, []);

    // Save changes to localStorage
    useEffect(() => {
        localStorage.setItem('kca_teams', JSON.stringify(teams));
    }, [teams]);

    useEffect(() => {
        localStorage.setItem('kca_matches', JSON.stringify(matches));
    }, [matches]);

    useEffect(() => {
        localStorage.setItem('kca_notices', JSON.stringify(notices));
    }, [notices]);

    const registerTeam = (teamData) => {
        const newTeam = {
            id: Date.now().toString(),
            ...teamData,
            status: 'PENDING',
            createdAt: new Date().toISOString()
        };
        setTeams([...teams, newTeam]);
        return newTeam;
    };

    const updateTeamStatus = (teamId, status) => {
        setTeams(teams.map(t => t.id === teamId ? { ...t, status } : t));
    };

    const scheduleMatch = (matchData) => {
        const newMatch = {
            id: Date.now().toString(),
            ...matchData,
            status: 'UPCOMING'
        };
        setMatches([...matches, newMatch]);
    };

    const addNotice = (noticeData) => {
        const newNotice = {
            id: Date.now().toString(),
            date: new Date().toISOString(),
            ...noticeData
        };
        setNotices([newNotice, ...notices]);
    }

    const value = {
        teams,
        matches,
        notices,
        registerTeam,
        updateTeamStatus,
        scheduleMatch,
        addNotice
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
};
