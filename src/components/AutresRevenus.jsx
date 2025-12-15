import React from 'react'

function AutresRevenus({ formData, handleChange }) {
  return (
    <div className="section">
      <h2 className="section-title">Autres Revenus</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="revenusInvestissement">Revenus d'investissement ($)</label>
          <input
            type="number"
            id="revenusInvestissement"
            name="revenusInvestissement"
            value={formData.revenusInvestissement}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="revenusAutres">Autres revenus ($)</label>
          <input
            type="number"
            id="revenusAutres"
            name="revenusAutres"
            value={formData.revenusAutres}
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

export default AutresRevenus

