
import React, { useState, useRef } from 'react';
import { Camera, Shield, Leaf, UploadCloud, Loader, AlertTriangle } from 'lucide-react';
import { analyzePlantImage } from '../services/geminiService';
import { type DiseaseDetectionResult } from '../types';

interface DiseaseDetectionScreenProps {
  onBack: () => void;
}

const DiseaseDetectionScreen: React.FC<DiseaseDetectionScreenProps> = ({ onBack }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseDetectionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleScan = async () => {
    if (!imageFile) return;
    setIsLoading(true);
    setError(null);
    setResult(null);
    try {
      const detectionResult = await analyzePlantImage(imageFile);
      setResult(detectionResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetState = () => {
    setImageFile(null);
    setPreviewUrl(null);
    setIsLoading(false);
    setError(null);
    setResult(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };
  
  const isHealthy = result?.diseaseName.toLowerCase() === 'healthy';

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
          <Loader className="mx-auto text-green-600 animate-spin mb-4" size={48} />
          <h3 className="text-lg font-semibold text-gray-800">Analyzing Plant...</h3>
          <p className="text-sm text-gray-600">Our AI is inspecting your plant. Please wait a moment.</p>
        </div>
      );
    }
    
    if (error) {
       return (
         <div className="text-center p-6 bg-red-50 border border-red-200 rounded-2xl shadow-lg">
            <AlertTriangle className="mx-auto text-red-500 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-red-800">Analysis Failed</h3>
            <p className="text-sm text-red-700 mb-4">{error}</p>
            <button
                onClick={resetState}
                className="w-full bg-red-500 text-white py-2 rounded-lg font-medium hover:bg-red-600"
            >
                Try Again
            </button>
        </div>
       )
    }

    if (result) {
      return (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl shadow-lg">
            {previewUrl && (
              <div className="p-4 rounded-lg mb-4">
                <img src={previewUrl} alt="Scanned plant" className="rounded-lg max-h-48 mx-auto" />
              </div>
            )}
            
            <div className={`${isHealthy ? 'bg-green-100 border-green-500 text-green-800' : 'bg-red-100 border-red-500 text-red-800'} border-l-4 p-4 rounded mb-4`}>
              <div className="flex items-center gap-2 mb-2">
                <Shield className={isHealthy ? 'text-green-600' : 'text-red-600'} size={20} />
                <span className="font-bold">Detected: {result.diseaseName}</span>
              </div>
              <div className={`text-sm ${isHealthy ? 'text-green-700' : 'text-red-700'}`}>Confidence: {result.confidence.toFixed(0)}%</div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <h4 className="font-semibold text-gray-800 mb-2">Description</h4>
              <p className="text-sm text-gray-700">{result.description}</p>
            </div>

            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                <Leaf size={18} />
                {isHealthy ? 'Care Tip' : 'Treatment Recommendation'}
              </h4>
              <p className="text-sm text-green-700">
                {result.treatment}
              </p>
            </div>
          </div>
          <button
            onClick={resetState}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium"
          >
            Scan Another Plant
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
        />
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full bg-gradient-to-br from-green-100 to-emerald-100 p-8 rounded-2xl text-center border-2 border-dashed border-green-300 hover:border-green-500 transition-colors"
        >
          {previewUrl ? 
            <img src={previewUrl} alt="Preview" className="rounded-lg max-h-40 mx-auto mb-4"/> : 
            <Camera className="mx-auto text-green-600 mb-4" size={64} />
          }
          <p className="text-gray-700 mb-6 font-medium">{previewUrl ? 'Tap to change photo' : 'Tap to upload a photo'}</p>
          <div className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-medium shadow-lg">
             <UploadCloud size={20}/>
             <span>{previewUrl ? 'Change Photo' : 'Upload Photo'}</span>
          </div>
        </button>

        {imageFile && (
            <button
              onClick={handleScan}
              className="w-full bg-green-600 text-white py-3 rounded-lg font-medium shadow-lg hover:bg-green-700 transition-colors"
            >
                Scan Plant
            </button>
        )}

        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex gap-3">
            <Shield className="text-blue-600 flex-shrink-0" size={20} />
            <div className="text-xs text-blue-800">
              <div className="font-semibold mb-1">Tips for best results:</div>
              <ul className="list-disc list-inside space-y-1">
                <li>Use clear, well-lit photos</li>
                <li>Focus on affected leaves</li>
                <li>Avoid shadows and blur</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  return (
    <div className="p-4">
      <button onClick={onBack} className="mb-4 text-green-600 font-medium">← Back to Dashboard</button>
      <h2 className="text-2xl font-bold text-green-800 mb-4">AI Disease Detection</h2>
      {renderContent()}
    </div>
  );
}

export default DiseaseDetectionScreen;
