import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StepTabs from './components/StepTabs';
import Step1Topic from './pages/Step1Topic';
import Step2Draft from './pages/Step2Draft';
import Step3Check from './pages/Step3Check';
import Step4Dashboard from './pages/Step4Dashboard';
import SettingsModal from './components/SettingsModal';
import './index.css';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLargeFont, setIsLargeFont] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // Shared state between steps
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [draftContent, setDraftContent] = useState('');

  // Apply theme class to body based on font size setting
  useEffect(() => {
    if (isLargeFont) {
      document.body.classList.add('theme-large');
    } else {
      document.body.classList.remove('theme-large');
    }
  }, [isLargeFont]);

  const goToNextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleTopicSelect = (topic) => {
    setSelectedTopic(topic);
    goToNextStep();
  };

  return (
    <div className="container">
      <Header 
        isLargeFont={isLargeFont} 
        setIsLargeFont={setIsLargeFont} 
        onOpenSettings={() => setShowSettings(true)}
      />
      
      <StepTabs currentStep={currentStep} setCurrentStep={setCurrentStep} />
      
      <main>
        {currentStep === 1 && (
          <Step1Topic onTopicSelect={handleTopicSelect} />
        )}
        
        {currentStep === 2 && (
          <Step2Draft 
            selectedTopic={selectedTopic} 
            draftContent={draftContent}
            setDraftContent={setDraftContent}
            onNext={goToNextStep} 
          />
        )}
        
        {currentStep === 3 && (
          <Step3Check 
            selectedTopic={selectedTopic}
            draftContent={draftContent}
            onNext={goToNextStep}
          />
        )}
        
        {currentStep === 4 && (
          <Step4Dashboard />
        )}
      </main>

      {showSettings && (
        <SettingsModal onClose={() => setShowSettings(false)} />
      )}
    </div>
  );
}

export default App;
