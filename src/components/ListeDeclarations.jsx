import React, { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useAuth } from '../providers/AuthProvider'
import { useDeclarations } from '../providers/DeclarationProvider'

const ListeDeclarations = observer(({ onModifier, onConsulter }) => {
  const authViewModel = useAuth()
  const user = authViewModel.user
  const declarationViewModel = useDeclarations()
  const declarations = declarationViewModel.declarations
  
  // Filtrer les déclarations pour l'utilisateur actuel directement
  const userDeclarations = useMemo(() => {
    if (!user?.id) return []
    return declarations.filter(decl => decl.userId === user.id)
  }, [declarations, user?.id])

  const handleSupprimer = async (id, nom, prenom) => {
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer la déclaration de ${prenom} ${nom} ?`)) {
      await declarationViewModel.deleteDeclaration(id)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Date non disponible'
    
    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) {
        return 'Date invalide'
      }
      return date.toLocaleDateString('fr-CA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (e) {
      return 'Date invalide'
    }
  }

  if (userDeclarations.length === 0) {
    return (
      <div className="empty-state">
        <p>Aucune déclaration enregistrée pour le moment.</p>
        <p>Cliquez sur "Ajouter une Déclaration" pour commencer.</p>
      </div>
    )
  }

  return (
    <div className="liste-declarations">
      {userDeclarations.map(declaration => (
        <div key={declaration.id} className="declaration-card">
          <div className="declaration-info">
            <h4>{declaration.prenom} {declaration.nom}</h4>
            {declaration.nas && (
              <p className="declaration-nas">NAS: {declaration.nas}</p>
            )}
            <p className="declaration-date">
              Créée le: {formatDate(declaration.dateCreation)}
            </p>
            {declaration.dateModification && 
             declaration.dateModification !== declaration.dateCreation && (
              <p className="declaration-date">
                Modifiée le: {formatDate(declaration.dateModification)}
              </p>
            )}
            {declaration.statut && (
              <span className={`statut-badge statut-${declaration.statut}`}>
                {declaration.statut === 'brouillon' ? 'Brouillon' : 'Soumise'}
              </span>
            )}
            {declaration.etatTraitement && (
              <span className={`etat-badge etat-${declaration.etatTraitement}`}>
                {declaration.etatTraitement === 'en_revision' && 'En révision'}
                {declaration.etatTraitement === 'validee_automatiquement' && 'Validée automatiquement'}
                {declaration.etatTraitement === 'brouillon' && 'Brouillon'}
              </span>
            )}
          </div>
          <div className="declaration-actions">
            {declaration.statut === 'brouillon' && (
              <button
                onClick={() => onModifier(declaration.id)}
                className="btn-action btn-modifier"
              >
                Modifier
              </button>
            )}
            {declaration.statut === 'brouillon' && (
              <button
                onClick={() => handleSupprimer(declaration.id, declaration.nom, declaration.prenom)}
                className="btn-action btn-supprimer"
              >
                Supprimer
              </button>
            )}
            {declaration.statut === 'soumise' && (
              <button
                onClick={() => onConsulter && onConsulter(declaration.id)}
                className="btn-action btn-consulter"
              >
                Consulter
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
})

export default ListeDeclarations

