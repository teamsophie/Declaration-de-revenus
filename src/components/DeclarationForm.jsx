import React, { useState, useEffect, useRef } from 'react'
import { useAuth } from '../providers/AuthProvider'
import { useDeclarations } from '../providers/DeclarationProvider'
import InformationsPersonnelles from './InformationsPersonnelles'
import RevenusEmploi from './RevenusEmploi'
import AutresRevenus from './AutresRevenus'
import Deductions from './Deductions'
import PiecesJustificatives from './PiecesJustificatives'
import ProgressIndicator from './ProgressIndicator'

function DeclarationForm({ declarationId, onAnnuler, onSauvegarder }) {
  // onSauvegarder est maintenant appelé après soumission réussie
  const authViewModel = useAuth()
  const user = authViewModel.user
  const declarationViewModel = useDeclarations()
  const getDeclaration = (id) => declarationViewModel.getDeclaration(id)
  const addDeclaration = (declaration) => declarationViewModel.addDeclaration(declaration)
  const updateDeclaration = (id, declaration) => declarationViewModel.updateDeclaration(id, declaration)
  const soumettreDeclaration = (idOrDeclaration) => declarationViewModel.soumettreDeclaration(idOrDeclaration)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const sectionRefs = {
    info: useRef(null),
    revenusEmploi: useRef(null),
    autresRevenus: useRef(null),
    deductions: useRef(null),
    pieces: useRef(null)
  }
  
  const [formData, setFormData] = useState({
    userId: user?.id || '',
    // Informations personnelles (figées)
    prenom: user?.prenom || '',
    nom: user?.nom || '',
    nas: user?.nas || '',
    dateNaissance: user?.dateNaissance || '',
    // Informations modifiables
    adresse: '',
    ville: '',
    codePostal: '',
    telephone: '',
    courriel: user?.courriel || '',
    citoyennete: '',
    
    // Revenus d'emploi
    revenusEmploi: '',
    impotRetenu: '',
    
    // Autres revenus
    revenusInvestissement: '',
    revenusAutres: '',
    
    // Déductions
    rpa: '',
    fraisMedicaux: '',
    dons: '',
    autresDepenses: '',
    
    // Pièces justificatives
    piecesJustificatives: [],
    
    statut: 'brouillon',
    etatTraitement: 'brouillon'
  })

  // Fonction pour formater une date au format YYYY-MM-DD pour input date
  const formatDateForInput = (dateValue) => {
    if (!dateValue) {
      return ''
    }
    
    // Si c'est une string, extraire directement la partie date du format ISO
    if (typeof dateValue === 'string') {
      // Format ISO: 2001-01-01T00:00:00 ou 2001-01-01T00:00:00Z
      const isoDateMatch = dateValue.match(/^(\d{4})-(\d{2})-(\d{2})/)
      if (isoDateMatch) {
        return `${isoDateMatch[1]}-${isoDateMatch[2]}-${isoDateMatch[3]}`
      }
      
      // Si c'est déjà au format YYYY-MM-DD, le retourner tel quel
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
        return dateValue
      }
    }
    
    try {
      let dateObj = null
      
      if (typeof dateValue === 'string') {
        dateObj = new Date(dateValue)
      } else if (dateValue instanceof Date) {
        dateObj = dateValue
      } else if (typeof dateValue === 'object' && dateValue !== null) {
        if (dateValue.year && dateValue.month && dateValue.day) {
          dateObj = new Date(dateValue.year, dateValue.month - 1, dateValue.day)
        } else {
          dateObj = new Date(dateValue)
        }
      } else if (typeof dateValue === 'number') {
        dateObj = new Date(dateValue)
      }
      
      if (dateObj && !isNaN(dateObj.getTime())) {
        const year = dateObj.getFullYear()
        const month = String(dateObj.getMonth() + 1).padStart(2, '0')
        const day = String(dateObj.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
      }
    } catch (e) {
      // Erreur silencieuse
    }
    
    return ''
  }

  // Fonction pour s'assurer que toutes les valeurs sont définies
  const ensureFormDataValues = (data) => {
    const result = {
      userId: data.userId || '',
      prenom: data.prenom || '',
      nom: data.nom || '',
      nas: data.nas || '',
      // Préserver la date formatée - ne pas utiliser || '' car une chaîne vide est valide
      dateNaissance: data.dateNaissance !== undefined && data.dateNaissance !== null ? data.dateNaissance : '',
      adresse: data.adresse || '',
      ville: data.ville || '',
      codePostal: data.codePostal || '',
      telephone: data.telephone || '',
      courriel: data.courriel || '',
      citoyennete: data.citoyennete || '',
      revenusEmploi: data.revenusEmploi ?? '',
      impotRetenu: data.impotRetenu ?? '',
      revenusInvestissement: data.revenusInvestissement ?? '',
      revenusAutres: data.revenusAutres ?? '',
      rpa: data.rpa ?? '',
      fraisMedicaux: data.fraisMedicaux ?? '',
      dons: data.dons ?? '',
      autresDepenses: data.autresDepenses ?? '',
      piecesJustificatives: data.piecesJustificatives || [],
      statut: data.statut || 'brouillon',
      etatTraitement: data.etatTraitement || 'brouillon'
    }
    return result
  }

  useEffect(() => {
    const loadDeclaration = async () => {
      if (declarationId) {
        const numericId = typeof declarationId === 'number' ? declarationId : parseInt(declarationId)
        if (!isNaN(numericId)) {
          const declaration = await getDeclaration(numericId)
        if (declaration) {
          // Formater la date de naissance pour l'input date (format YYYY-MM-DD)
          let formattedDateNaissance = ''
          if (declaration.dateNaissance) {
            try {
              let dateObj
              if (typeof declaration.dateNaissance === 'string') {
                dateObj = new Date(declaration.dateNaissance)
              } else {
                dateObj = declaration.dateNaissance
              }
              
              if (dateObj && !isNaN(dateObj.getTime())) {
                const year = dateObj.getFullYear()
                const month = String(dateObj.getMonth() + 1).padStart(2, '0')
                const day = String(dateObj.getDate()).padStart(2, '0')
                formattedDateNaissance = `${year}-${month}-${day}`
              }
            } catch (e) {
              // Erreur silencieuse
            }
          }
          
          // Formater aussi la date de naissance de la déclaration si elle existe
          const declarationDateFormatted = formatDateForInput(declaration.dateNaissance || user?.dateNaissance)
          
          setFormData(ensureFormDataValues({
            ...declaration,
            prenom: declaration.prenom || user?.prenom || '',
            nom: declaration.nom || user?.nom || '',
            nas: declaration.nas || user?.nas || '',
            dateNaissance: declarationDateFormatted,
            courriel: declaration.courriel || user?.courriel || ''
          }))
        }
        }
      } else {
        // Nouvelle déclaration - utiliser les infos de l'utilisateur
        if (user) {
          // Utiliser la date formatée si elle existe, sinon formater
          let formattedDateNaissance = user.dateNaissanceFormatted || formatDateForInput(user.dateNaissance)
          
          const formDataToSet = {
            userId: user.id || '',
            prenom: user.prenom || '',
            nom: user.nom || '',
            nas: user.nas || '',
            dateNaissance: formattedDateNaissance, // Utiliser directement la date formatée
            courriel: user.courriel || '',
            adresse: '',
            ville: '',
            codePostal: '',
            telephone: '',
            citoyennete: '',
            revenusEmploi: '',
            impotRetenu: '',
            revenusInvestissement: '',
            revenusAutres: '',
            rpa: '',
            fraisMedicaux: '',
            dons: '',
            autresDepenses: '',
            piecesJustificatives: [],
            statut: 'brouillon',
            etatTraitement: 'brouillon'
          }
          
          const finalFormData = ensureFormDataValues(formDataToSet)
          setFormData(finalFormData)
        }
      }
    }
    loadDeclaration()
  }, [declarationId, user])

  // Effet supplémentaire pour forcer la mise à jour de la date quand user change
  useEffect(() => {
    if (user && user.dateNaissance && !declarationId) {
      // Formater la date - extraire directement YYYY-MM-DD du format ISO
      let formattedDate = ''
      if (user.dateNaissanceFormatted) {
        formattedDate = user.dateNaissanceFormatted
      } else if (typeof user.dateNaissance === 'string') {
        // Si c'est une string ISO, extraire directement les 10 premiers caractères
        if (user.dateNaissance.includes('T')) {
          formattedDate = user.dateNaissance.substring(0, 10)
        } else if (user.dateNaissance.length >= 10) {
          formattedDate = user.dateNaissance.substring(0, 10)
        } else {
          formattedDate = formatDateForInput(user.dateNaissance)
        }
      } else {
        formattedDate = formatDateForInput(user.dateNaissance)
      }
      
      // Toujours mettre à jour si on a une date formatée valide
      if (formattedDate && formattedDate.length === 10) {
        setFormData(prev => {
          // Vérifier si la valeur actuelle est différente (même si c'est la même date mais format différemment)
          const currentDate = prev.dateNaissance
          const currentFormatted = currentDate && currentDate.includes('T') 
            ? currentDate.substring(0, 10) 
            : currentDate
          
          if (currentFormatted !== formattedDate) {
            return {
              ...prev,
              dateNaissance: formattedDate
            }
          }
          return prev
        })
      }
    }
  }, [user?.dateNaissance, user?.dateNaissanceFormatted, declarationId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: value
      }
      return ensureFormDataValues(updated)
    })
  }

  const handlePiecesChange = (pieces) => {
    setFormData(prev => ({
      ...prev,
      piecesJustificatives: pieces
    }))
  }

  const handleSauvegarder = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!user?.id) {
      alert('Erreur : Vous devez être connecté pour sauvegarder une déclaration')
      return
    }
    
    // Formater la date de naissance pour le backend
    let dateNaissanceFormatted = ''
    if (formData.dateNaissance) {
      // Si c'est déjà au format YYYY-MM-DD, le convertir en ISO
      if (typeof formData.dateNaissance === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(formData.dateNaissance)) {
        dateNaissanceFormatted = formData.dateNaissance + 'T00:00:00'
      } else if (formData.dateNaissance.includes('T')) {
        dateNaissanceFormatted = formData.dateNaissance
      } else {
        try {
          const date = new Date(formData.dateNaissance)
          dateNaissanceFormatted = date.toISOString()
        } catch (e) {
          dateNaissanceFormatted = user.dateNaissance || new Date().toISOString()
        }
      }
    } else {
      dateNaissanceFormatted = user.dateNaissance || new Date().toISOString()
    }
    
    const dataToSave = {
      userId: parseInt(user.id),
      prenom: formData.prenom || user.prenom || '',
      nom: formData.nom || user.nom || '',
      nas: formData.nas || user.nas || '',
      dateNaissance: dateNaissanceFormatted,
      adresse: formData.adresse || '',
      ville: formData.ville || '',
      codePostal: formData.codePostal || '',
      telephone: formData.telephone || '',
      courriel: formData.courriel || user?.courriel || '',
      citoyennete: formData.citoyennete || '',
      revenusEmploi: parseFloat(formData.revenusEmploi || 0) || 0,
      impotRetenu: parseFloat(formData.impotRetenu || 0) || 0,
      revenusInvestissement: parseFloat(formData.revenusInvestissement || 0) || 0,
      revenusAutres: parseFloat(formData.revenusAutres || 0) || 0,
      rpa: parseFloat(formData.rpa || 0) || 0,
      fraisMedicaux: parseFloat(formData.fraisMedicaux || 0) || 0,
      dons: parseFloat(formData.dons || 0) || 0,
      autresDepenses: parseFloat(formData.autresDepenses || 0) || 0,
      piecesJustificatives: formData.piecesJustificatives || []
    }
    
    try {
      let savedId = null
      let errorMessage = null
      
      // Vérifier si declarationId est valide (pas null, undefined, vide, ou 0)
      const hasValidId = declarationId && 
                         declarationId !== '' && 
                         declarationId !== '0' && 
                         declarationId !== 0
      
      if (hasValidId) {
        const numericId = typeof declarationId === 'number' ? declarationId : parseInt(declarationId)
        if (!isNaN(numericId) && numericId > 0) {
          const success = await updateDeclaration(numericId, dataToSave)
          if (success) {
            savedId = numericId
          } else {
            errorMessage = 'Erreur lors de la mise à jour de la déclaration'
          }
        } else {
          // ID invalide, créer une nouvelle déclaration à la place
          savedId = await addDeclaration(dataToSave)
          if (!savedId) {
            errorMessage = 'Erreur lors de la création de la déclaration'
          }
        }
      } else {
        // Nouvelle déclaration
        try {
          savedId = await addDeclaration(dataToSave)
          if (!savedId) {
            errorMessage = 'Erreur lors de la création de la déclaration. Vérifiez que tous les champs requis sont remplis.'
          }
        } catch (addError) {
          console.error('Erreur addDeclaration:', addError)
          errorMessage = addError.message || 'Erreur lors de la création de la déclaration'
        }
      }
      
      if (savedId) {
        setTimeout(() => {
          alert('Déclaration sauvegardée comme brouillon!')
          // Retourner à l'accueil après sauvegarde
          if (onAnnuler) {
            onAnnuler()
          }
        }, 100)
      } else {
        setTimeout(() => {
          alert(errorMessage || 'Erreur lors de la sauvegarde de la déclaration')
        }, 100)
      }
    } catch (error) {
      // Gérer les erreurs de manière silencieuse pour éviter les erreurs de message channel
      const errorMsg = error.response?.data?.message || error.response?.data?.Message || error.message || 'Erreur inconnue'
      console.error('Erreur lors de la sauvegarde:', error)
      // Utiliser setTimeout pour éviter les problèmes de message channel avec les extensions
      setTimeout(() => {
        alert('Erreur lors de la sauvegarde : ' + errorMsg)
      }, 100)
    }
  }

  const handleConfirmerSoumission = async () => {
    // S'assurer que toutes les propriétés nécessaires sont présentes avec des valeurs par défaut
    if (!user?.id) {
      alert('Erreur : Vous devez être connecté pour soumettre une déclaration')
      return
    }
    
    const dataToSave = {
      userId: parseInt(user.id), // S'assurer que c'est un nombre
      prenom: formData.prenom || user.prenom || '',
      nom: formData.nom || user.nom || '',
      nas: formData.nas || user.nas || '',
      dateNaissance: formData.dateNaissance || user.dateNaissance || new Date().toISOString(),
      adresse: formData.adresse || '',
      ville: formData.ville || '',
      codePostal: formData.codePostal || '',
      telephone: formData.telephone || '',
      courriel: formData.courriel || user?.courriel || '',
      citoyennete: formData.citoyennete || '',
      revenusEmploi: parseFloat(formData.revenusEmploi || 0),
      impotRetenu: parseFloat(formData.impotRetenu || 0),
      revenusInvestissement: parseFloat(formData.revenusInvestissement || 0),
      revenusAutres: parseFloat(formData.revenusAutres || 0),
      rpa: parseFloat(formData.rpa || 0),
      fraisMedicaux: parseFloat(formData.fraisMedicaux || 0),
      dons: parseFloat(formData.dons || 0),
      autresDepenses: parseFloat(formData.autresDepenses || 0),
      piecesJustificatives: formData.piecesJustificatives || []
    }
    
    try {
      let currentDeclarationId = declarationId ? parseInt(declarationId) : null
      let declarationIdToSubmit = currentDeclarationId
      
      // Si la déclaration n'existe pas encore ou n'a pas d'ID, la sauvegarder d'abord
      if (!currentDeclarationId || isNaN(currentDeclarationId)) {
        // Créer une nouvelle déclaration
        const savedId = await addDeclaration(dataToSave)
        if (!savedId) {
          alert('Erreur lors de la sauvegarde de la déclaration avant soumission')
          return
        }
        declarationIdToSubmit = savedId
      } else {
        // Vérifier si la déclaration existe avant de la mettre à jour
        const existing = await getDeclaration(currentDeclarationId)
        if (existing) {
          // La déclaration existe, la mettre à jour
          const updateSuccess = await updateDeclaration(currentDeclarationId, dataToSave)
          if (!updateSuccess) {
            // Si la mise à jour échoue, essayer de créer une nouvelle déclaration
            console.warn('La mise à jour a échoué, tentative de création d\'une nouvelle déclaration')
            const savedId = await addDeclaration(dataToSave)
            if (!savedId) {
              alert('Erreur lors de la sauvegarde de la déclaration avant soumission')
              return
            }
            declarationIdToSubmit = savedId
          } else {
            declarationIdToSubmit = currentDeclarationId
          }
        } else {
          // La déclaration n'existe pas, la créer
          const savedId = await addDeclaration(dataToSave)
          if (!savedId) {
            alert('Erreur lors de la sauvegarde de la déclaration avant soumission')
            return
          }
          declarationIdToSubmit = savedId
        }
      }
      
      // Maintenant soumettre la déclaration avec l'ID valide
      if (!declarationIdToSubmit || isNaN(declarationIdToSubmit)) {
        alert('Erreur : ID de déclaration invalide après sauvegarde')
        return
      }
      
      const result = await soumettreDeclaration(declarationIdToSubmit)
      
      if (result && result.success) {
        // Récupérer la déclaration complète après soumission
        const finalDeclaration = await getDeclaration(declarationIdToSubmit)
        
        setShowConfirmation(false)
        // Appeler onSauvegarder avec l'ID et la déclaration pour rediriger vers la page de confirmation
        if (onSauvegarder) {
          onSauvegarder(declarationIdToSubmit, finalDeclaration)
        }
      } else {
        const errorMessage = result?.message || 'Erreur inconnue lors de la soumission'
        alert('Erreur lors de la soumission : ' + errorMessage)
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error)
      alert('Erreur lors de la soumission : ' + (error.message || 'Erreur inconnue'))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setShowConfirmation(true)
  }

  const handleAnnulerConfirmation = () => {
    setShowConfirmation(false)
  }

  // Détecter l'étape actuelle basée sur le scroll
  useEffect(() => {
    if (showConfirmation) return // Ne pas gérer le scroll sur la page de confirmation
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200
      
      if (sectionRefs.pieces.current && scrollPosition >= sectionRefs.pieces.current.offsetTop) {
        setCurrentStep(5)
      } else if (sectionRefs.deductions.current && scrollPosition >= sectionRefs.deductions.current.offsetTop) {
        setCurrentStep(4)
      } else if (sectionRefs.autresRevenus.current && scrollPosition >= sectionRefs.autresRevenus.current.offsetTop) {
        setCurrentStep(3)
      } else if (sectionRefs.revenusEmploi.current && scrollPosition >= sectionRefs.revenusEmploi.current.offsetTop) {
        setCurrentStep(2)
      } else {
        setCurrentStep(1)
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll() // Appel initial
    return () => window.removeEventListener('scroll', handleScroll)
  }, [showConfirmation])

  if (showConfirmation) {
    return (
      <div className="container">
        <div className="form-container">
          <div className="confirmation-box">
            <h2>Confirmation de soumission</h2>
            <p>Avant de soumettre votre déclaration, veuillez confirmer que toutes les informations sont exactes :</p>
            
            <div className="confirmation-summary">
              <h3>Résumé de votre déclaration</h3>
              <p><strong>Nom :</strong> {formData.prenom} {formData.nom}</p>
              <p><strong>NAS :</strong> {formData.nas}</p>
              <p><strong>Revenus totaux :</strong> {
                new Intl.NumberFormat('fr-CA', { style: 'currency', currency: 'CAD' }).format(
                  parseFloat(formData.revenusEmploi || 0) + 
                  parseFloat(formData.revenusInvestissement || 0) + 
                  parseFloat(formData.revenusAutres || 0)
                )
              }</p>
              <p><strong>Pièces justificatives :</strong> {formData.piecesJustificatives?.length || 0}</p>
            </div>

            <div className="confirmation-actions">
              <button type="button" onClick={handleAnnulerConfirmation} className="btn-cancel">
                Retour pour modifier
              </button>
              <button type="button" onClick={handleConfirmerSoumission} className="submit-button">
                Je confirme, soumettre la déclaration
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <ProgressIndicator currentStep={currentStep} totalSteps={5} />
      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div ref={sectionRefs.info}>
            <InformationsPersonnelles 
              formData={formData} 
              handleChange={handleChange}
              readOnly={true}
            />
          </div>
          
          <div ref={sectionRefs.revenusEmploi}>
            <RevenusEmploi 
              formData={formData} 
              handleChange={handleChange} 
            />
          </div>
          
          <div ref={sectionRefs.autresRevenus}>
            <AutresRevenus 
              formData={formData} 
              handleChange={handleChange} 
            />
          </div>
          
          <div ref={sectionRefs.deductions}>
            <Deductions 
              formData={formData} 
              handleChange={handleChange} 
            />
          </div>

          <div ref={sectionRefs.pieces}>
            <PiecesJustificatives
              piecesJustificatives={formData.piecesJustificatives || []}
              onChange={handlePiecesChange}
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleSauvegarder} className="btn-secondary">
              Sauvegarder comme brouillon
            </button>
            {onAnnuler && (
              <button type="button" onClick={onAnnuler} className="btn-cancel">
                Annuler
              </button>
            )}
            <button type="submit" className="submit-button">
              Soumettre la Déclaration
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default DeclarationForm
