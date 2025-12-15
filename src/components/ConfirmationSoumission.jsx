import React, { useState, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { useDeclarations } from '../providers/DeclarationProvider'

const ConfirmationSoumission = observer(({ declarationId, declaration: declarationProp, onRetourAccueil }) => {
  const declarationViewModel = useDeclarations()
  const avisCotisation = declarationViewModel.avisCotisation
  const declarations = declarationViewModel.declarations
  const [declaration, setDeclaration] = useState(declarationProp)
  
  useEffect(() => {
    // Si on a déjà la déclaration en prop, ne pas recharger
    if (declarationProp) {
      setDeclaration(declarationProp)
      return
    }

    const loadDeclaration = async () => {
      if (declarationId) {
        const loaded = await declarationViewModel.getDeclaration(declarationId)
        if (loaded) {
          setDeclaration(loaded)
          return
        }
      }
      
      // Si toujours pas trouvée, chercher dans toutes les déclarations
      if (declarations.length > 0) {
        const found = declarations.find(d => d.id === declarationId)
        if (found) {
          setDeclaration(found)
          return
        }
        
        // Si toujours pas trouvée, utiliser la dernière déclaration soumise
        const soumises = declarations.filter(d => d.statut === 'soumise')
        if (soumises.length > 0) {
          const lastSoumise = soumises.sort((a, b) => 
            new Date(b.dateSoumission || 0) - new Date(a.dateSoumission || 0)
          )[0]
          setDeclaration(lastSoumise)
        }
      }
    }
    loadDeclaration()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [declarationId, declarationProp])
  
  const avis = declaration ? avisCotisation.find(a => a.declarationId === (declaration.id || declarationId)) : null

  // Debug: log pour comprendre le problème
  if (!declaration) {
    console.error('ConfirmationSoumission: Déclaration non trouvée', {
      declarationId,
      declarationProp,
      hasDeclarationProp: !!declarationProp,
      allDeclarations: getDeclaration ? 'getDeclaration available' : 'getDeclaration not available'
    })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('fr-CA', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatMontant = (montant) => {
    return new Intl.NumberFormat('fr-CA', {
      style: 'currency',
      currency: 'CAD'
    }).format(montant)
  }

  if (!declaration) {
    // Si la déclaration n'est pas trouvée, afficher un message d'erreur plus détaillé
    return (
      <div className="container">
        <div className="form-container">
          <div className="confirmation-success">
            <h2>Erreur : Déclaration non trouvée</h2>
            <p>La déclaration avec l'ID {declarationId} n'a pas pu être récupérée.</p>
            <p>Veuillez vérifier votre connexion et réessayer.</p>
            <button onClick={onRetourAccueil} className="btn-primary">
              Retour à l'accueil
            </button>
          </div>
        </div>
      </div>
    )
  }

  const revenusTotal = parseFloat(declaration.revenusEmploi || 0) + 
                      parseFloat(declaration.revenusInvestissement || 0) + 
                      parseFloat(declaration.revenusAutres || 0)

  return (
    <div className="container">
      <div className="form-container">
        <div className="confirmation-success">
          <div className="success-icon">✓</div>
          <h1>Déclaration soumise avec succès !</h1>
          <p className="success-message">
            Votre déclaration de revenus a été soumise avec succès le {formatDate(declaration.dateSoumission || new Date().toISOString())}
          </p>

          <div className="confirmation-details">
            <div className="detail-section">
              <h3>Informations de votre déclaration</h3>
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Nom complet :</span>
                  <span className="detail-value">{declaration.prenom} {declaration.nom}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">NAS :</span>
                  <span className="detail-value">{declaration.nas}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Revenus totaux :</span>
                  <span className="detail-value">{formatMontant(revenusTotal)}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">État de traitement :</span>
                  <span className={`detail-value etat-badge etat-${declaration.etatTraitement}`}>
                    {declaration.etatTraitement === 'en_revision' && 'En révision par un agent'}
                    {declaration.etatTraitement === 'validee_automatiquement' && 'Validée automatiquement'}
                    {declaration.etatTraitement === 'brouillon' && 'Brouillon'}
                  </span>
                </div>
              </div>
            </div>

            {avis && (
              <div className="detail-section">
                <h3>Avis de cotisation</h3>
                <div className="avis-preview">
                  <p><strong>Numéro de référence :</strong> {avis.numeroReference}</p>
                  <p><strong>Type :</strong> {avis.type === 'automatise' ? 'Avis automatisé' : 'Avis personnalisé'}</p>
                  {avis.montantAPayer > 0 && (
                    <p><strong>Montant à payer :</strong> {formatMontant(avis.montantAPayer)}</p>
                  )}
                  {avis.remboursement > 0 && (
                    <p><strong>Remboursement :</strong> {formatMontant(avis.remboursement)}</p>
                  )}
                </div>
              </div>
            )}

            <div className="next-steps">
              <h3>Prochaines étapes</h3>
              <ul>
                {declaration.etatTraitement === 'validee_automatiquement' ? (
                  <>
                    <li>✅ Votre déclaration a été validée automatiquement</li>
                    <li>📧 Vous recevrez un avis de cotisation par courriel sous peu</li>
                    <li>📥 Vous pouvez télécharger votre avis depuis votre espace personnel</li>
                  </>
                ) : (
                  <>
                    <li>⏳ Votre déclaration est en cours de révision par un agent</li>
                    <li>📧 Vous recevrez un avis de cotisation personnalisé par courriel</li>
                    <li>⏰ Le délai de traitement est généralement de 2 à 4 semaines</li>
                    <li>📥 Vous pourrez télécharger votre avis une fois le traitement terminé</li>
                  </>
                )}
              </ul>
            </div>

            <div className="info-box">
              <h4>💡 Informations importantes</h4>
              <ul>
                <li>Conservez une copie de cette confirmation pour vos dossiers</li>
                <li>Vous pouvez consulter l'état de votre déclaration à tout moment dans votre espace personnel</li>
                <li>En cas de questions, contactez Revenu Québec au 1-800-267-6299</li>
              </ul>
            </div>
          </div>

          <div className="confirmation-actions-final">
            <button onClick={onRetourAccueil} className="btn-primary btn-large">
              Retour à mon espace personnel
            </button>
          </div>
        </div>
      </div>
    </div>
  )
})

export default ConfirmationSoumission

