import React from 'react'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Revenu Québec</h4>
          <p>Service de déclaration de revenus en ligne</p>
          <p>Gratuit pour les revenus annuels inférieurs à 30 000 $</p>
        </div>

        <div className="footer-section">
          <h4>Liens utiles</h4>
          <ul>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Guide de déclaration</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Questions fréquentes</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Formulaires fiscaux</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Calculatrice fiscale</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <ul>
            <li>📞 Téléphone : 1-800-267-6299</li>
            <li>📧 Courriel : info@revenuquebec.ca</li>
            <li>🕐 Heures : Lun-Ven, 8h30 - 16h30</li>
            <li>📍 Adresse : 3800, rue de Marly, Québec (Québec) G1X 4A5</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Informations légales</h4>
          <ul>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Confidentialité</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Conditions d'utilisation</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Accessibilité</a></li>
            <li><a href="#" onClick={(e) => e.preventDefault()}>Mentions légales</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Revenu Québec. Tous droits réservés.</p>
        <p className="footer-disclaimer">
          Ce service est un prototype développé dans le cadre d'un projet académique.
        </p>
      </div>
    </footer>
  )
}

export default Footer

