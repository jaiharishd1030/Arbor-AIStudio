
import React, { useState } from 'react';
import { Home, ShoppingBag, MessageCircle, Award, User } from 'lucide-react';
import DashboardScreen from './DashboardScreen';
import MarketplaceScreen from './MarketplaceScreen';
import CommunityScreen from './CommunityScreen';
import RewardsScreen from './RewardsScreen';
import ProfileScreen from './ProfileScreen';
import GrowGuideScreen from './GrowGuideScreen';
import CropTrackerScreen from './CropTrackerScreen';
import DiseaseDetectionScreen from './DiseaseDetectionScreen';
import TabButton from './TabButton';

type SubScreen = 'grow-guide' | 'crop-tracker' | 'disease-detection' | null;

export default function MainApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubScreen, setActiveSubScreen] = useState<SubScreen>(null);

  const renderContent = () => {
    if (activeSubScreen === 'grow-guide') return <GrowGuideScreen onBack={() => setActiveSubScreen(null)} />;
    if (activeSubScreen === 'crop-tracker') return <CropTrackerScreen onBack={() => setActiveSubScreen(null)} />;
    if (activeSubScreen === 'disease-detection') return <DiseaseDetectionScreen onBack={() => setActiveSubScreen(null)} />;

    switch (activeTab) {
      case 'home': return <DashboardScreen onNavigate={setActiveSubScreen} />;
      case 'marketplace': return <MarketplaceScreen />;
      case 'community': return <CommunityScreen />;
      case 'rewards': return <RewardsScreen />;
      case 'profile': return <ProfileScreen />;
      default: return <DashboardScreen onNavigate={setActiveSubScreen} />;
    }
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-y-auto pb-20">
        {renderContent()}
      </div>
      
      {!activeSubScreen && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-green-100 flex justify-around py-3 shadow-lg">
          <TabButton icon={Home} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
          <TabButton icon={ShoppingBag} label="Market" active={activeTab === 'marketplace'} onClick={() => setActiveTab('marketplace')} />
          <TabButton icon={MessageCircle} label="Forum" active={activeTab === 'community'} onClick={() => setActiveTab('community')} />
          <TabButton icon={Award} label="Rewards" active={activeTab === 'rewards'} onClick={() => setActiveTab('rewards')} />
          <TabButton icon={User} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
        </div>
      )}
    </div>
  );
}
