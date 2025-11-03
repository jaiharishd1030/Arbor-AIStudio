
export interface Plant {
  id: number;
  name: string;
  image: string;
  soil: string;
  water: string;
  sunlight: string;
  season: string;
}

export interface Crop {
  id: number;
  name: string;
  image: string;
  stage: string;
  progress: number;
  nextAction: string;
}

export interface MarketItem {
  id: number;
  name: string;
  type: 'Swap' | 'Sale';
  seller: string;
  distance: string;
  price: string | null;
  image: string;
}

export interface Post {
  id: number;
  user: string;
  avatar: string;
  text: string;
  likes: number;
  comments: number;
}

export interface Badge {
  id: number;
  name: string;
  icon: string;
  progress: number;
  earned: boolean;
}

export interface DiseaseDetectionResult {
  diseaseName: string;
  confidence: number;
  description: string;
  treatment: string;
}
