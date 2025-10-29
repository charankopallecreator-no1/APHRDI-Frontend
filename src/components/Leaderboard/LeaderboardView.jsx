import React, { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import api from '../../services/api';
import { RANK_COLORS } from '../../utils/constants';

export default function LeaderboardView() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const response = await api.gamification.getLeaderboard(50);
      setLeaderboard(response.data.data.leaderboard || []);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
      // Demo data
      setLeaderboard([
        { rank: 1, user: { name: 'Ravi Kumar', department: 'Training' }, totalPoints: 5000, level: 12, rank: 'Platinum' },
        { rank: 2, user: { name: 'Lakshmi Devi', department: 'HR' }, totalPoints: 4500, level: 10, rank: 'Gold' },
        { rank: 3, user: { name: 'Vijay Reddy', department: 'Admin' }, totalPoints: 4000, level: 9, rank: 'Gold' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Trophy className="w-8 h-8 text-yellow-500" />
        <h2 className="text-3xl font-bold text-gray-800">Leaderboard</h2>
      </div>

      {/* Top 3 Podium */}
      {leaderboard.length >= 3 && (
        <div className="grid grid-cols-3 gap-4 mb-8">
          {leaderboard.slice(0, 3).map((entry, index) => (
            <div
              key={entry.rank}
              className={`bg-gradient-to-br ${
                index === 0 ? 'from-yellow-400 to-yellow-600 scale-105' :
                index === 1 ? 'from-gray-300 to-gray-500' :
                'from-orange-400 to-orange-600'
              } text-white rounded-2xl p-6 text-center shadow-xl transform transition-all hover:scale-110`}
            >
              <div className="text-5xl mb-2">
                {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
              </div>
              <p className="font-bold text-xl mb-1 truncate">{entry.user?.name || 'User'}</p>
              <p className="text-sm opacity-90 mb-2">{entry.user?.department || 'N/A'}</p>
              <p className="text-3xl font-bold mb-1">{entry.totalPoints}</p>
              <p className="text-sm opacity-90">Level {entry.level}</p>
            </div>
          ))}
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold">Rank</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Department</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Points</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Level</th>
                <th className="px-6 py-4 text-left text-sm font-semibold">Rank</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {leaderboard.slice(3).map((entry) => (
                <tr key={entry.rank} className="hover:bg-purple-50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-bold text-gray-700 text-lg">#{entry.rank}</span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-800">{entry.user?.name || 'User'}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{entry.user?.department || 'N/A'}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-yellow-500" />
                      <span className="font-bold text-purple-600">{entry.totalPoints}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-700">Level {entry.level}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${RANK_COLORS[entry.rank] || RANK_COLORS.Bronze}`}>
                      {entry.rank}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {leaderboard.length === 0 && (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No leaderboard data available yet</p>
          </div>
        )}
      </div>
    </div>
  );
}