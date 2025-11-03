
import React from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { MOCK_POSTS } from '../data/mockData';

export default function CommunityScreen() {
  return (
    <div className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-green-800">Community Forum</h2>
        <button className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium">
          Ask GrowBot 🤖
        </button>
      </div>

      <div className="space-y-3">
        {MOCK_POSTS.map(post => (
          <div key={post.id} className="bg-white p-4 rounded-xl shadow-md">
            <div className="flex items-center gap-3 mb-3">
              <div className="text-2xl">{post.avatar}</div>
              <div>
                <div className="font-semibold text-gray-800 text-sm">{post.user}</div>
                <div className="text-xs text-gray-500">2 hours ago</div>
              </div>
            </div>
            <p className="text-gray-700 text-sm mb-3">{post.text}</p>
            <div className="flex gap-4 text-sm text-gray-500">
              <button className="flex items-center gap-1 hover:text-red-500">
                <Heart size={16} />
                <span>{post.likes}</span>
              </button>
              <button className="flex items-center gap-1 hover:text-green-600">
                <MessageCircle size={16} />
                <span>{post.comments}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
