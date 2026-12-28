import React from 'react';
import useAppStore from './store/useAppStore';
import TopNav from './components/TopNav';
import HomeScreen from './stages/HomeScreen';
import WonderStage from './stages/WonderStage';
import StoryStage from './stages/StoryStage';
import SimulateStage from './stages/SimulateStage';
import PlayStage from './stages/PlayStage';
import ReflectStage, { CelebrationScreen } from './stages/ReflectStage';

export function App() {
  const { currentStage } = useAppStore();

  const renderStage = () => {
    switch (currentStage) {
      case 'home':
        return <HomeScreen />;
      case 'wonder':
        return <WonderStage />;
      case 'story':
        return <StoryStage />;
      case 'simulate':
        return <SimulateStage />;
      case 'play':
      case 'practice':
        return <PlayStage />;
      case 'reflect':
        return <ReflectStage />;
      case 'celebration':
        return <CelebrationScreen />;
      default:
        return <HomeScreen />;
    }
  };

  const showTopNav = currentStage !== 'home' && currentStage !== 'celebration';

  return (
    <div className="app-container h-full w-full flex flex-col relative overflow-hidden text-slate-100 select-none">
      {showTopNav && <TopNav />}

      <main className={`${showTopNav ? 'app-main' : ''} flex-1 flex flex-col min-h-0 w-full overflow-hidden relative z-10`}>
        {renderStage()}
      </main>
    </div>
  );
}

export default App;
