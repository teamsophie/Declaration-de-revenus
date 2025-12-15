import React from 'react'
import HelpIcon from './HelpIcon'

function InformationsPersonnelles({ formData, handleChange, readOnly }) {
  return (
    <div className="section">
      <h2 className="section-title">Identité du Contribuable</h2>
      
      <div className="info-note">
        <p>Les informations suivantes sont figées après l'inscription et ne peuvent pas être modifiées :</p>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="prenom">Prénom *</label>
          <input
            type="text"
            id="prenom"
            name="prenom"
            value={formData.prenom || ''}
            onChange={handleChange}
            disabled={readOnly}
            readOnly={readOnly}
            className={readOnly ? 'readonly-field' : ''}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="nom">Nom *</label>
          <input
            type="text"
            id="nom"
            name="nom"
            value={formData.nom || ''}
            onChange={handleChange}
            disabled={readOnly}
            readOnly={readOnly}
            className={readOnly ? 'readonly-field' : ''}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="nas">
            Numéro d'assurance sociale *
            <HelpIcon text="Votre numéro d'assurance sociale (NAS) à 9 chiffres. Format : XXX XXX XXX" />
          </label>
          <input
            type="text"
            id="nas"
            name="nas"
            value={formData.nas || ''}
            onChange={handleChange}
            placeholder="XXX XXX XXX"
            disabled={readOnly}
            readOnly={readOnly}
            className={readOnly ? 'readonly-field' : ''}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="dateNaissance">Date de naissance *</label>
          <input
            type="date"
            id="dateNaissance"
            name="dateNaissance"
            value={(() => {
              // Formater la date directement ici si elle est au format ISO
              let dateValue = formData.dateNaissance || ''
              if (dateValue && typeof dateValue === 'string' && dateValue.includes('T')) {
                // Extraire YYYY-MM-DD du format ISO
                dateValue = dateValue.substring(0, 10)
              }
              return dateValue
            })()}
            onChange={handleChange}
            disabled={readOnly}
            readOnly={readOnly}
            className={readOnly ? 'readonly-field' : ''}
            required
          />
        </div>
      </div>

      <div className="info-note">
        <p>Les informations suivantes peuvent être modifiées :</p>
      </div>

      <div className="form-group">
        <label htmlFor="adresse">Adresse *</label>
        <input
          type="text"
          id="adresse"
          name="adresse"
          value={formData.adresse}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="ville">Ville *</label>
          <input
            type="text"
            id="ville"
            name="ville"
            value={formData.ville}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="codePostal">Code postal *</label>
          <input
            type="text"
            id="codePostal"
            name="codePostal"
            value={formData.codePostal}
            onChange={handleChange}
            placeholder="A1A 1A1"
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="telephone">Téléphone</label>
          <input
            type="tel"
            id="telephone"
            name="telephone"
            value={formData.telephone || ''}
            onChange={handleChange}
            placeholder="(123) 456-7890"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="courriel">Courriel *</label>
          <input
            type="email"
            id="courriel"
            name="courriel"
            value={formData.courriel || ''}
            onChange={handleChange}
            placeholder="exemple@email.com"
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="citoyennete">Citoyenneté *</label>
        <select
          id="citoyennete"
          name="citoyennete"
          value={formData.citoyennete || ''}
          onChange={handleChange}
          required
        >
          <option value="">Sélectionner</option>
          <option value="canadienne">Canadienne</option>
          <option value="residente-permanente">Résidente permanente</option>
          <option value="autre">Autre</option>
        </select>
      </div>
    </div>
  )
}

export default InformationsPersonnelles

