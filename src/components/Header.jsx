import React from 'react'
import { observer } from 'mobx-react-lite'
import { useAuth } from '../providers/AuthProvider'

const Header = observer(({ onAccueil }) => {
  const authViewModel = useAuth()
  const user = authViewModel.user
  const logout = () => authViewModel.logout()

  return (
    <div className="header">
      <div className="header-content">
        <div className="header-logo" onClick={onAccueil} style={{ cursor: onAccueil ? 'pointer' : 'default' }}>
          <div className="logo-container">
            <div className="logo-icon">RQ</div>
            <div className="logo-text">
              <h1>Revenu Québec</h1>
              <p>Déclaration de revenus en ligne</p>
            </div>
          </div>
        </div>
        {user && (
          <div className="header-user">
            <span>Bienvenue, {user.prenom} {user.nom}</span>
            <button onClick={logout} className="logout-button">
              Déconnexion
            </button>
          </div>
        )}
      </div>
    </div>
  )
})

export default Header

