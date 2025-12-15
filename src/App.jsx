import React, { useState, useEffect } from 'react'
import { observer } from 'mobx-react-lite'
import { StoreProvider } from './providers/StoreProvider'
import { AuthProvider, useAuth } from './providers/AuthProvider'
import { DeclarationProvider } from './providers/DeclarationProvider'
import Login from './components/Login'
import Inscription from './components/Inscription'
import Accueil from './components/Accueil'
import AccueilPublic from './components/AccueilPublic'
import DeclarationForm from './components/DeclarationForm'
import VisualisationDeclaration from './components/VisualisationDeclaration'
import ConfirmationSoumission from './components/ConfirmationSoumission'
import Header from './components/Header'
import Footer from './components/Footer'

const AppContent = observer(() => {
  const authViewModel = useAuth()
  const user = authViewModel.user
  const [currentPage, setCurrentPage] = useState(user ? 'accueil' : 'accueil-public')
  const [currentDeclarationId, setCurrentDeclarationId] = useState(null)
  const [currentDeclaration, setCurrentDeclaration] = useState(null) // Stocker la déclaration complète
  const [showInscription, setShowInscription] = useState(false)
  const [showConfirmationSoumission, setShowConfirmationSoumission] = useState(false)

  // Rediriger vers l'accueil quand l'utilisateur se connecte
  useEffect(() => {
    if (user && (currentPage === 'login' || currentPage === 'accueil-public')) {
      setCurrentPage('accueil')
    }
  }, [user])

  const handleAjouterDeclaration = (declarationId = null) => {
    setCurrentDeclarationId(declarationId)
    setCurrentPage('formulaire')
  }

  const handleConsulterDeclaration = (declarationId) => {
    setCurrentDeclarationId(declarationId)
    setCurrentPage('visualisation')
  }

  const handleRetourAccueil = () => {
    setCurrentPage('accueil')
    setCurrentDeclarationId(null)
    setCurrentDeclaration(null)
    setShowConfirmationSoumission(false)
  }

  const handleSoumissionReussie = (declarationId, declaration = null) => {
    setCurrentDeclarationId(declarationId)
    setCurrentDeclaration(declaration) // Stocker la déclaration si fournie
    setShowConfirmationSoumission(true)
    setCurrentPage('confirmation')
  }

  const handleInscriptionSuccess = () => {
    setShowInscription(false)
    setCurrentPage('accueil')
  }

  if (!user) {
    if (showInscription) {
      return <Inscription onInscriptionSuccess={handleInscriptionSuccess} />
    }
    if (currentPage === 'login') {
      return <Login onShowInscription={() => setShowInscription(true)} />
    }
    return <AccueilPublic onShowLogin={() => setCurrentPage('login')} onShowInscription={() => setShowInscription(true)} />
  }

  return (
    <div className="app-wrapper">
      <Header onAccueil={handleRetourAccueil} />
      {currentPage === 'accueil' && (
        <Accueil 
          key="accueil" 
          onAjouterDeclaration={handleAjouterDeclaration}
          onConsulterDeclaration={handleConsulterDeclaration}
        />
      )}
      {currentPage === 'formulaire' && (
        <DeclarationForm
          key={currentDeclarationId || 'new'}
          declarationId={currentDeclarationId}
          onAnnuler={handleRetourAccueil}
          onSauvegarder={handleSoumissionReussie}
        />
      )}
      {currentPage === 'confirmation' && showConfirmationSoumission && (
        <ConfirmationSoumission
          key={currentDeclarationId}
          declarationId={currentDeclarationId}
          declaration={currentDeclaration}
          onRetourAccueil={handleRetourAccueil}
        />
      )}
      {currentPage === 'visualisation' && (
        <VisualisationDeclaration
          key={currentDeclarationId}
          declarationId={currentDeclarationId}
          onRetour={handleRetourAccueil}
        />
      )}
      <Footer />
    </div>
  )
})

function App() {
  return (
    <StoreProvider>
      <AuthProvider>
        <DeclarationProvider>
          <AppContent />
        </DeclarationProvider>
      </AuthProvider>
    </StoreProvider>
  )
}

export default App

