import { useEffect, useState } from 'react';
import { useStore } from './store';
import { CityGenerator } from './engine/cityGenerator';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { currentCity, setCurrentCity, setSavedCities } = useStore();
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    loadSavedCities();
  }, []);

  const loadSavedCities = async () => {
    if (window.electron) {
      const cities = await window.electron.loadCities();
      setSavedCities(cities);
    }
  };

  const generateNewCity = async () => {
    setIsGenerating(true);
    // Simulate generation time for better UX
    await new Promise(resolve => setTimeout(resolve, 1000));

    const generator = new CityGenerator();
    const city = generator.generateCity();
    setCurrentCity(city);
    setIsGenerating(false);
  };

  const saveCurrentCity = async () => {
    if (currentCity && window.electron) {
      await window.electron.saveCity(currentCity);
      await loadSavedCities();
    }
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--bg-primary)'
    }}>
      <TitleBar />

      <div style={{
        display: 'flex',
        flex: 1,
        overflow: 'hidden'
      }}>
        <Sidebar
          onGenerateNew={generateNewCity}
          onSave={saveCurrentCity}
          isGenerating={isGenerating}
        />

        <main style={{
          flex: 1,
          overflow: 'hidden',
          position: 'relative'
        }}>
          <AnimatePresence mode="wait">
            {currentCity ? (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ width: '100%', height: '100%' }}
              >
                <Dashboard city={currentCity} />
              </motion.div>
            ) : (
              <motion.div
                key="welcome"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                style={{ width: '100%', height: '100%' }}
              >
                <WelcomeScreen
                  onGenerateNew={generateNewCity}
                  isGenerating={isGenerating}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
