import React, { useState, useEffect } from 'react'
import { useDeclarations } from '../providers/DeclarationProvider'

function VisualisationDeclaration({ declarationId, onRetour }) {
  const declarationViewModel = useDeclarations()
  const [declaration, setDeclaration] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDeclaration = async () => {
      if (declarationId) {
        setLoading(true)
        try {
          const numericId = typeof declarationId === 'number' ? declarationId : parseInt(declarationId)
          if (!isNaN(numericId)) {
            const decl = await declarationViewModel.getDeclaration(numericId)
            setDeclaration(decl)
          } else {
            setDeclaration(null)
          }
        } catch (error) {
          console.error('Erreur lors du chargement de la déclaration:', error)
          setDeclaration(null)
        } finally {
          setLoading(false)
        }
      } else {
        setDeclaration(null)
        setLoading(false)
      }
    }
    loadDeclaration()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [declarationId])

  if (loading) {
    return (
      <div className="container">
        <div className="form-container">
          <p>Chargement de la déclaration...</p>
        </div>
      </div>
    )
  }

  if (!declaration) {
    return (
      <div className="container">
        <div className="form-container">
          <p>Déclaration non trouvée</p>
          <button onClick={onRetour} className="btn-primary">
            Retour
          </button>
        </div>
      </div>
    )
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) {
        return 'N/A'
      }
      return date.toLocaleDateString('fr-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (e) {
      return 'N/A'
    }
  }

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(parseFloat(montant || 0))
  }

  const revenusTotal = parseFloat(declaration.revenusEmploi || 0) + 
                      parseFloat(declaration.revenusInvestissement || 0) + 
                      parseFloat(declaration.revenusAutres || 0)

  return (
    <div className="container">
      <div className="form-container">
        <div className="visualisation-header">
          <h1>Consultation de la déclaration</h1>
          <p className="declaration-status">
            <span className={`statut-badge statut-${declaration.statut}`}>
              {declaration.statut === 'brouillon' ? 'Brouillon' : 'Soumise'}
            </span>
            {declaration.etatTraitement && (
              <span className={`etat-badge etat-${declaration.etatTraitement}`}>
                {declaration.etatTraitement === 'en_revision' && 'En révision'}
                {declaration.etatTraitement === 'validee_automatiquement' && 'Validée automatiquement'}
                {declaration.etatTraitement === 'brouillon' && 'Brouillon'}
              </span>
            )}
          </p>
        </div>

        <div className="visualisation-content">
          <div className="section">
            <h2 className="section-title">Informations personnelles</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Prénom :</span>
                <span className="info-value">{declaration.prenom || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Nom :</span>
                <span className="info-value">{declaration.nom || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">NAS :</span>
                <span className="info-value">{declaration.nas || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Date de naissance :</span>
                <span className="info-value">{formatDate(declaration.dateNaissance)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Adresse :</span>
                <span className="info-value">{declaration.adresse || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Ville :</span>
                <span className="info-value">{declaration.ville || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Code postal :</span>
                <span className="info-value">{declaration.codePostal || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Téléphone :</span>
                <span className="info-value">{declaration.telephone || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Courriel :</span>
                <span className="info-value">{declaration.courriel || 'N/A'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Citoyenneté :</span>
                <span className="info-value">{declaration.citoyennete || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Revenus d'emploi</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Revenus d'emploi :</span>
                <span className="info-value">{formatMontant(declaration.revenusEmploi)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Impôt retenu à la source :</span>
                <span className="info-value">{formatMontant(declaration.impotRetenu)}</span>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Autres revenus</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Revenus d'investissement :</span>
                <span className="info-value">{formatMontant(declaration.revenusInvestissement)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Autres revenus :</span>
                <span className="info-value">{formatMontant(declaration.revenusAutres)}</span>
              </div>
              <div className="info-item highlight">
                <span className="info-label">Revenus totaux :</span>
                <span className="info-value">{formatMontant(revenusTotal)}</span>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Déductions et crédits</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Cotisations RPA :</span>
                <span className="info-value">{formatMontant(declaration.rpa)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Frais médicaux :</span>
                <span className="info-value">{formatMontant(declaration.fraisMedicaux)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Dons de bienfaisance :</span>
                <span className="info-value">{formatMontant(declaration.dons)}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Autres dépenses déductibles :</span>
                <span className="info-value">{formatMontant(declaration.autresDepenses)}</span>
              </div>
            </div>
          </div>

          <div className="section">
            <h2 className="section-title">Pièces justificatives</h2>
            {declaration.piecesJustificatives && declaration.piecesJustificatives.length > 0 ? (
              <div className="pieces-list">
                {declaration.piecesJustificatives.map((piece, index) => (
                  <div key={piece.id || index} className="piece-item">
                    <h4>Pièce #{index + 1}</h4>
                    <p><strong>Nom :</strong> {piece.nom || 'N/A'}</p>
                    <p><strong>Type :</strong> {piece.type || 'N/A'}</p>
                    <p><strong>Description :</strong> {piece.description || 'N/A'}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="empty-state-text">Aucune pièce justificative</p>
            )}
          </div>

          <div className="section">
            <h2 className="section-title">Informations de suivi</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Date de création :</span>
                <span className="info-value">{formatDate(declaration.dateCreation)}</span>
              </div>
              {declaration.dateModification && declaration.dateModification !== declaration.dateCreation && (
                <div className="info-item">
                  <span className="info-label">Date de modification :</span>
                  <span className="info-value">{formatDate(declaration.dateModification)}</span>
                </div>
              )}
              {declaration.dateSoumission && (
                <div className="info-item">
                  <span className="info-label">Date de soumission :</span>
                  <span className="info-value">{formatDate(declaration.dateSoumission)}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="visualisation-actions">
          <button onClick={onRetour} className="btn-primary">
            Retour à la liste
          </button>
        </div>
      </div>
    </div>
  )
}

export default VisualisationDeclaration

