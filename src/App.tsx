import { useState } from 'react';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import ProfileScreen from './components/ProfileScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState<'login' | 'home' | 'profile'>('login');

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-md mx-auto bg-white shadow-2xl relative">
        {currentScreen === 'login' && <LoginScreen />}
        {currentScreen === 'home' && <HomeScreen />}
        {currentScreen === 'profile' && <ProfileScreen />}

        <div className="absolute top-4 right-4 flex gap-2 z-50">
          <button
            onClick={() => setCurrentScreen('login')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'login'
                ? 'bg-yellow-400 text-white shadow-md'
                : 'bg-white/90 text-gray-700 border border-gray-200'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setCurrentScreen('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'home'
                ? 'bg-yellow-400 text-white shadow-md'
                : 'bg-white/90 text-gray-700 border border-gray-200'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentScreen('profile')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              currentScreen === 'profile'
                ? 'bg-yellow-400 text-white shadow-md'
                : 'bg-white/90 text-gray-700 border border-gray-200'
            }`}
          >
            Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
