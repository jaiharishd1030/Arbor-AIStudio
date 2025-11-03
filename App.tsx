
import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import LoginScreen from './components/LoginScreen';
import MainApp from './components/MainApp';
import { MOCK_CROPS } from './data/mockData';
import { type Crop } from './types';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [activeCrops] = useState<Crop[]>(MOCK_CROPS);

  const login = (name: string) => {
    setUserName(name);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setUserName('');
    setIsLoggedIn(false);
  };

  const value = { userName, activeCrops, login, logout };

  return (
    <AppProvider value={value}>
      <div className="max-w-md mx-auto bg-gradient-to-b from-green-50 to-amber-50 min-h-screen">
        {!isLoggedIn ? <LoginScreen /> : <MainApp />}
      </div>
    </AppProvider>
  );
}
