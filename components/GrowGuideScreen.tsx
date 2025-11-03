
import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { MOCK_PLANTS } from '../data/mockData';
import PlantDetailScreen from './PlantDetailScreen';
import { type Plant } from '../types';

interface GrowGuideScreenProps {
  onBack: () => void;
}

const GrowGuideScreen: React.FC<GrowGuideScreenProps> = ({ onBack }) => {
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);

  if (selectedPlant) {
    return <PlantDetailScreen plant={selectedPlant} onBack={() => setSelectedPlant(null)} />;
  }

  return (
    <div className="p-4">
      <button onClick={onBack} className="mb-4 text-green-600 font-medium flex items-center gap-1">
        ← Back to Dashboard
      </button>
      
      <h2 className="text-2xl font-bold text-green-800 mb-4">Smart Grow Guide</h2>
      
      <div className="space-y-3">
        {MOCK_PLANTS.map(plant => (
          <button
            key={plant.id}
            onClick={() => setSelectedPlant(plant)}
            className="w-full bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-between text-left"
          >
            <div className="flex items-center gap-4">
              <span className="text-4xl">{plant.image}</span>
              <div>
                <div className="font-semibold text-gray-800">{plant.name}</div>
                <div className="text-xs text-gray-500">Tap to learn more</div>
              </div>
            </div>
            <ChevronRight className="text-gray-400" size={20} />
          </button>
        ))}
      </div>
    </div>
  );
}

export default GrowGuideScreen;
