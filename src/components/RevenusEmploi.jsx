import React from 'react'
import HelpIcon from './HelpIcon'

function RevenusEmploi({ formData, handleChange }) {
  return (
    <div className="section">
      <h2 className="section-title">Revenus d'Emploi</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="revenusEmploi">
            Revenus d'emploi ($)
            <HelpIcon text="Montant total de vos revenus d'emploi pour l'année fiscale. Vous pouvez trouver cette information sur votre relevé T4." />
          </label>
          <input
            type="number"
            id="revenusEmploi"
            name="revenusEmploi"
            value={formData.revenusEmploi}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="impotRetenu">
            Impôt retenu à la source ($)
            <HelpIcon text="Montant total d'impôt retenu sur vos chèques de paie pendant l'année. Cette information se trouve également sur votre relevé T4." />
          </label>
          <input
            type="number"
            id="impotRetenu"
            name="impotRetenu"
            value={formData.impotRetenu}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
      </div>
    </div>
  )
}

export default RevenusEmploi

