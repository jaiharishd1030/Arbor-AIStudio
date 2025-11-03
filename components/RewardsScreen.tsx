
import React from 'react';
import { MOCK_BADGES } from '../data/mockData';

export default function RewardsScreen() {
  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-green-800 mb-4">Rewards</h2>

      <div className="bg-gradient-to-r from-amber-400 to-orange-400 p-6 rounded-2xl text-white shadow-lg mb-6">
        <div className="text-sm opacity-90 mb-1">Your Points</div>
        <div className="text-4xl font-bold">2,450 🌟</div>
      </div>

      <h3 className="font-semibold text-gray-800 mb-4">Your Badges</h3>

      <div className="space-y-3">
        {MOCK_BADGES.map(badge => (
          <div key={badge.id} className={`p-4 rounded-xl shadow-md ${badge.earned ? 'bg-gradient-to-r from-green-400 to-emerald-400' : 'bg-white'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{badge.icon}</span>
                <div>
                  <div className={`font-semibold ${badge.earned ? 'text-white' : 'text-gray-800'}`}>
                    {badge.name}
                  </div>
                  <div className={`text-xs ${badge.earned ? 'text-green-100' : 'text-gray-500'}`}>
                    {badge.earned ? 'Earned!' : `${badge.progress}% complete`}
                  </div>
                </div>
              </div>
              {badge.earned && (
                <div className="bg-white bg-opacity-30 text-white px-3 py-1 rounded-full text-xs font-medium">
                  ✓ Unlocked
                </div>
              )}
            </div>
            {!badge.earned && (
              <div className="bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: `${badge.progress}%` }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 mt-6">
        <div className="text-center">
          <div className="text-2xl mb-2">🏆</div>
          <div className="font-semibold text-amber-900 text-sm mb-1">Next Milestone</div>
          <div className="text-xs text-amber-700">Reach 3,000 points to unlock Master Gardener badge!</div>
        </div>
      </div>
    </div>
  );
}
