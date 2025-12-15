import React from 'react'

function ProgressIndicator({ currentStep, totalSteps = 5 }) {
  const steps = [
    { number: 1, label: 'Informations personnelles' },
    { number: 2, label: 'Revenus d\'emploi' },
    { number: 3, label: 'Autres revenus' },
    { number: 4, label: 'Déductions' },
    { number: 5, label: 'Pièces justificatives' }
  ]

  return (
    <div className="progress-indicator">
      <div className="progress-header">
        <h3>Progression de votre déclaration</h3>
        <span className="progress-text">Étape {currentStep} sur {totalSteps}</span>
      </div>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="progress-steps">
        {steps.map((step) => (
          <div 
            key={step.number} 
            className={`progress-step ${step.number <= currentStep ? 'active' : ''} ${step.number === currentStep ? 'current' : ''}`}
          >
            <div className="step-number">{step.number}</div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProgressIndicator

