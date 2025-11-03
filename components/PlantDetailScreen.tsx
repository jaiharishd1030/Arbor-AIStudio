
import React from 'react';
import { Sun, Droplet, Leaf, TrendingUp } from 'lucide-react';
import { type Plant } from '../types';

interface PlantDetailScreenProps {
  plant: Plant;
  onBack: () => void;
}

const PlantDetailScreen: React.FC<PlantDetailScreenProps> = ({ plant, onBack }) => {
  const tips: { [key: string]: string } = {
    'Tomato': 'Plant in well-drained soil with full sun exposure. Water deeply but infrequently.',
    'Basil': 'Pinch off flower buds to promote leaf growth. Harvest regularly.',
    'Aloe Vera': 'Allow soil to dry completely between waterings. Perfect for beginners!',
    'Mint': 'Mint spreads rapidly! Consider container growing. Keep soil moist.'
  };

  return (
    <div className="p-4">
      <button onClick={onBack} className="mb-4 text-green-600 font-medium flex items-center gap-1">
        ← Back to Guide
      </button>
      
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-8 text-center">
          <span className="text-8xl">{plant.image}</span>
          <h2 className="text-2xl font-bold text-white mt-4">{plant.name}</h2>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="bg-amber-100 p-2 rounded-lg">
              <Sun className="text-amber-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800">Sunlight</div>
              <div className="text-sm text-gray-600">{plant.sunlight}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Droplet className="text-blue-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800">Watering</div>
              <div className="text-sm text-gray-600">{plant.water}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-green-100 p-2 rounded-lg">
              <Leaf className="text-green-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800">Soil Type</div>
              <div className="text-sm text-gray-600">{plant.soil}</div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-lg">
              <TrendingUp className="text-purple-600" size={20} />
            </div>
            <div>
              <div className="font-semibold text-gray-800">Best Season</div>
              <div className="text-sm text-gray-600">{plant.season}</div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg mt-4">
            <div className="font-semibold text-green-800 mb-2">AI Growing Tips</div>
            <div className="text-sm text-green-700">
              🤖 {tips[plant.name] || 'Follow care instructions for best results.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlantDetailScreen;
