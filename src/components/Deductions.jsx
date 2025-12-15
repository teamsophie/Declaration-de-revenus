import React from 'react'
import HelpIcon from './HelpIcon'

function Deductions({ formData, handleChange }) {
  return (
    <div className="section">
      <h2 className="section-title">Déductions et Crédits</h2>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="rpa">
            Cotisations RPA ($)
            <HelpIcon text="Cotisations versées à un Régime de pension agréé (RPA) ou à un Régime enregistré d'épargne-retraite (REER)." />
          </label>
          <input
            type="number"
            id="rpa"
            name="rpa"
            value={formData.rpa}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="fraisMedicaux">
            Frais médicaux ($)
            <HelpIcon text="Frais médicaux et dentaires payés pour vous, votre conjoint ou vos personnes à charge. Incluez les factures, ordonnances, etc." />
          </label>
          <input
            type="number"
            id="fraisMedicaux"
            name="fraisMedicaux"
            value={formData.fraisMedicaux}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="dons">Dons de bienfaisance ($)</label>
          <input
            type="number"
            id="dons"
            name="dons"
            value={formData.dons}
            onChange={handleChange}
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="autresDepenses">Autres dépenses déductibles ($)</label>
          <input
            type="number"
            id="autresDepenses"
            name="autresDepenses"
            value={formData.autresDepenses}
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

export default Deductions

