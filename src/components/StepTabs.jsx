import React from 'react';

function StepTabs({ currentStep, setCurrentStep }) {
  const steps = [
    { id: 1, title: '1. 글감 발굴' },
    { id: 2, title: '2. 글 쓰기' },
    { id: 3, title: '3. 안전 검사' },
    { id: 4, title: '4. 성과 보기' }
  ];

  return (
    <div className="step-tabs">
      {steps.map(step => {
        let className = 'step-tab';
        if (currentStep === step.id) className += ' active';
        else if (currentStep > step.id) className += ' completed';

        return (
          <div 
            key={step.id} 
            className={className}
            onClick={() => setCurrentStep(step.id)}
          >
            {step.title}
          </div>
        );
      })}
    </div>
  );
}

export default StepTabs;
