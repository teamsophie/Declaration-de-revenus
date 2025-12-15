import React from 'react'

function AccueilPublic({ onShowLogin, onShowInscription }) {
  return (
    <div className="accueil-public">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Déclaration de Revenus en Ligne</h1>
          <p className="hero-subtitle">Service gratuit de Revenu Québec</p>
          <p className="hero-description">
            Produisez votre déclaration de revenus en ligne de manière simple, sécurisée et gratuite. 
            Idéal pour les contribuables ayant des revenus annuels inférieurs à 30 000 $.
          </p>
          <div className="hero-actions">
            <button onClick={onShowInscription} className="btn-primary btn-large btn-hero-primary">
              <span className="btn-icon">✨</span>
              <span>Créer un compte</span>
            </button>
            <button onClick={onShowLogin} className="btn-secondary btn-large btn-hero-secondary">
              <span className="btn-icon">🔐</span>
              <span>Se connecter</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="features-section">
          <h2>Pourquoi utiliser notre service ?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Gratuit</h3>
              <p>Service entièrement gratuit pour les contribuables ayant des revenus annuels inférieurs à 30 000 $</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Sécurisé</h3>
              <p>Vos données sont protégées et sécurisées. Conformité avec les normes gouvernementales</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Rapide</h3>
              <p>Traitement automatisé pour une réponse rapide. Avis de cotisation généré automatiquement</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Accessible</h3>
              <p>Accédez à votre déclaration 24/7 depuis n'importe quel appareil</p>
            </div>
          </div>
        </div>

        <div className="how-it-works-section">
          <h2>Comment ça fonctionne ?</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Créez votre compte</h3>
              <p>Inscrivez-vous avec votre courriel, NAS, nom, prénom et date de naissance</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Remplissez votre déclaration</h3>
              <p>Complétez le formulaire en ligne avec vos revenus, déductions et pièces justificatives</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Sauvegardez ou soumettez</h3>
              <p>Sauvegardez en brouillon pour continuer plus tard, ou soumettez votre déclaration</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Recevez votre avis</h3>
              <p>Consultez et téléchargez votre avis de cotisation une fois le traitement terminé</p>
            </div>
          </div>
        </div>

        <div className="info-section">
          <h2>Informations importantes</h2>
          <div className="info-cards">
            <div className="info-card">
              <h3>📅 Date limite</h3>
              <p>La date limite de dépôt est le <strong>30 avril</strong> de chaque année</p>
            </div>
            <div className="info-card">
              <h3>📋 Documents nécessaires</h3>
              <p>Assurez-vous d'avoir vos relevés T4, T5 et autres documents fiscaux avant de commencer</p>
            </div>
            <div className="info-card">
              <h3>💾 Sauvegarde automatique</h3>
              <p>Vos déclarations sont sauvegardées automatiquement. Vous pouvez y revenir à tout moment</p>
            </div>
          </div>
        </div>

        <div className="cta-section">
          <h2>Prêt à commencer ?</h2>
          <p>Créez votre compte gratuitement et commencez votre déclaration de revenus en ligne</p>
          <button onClick={onShowInscription} className="btn-primary btn-large">
            Créer mon compte maintenant
          </button>
        </div>
      </div>
    </div>
  )
}

export default AccueilPublic

