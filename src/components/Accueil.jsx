import React, { useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useAuth } from '../providers/AuthProvider'
import { useDeclarations } from '../providers/DeclarationProvider'
import ListeDeclarations from './ListeDeclarations'
import HistoriqueAvis from './HistoriqueAvis'

const Accueil = observer(({ onAjouterDeclaration, onConsulterDeclaration }) => {
  const authViewModel = useAuth()
  const user = authViewModel.user
  const declarationViewModel = useDeclarations()
  const declarations = declarationViewModel.declarations
  const avisCotisation = declarationViewModel.avisCotisation
  
  // Filtrer les déclarations pour l'utilisateur actuel directement
  const userDeclarations = useMemo(() => {
    if (!user?.id) return []
    const filtered = declarations.filter(decl => {
      // Comparer en convertissant en string pour éviter les problèmes de type
      return String(decl.userId) === String(user.id)
    })
    console.log('Accueil: Déclarations filtrées', {
      userId: user.id,
      totalDeclarations: declarations.length,
      filteredCount: filtered.length,
      allDeclarations: declarations.map(d => ({ id: d.id, userId: d.userId, statut: d.statut }))
    })
    return filtered
  }, [declarations, user?.id])
  
  // Filtrer les avis pour l'utilisateur actuel
  const userAvis = useMemo(() => {
    if (!user?.id) return []
    const userDeclarationIds = userDeclarations.map(d => d.id)
    return avisCotisation.filter(avis => userDeclarationIds.includes(avis.declarationId))
  }, [avisCotisation, userDeclarations, user?.id])
  

  return (
    <div className="container">
      <div className="accueil-header">
        <div className="welcome-message">
          <h1>Bienvenue, {user?.prenom || 'Utilisateur'} !</h1>
          <p className="welcome-subtitle">Gérez vos déclarations de revenus et consultez vos avis de cotisation</p>
        </div>
      </div>

      <div className="accueil-actions">
        <button onClick={onAjouterDeclaration} className="btn-primary btn-add-declaration">
          <span className="btn-icon">📝</span>
          <span>Nouvelle Déclaration</span>
        </button>
      </div>

      <div className="accueil-stats">
        <div className="stat-card stat-card-primary">
          <div className="stat-icon">📋</div>
          <h3>{userDeclarations.length}</h3>
          <p>Déclaration(s) enregistrée(s)</p>
        </div>
        <div className="stat-card stat-card-success">
          <div className="stat-icon">✅</div>
          <h3>{userAvis.length}</h3>
          <p>Avis de cotisation</p>
        </div>
        <div className="stat-card stat-card-info">
          <div className="stat-icon">📤</div>
          <h3>{userDeclarations.filter(d => d.statut === 'soumise').length}</h3>
          <p>Déclaration(s) soumise(s)</p>
        </div>
      </div>

      <div className="accueil-content">
        <div className="content-section">
          <h2>Mes Déclarations</h2>
          <ListeDeclarations 
            onModifier={onAjouterDeclaration} 
            onConsulter={onConsulterDeclaration}
          />
        </div>

        <div className="content-section">
          <h2>Historique des Avis de Cotisation</h2>
          <HistoriqueAvis />
        </div>
      </div>

      <div className="accueil-info">
        <div className="info-header">
          <h3>💡 Informations Importantes</h3>
        </div>
        <div className="info-grid">
          <div className="info-item-card">
            <div className="info-icon">📅</div>
            <div className="info-content">
              <strong>Date limite</strong>
              <p>30 avril de chaque année</p>
            </div>
          </div>
          <div className="info-item-card">
            <div className="info-icon">📋</div>
            <div className="info-content">
              <strong>Documents requis</strong>
              <p>Relevés T4, T5 et pièces justificatives</p>
            </div>
          </div>
          <div className="info-item-card">
            <div className="info-icon">💾</div>
            <div className="info-content">
              <strong>Sauvegarde automatique</strong>
              <p>Vos déclarations sont sauvegardées automatiquement</p>
            </div>
          </div>
          <div className="info-item-card">
            <div className="info-icon">📧</div>
            <div className="info-content">
              <strong>Avis de cotisation</strong>
              <p>Vous recevrez un avis après traitement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

export default Accueil

