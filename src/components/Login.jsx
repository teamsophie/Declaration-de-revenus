import React, { useState } from 'react'
import { useAuth } from '../providers/AuthProvider'

function Login({ onShowInscription }) {
  const [courriel, setCourriel] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const authViewModel = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!courriel || !password) {
      setError('Veuillez remplir tous les champs')
      return
    }

    const result = await authViewModel.login(courriel, password)
    if (!result || !result.success) {
      setError(result?.message || 'Erreur lors de la connexion')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Connexion</h2>
        <p className="login-subtitle">Accédez à votre déclaration de revenus</p>
        
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="courriel">Adresse courriel</label>
            <input
              type="email"
              id="courriel"
              value={courriel}
              onChange={(e) => setCourriel(e.target.value)}
              placeholder="exemple@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              required
            />
          </div>

          <button type="submit" className="login-button">
            Se connecter
          </button>

          <div className="login-footer">
            <p>Pas encore de compte ?</p>
            <button type="button" onClick={onShowInscription} className="link-button">
              S'inscrire
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login

