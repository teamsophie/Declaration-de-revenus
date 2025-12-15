import React, { useState } from 'react'
import { useAuth } from '../providers/AuthProvider'

function Inscription({ onInscriptionSuccess }) {
  const [formData, setFormData] = useState({
    courriel: '',
    nas: '',
    nom: '',
    prenom: '',
    dateNaissance: '',
    password: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')

  const authViewModel = useAuth()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const validateForm = () => {
    if (!formData.courriel || !formData.nas || !formData.nom || !formData.prenom || 
        !formData.dateNaissance || !formData.password) {
      return 'Veuillez remplir tous les champs obligatoires'
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.courriel)) {
      return 'Veuillez entrer une adresse courriel valide'
    }

    if (formData.nas.length !== 9 && formData.nas.replace(/\s/g, '').length !== 9) {
      return 'Le numéro d\'assurance sociale doit contenir 9 chiffres'
    }

    if (formData.password.length < 6) {
      return 'Le mot de passe doit contenir au moins 6 caractères'
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Les mots de passe ne correspondent pas'
    }

    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const validationError = validateForm()
    if (validationError) {
      setError(validationError)
      return
    }

    // Nettoyer le NAS (enlever les espaces)
    const nasCleaned = formData.nas.replace(/\s/g, '')

    const result = await authViewModel.register({
      courriel: formData.courriel,
      nas: nasCleaned,
      nom: formData.nom,
      prenom: formData.prenom,
      dateNaissance: formData.dateNaissance,
      password: formData.password,
      adresse: '',
      ville: '',
      codePostal: '',
      telephone: '',
      citoyennete: ''
    })

    if (result && result.success) {
      if (onInscriptionSuccess) {
        onInscriptionSuccess()
      }
    } else {
      setError(result?.message || 'Erreur lors de l\'inscription')
    }
  }

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Inscription</h2>
        <p className="login-subtitle">Créez votre compte pour accéder au service</p>
        
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          
          <div className="form-group">
            <label htmlFor="courriel">Adresse courriel *</label>
            <input
              type="email"
              id="courriel"
              name="courriel"
              value={formData.courriel}
              onChange={handleChange}
              placeholder="exemple@email.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="nas">Numéro d'assurance sociale *</label>
            <input
              type="text"
              id="nas"
              name="nas"
              value={formData.nas}
              onChange={handleChange}
              placeholder="123 456 789"
              maxLength="11"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prenom">Prénom *</label>
              <input
                type="text"
                id="prenom"
                name="prenom"
                value={formData.prenom}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="nom">Nom *</label>
              <input
                type="text"
                id="nom"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="dateNaissance">Date de naissance *</label>
            <input
              type="date"
              id="dateNaissance"
              name="dateNaissance"
              value={formData.dateNaissance}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Mot de passe *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 caractères"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmer le mot de passe *</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Créer mon compte
          </button>
        </form>
      </div>
    </div>
  )
}

export default Inscription

