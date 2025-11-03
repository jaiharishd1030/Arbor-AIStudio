
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MOCK_CROPS } from '../data/mockData';

export default function ProfileScreen() {
  const { userName, logout } = useApp();
  const [activeTab, setActiveTab] = useState('crops');
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className="p-4">
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white shadow-lg mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-white text-green-600 w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
            {userName ? userName.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <h2 className="text-xl font-bold">{userName || 'User'}</h2>
            <p className="text-green-100 text-sm">Member</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-2 bg-white bg-opacity-20 rounded-lg p-3">
          <div className="text-center">
            <div className="text-2xl font-bold">12</div>
            <div className="text-xs opacity-90">Crops</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">45</div>
            <div className="text-xs opacity-90">Posts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">82</div>
            <div className="text-xs opacity-90">Eco Score</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-lg">
        <button
          onClick={() => setActiveTab('crops')}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${activeTab === 'crops' ? 'bg-white text-green-700 shadow' : 'text-gray-600'}`}
        >
          My Crops
        </button>
        <button
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${activeTab === 'posts' ? 'bg-white text-green-700 shadow' : 'text-gray-600'}`}
        >
          My Posts
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-2 rounded-md text-sm font-medium ${activeTab === 'settings' ? 'bg-white text-green-700 shadow' : 'text-gray-600'}`}
        >
          Settings
        </button>
      </div>

      {activeTab === 'crops' && (
        <div className="grid grid-cols-3 gap-3">
          {MOCK_CROPS.map(crop => (
            <div key={crop.id} className="bg-white p-3 rounded-xl shadow-md text-center">
              <div className="text-4xl mb-2">{crop.image}</div>
              <div className="text-xs text-gray-700 font-medium">{crop.name}</div>
              <div className="text-xs text-gray-500">{crop.stage}</div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'posts' && (
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <p className="text-gray-700 text-sm mb-2">Just harvested my first tomatoes! 🍅</p>
            <div className="text-xs text-gray-500">3 days ago · 34 likes</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <p className="text-gray-700 text-sm mb-2">Any tips for dealing with aphids?</p>
            <div className="text-xs text-gray-500">1 week ago · 18 likes</div>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="space-y-3">
          <div className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="font-semibold text-gray-800">Dark Mode</div>
                <div className="text-xs text-gray-500">Switch to dark theme</div>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`w-14 h-8 rounded-full transition-colors ${isDarkMode ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform ${isDarkMode ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>

            <div className="space-y-3">
              <button className="w-full text-left py-3 border-b border-gray-100">
                <div className="font-medium text-gray-800 text-sm">Notifications</div>
                <div className="text-xs text-gray-500">Manage your alerts</div>
              </button>
              <button className="w-full text-left py-3 border-b border-gray-100">
                <div className="font-medium text-gray-800 text-sm">Privacy</div>
                <div className="text-xs text-gray-500">Control your data</div>
              </button>
              <button className="w-full text-left py-3 border-b border-gray-100">
                <div className="font-medium text-gray-800 text-sm">Language</div>
                <div className="text-xs text-gray-500">English (Default)</div>
              </button>
              <button className="w-full text-left py-3">
                <div className="font-medium text-gray-800 text-sm">About Arbor</div>
                <div className="text-xs text-gray-500">Version 1.0.0</div>
              </button>
            </div>
          </div>

          <button 
            onClick={logout}
            className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-medium hover:bg-red-100"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
