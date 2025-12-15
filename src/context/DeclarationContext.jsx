import React, { createContext, useState, useContext, useEffect } from 'react'
import { declarationService } from '../services/declarationService'
import { useAuth } from './AuthContext'

const DeclarationContext = createContext(null)

export const DeclarationProvider = ({ children }) => {
  const { user } = useAuth()
  const [declarations, setDeclarations] = useState([])
  const [avisCotisation, setAvisCotisation] = useState([])
  const [loading, setLoading] = useState(false)

  // Charger les déclarations depuis l'API quand l'utilisateur est connecté
  useEffect(() => {
    if (user?.id) {
      loadDeclarations()
      loadAvisCotisations()
    } else {
      setDeclarations([])
      setAvisCotisation([])
    }
  }, [user?.id])

  const loadDeclarations = async () => {
    if (!user?.id) return
    setLoading(true)
    try {
      // S'assurer que userId est un nombre
      const userId = typeof user.id === 'number' ? user.id : parseInt(user.id)
      if (isNaN(userId)) {
        console.error('UserId invalide pour charger les déclarations:', user.id)
        setDeclarations([])
        return
      }
      
      const result = await declarationService.getDeclarations(userId)
      if (result.success) {
        setDeclarations(result.data || [])
      } else {
        console.error('Erreur lors du chargement des déclarations:', result.message)
        setDeclarations([])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des déclarations:', error)
      setDeclarations([])
    } finally {
      setLoading(false)
    }
  }

  const loadAvisCotisations = async () => {
    if (!user?.id) return
    try {
      const result = await declarationService.getAvisCotisations(user.id)
      if (result.success) {
        setAvisCotisation(result.data || [])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error)
    }
  }

  const addDeclaration = async (declaration) => {
    try {
      // S'assurer que userId est un nombre
      const userId = typeof declaration.userId === 'number' 
        ? declaration.userId 
        : parseInt(declaration.userId || user?.id)
      
      if (isNaN(userId)) {
        console.error('UserId invalide:', declaration.userId, user?.id)
        return null
      }
      
      // Nettoyer les données avant envoi
      const cleanDeclaration = {
        ...declaration,
        userId: userId,
        // S'assurer que tous les nombres sont valides
        revenusEmploi: parseFloat(declaration.revenusEmploi || 0) || 0,
        impotRetenu: parseFloat(declaration.impotRetenu || 0) || 0,
        revenusInvestissement: parseFloat(declaration.revenusInvestissement || 0) || 0,
        revenusAutres: parseFloat(declaration.revenusAutres || 0) || 0,
        rpa: parseFloat(declaration.rpa || 0) || 0,
        fraisMedicaux: parseFloat(declaration.fraisMedicaux || 0) || 0,
        dons: parseFloat(declaration.dons || 0) || 0,
        autresDepenses: parseFloat(declaration.autresDepenses || 0) || 0
      }
      
      const result = await declarationService.createDeclaration(cleanDeclaration)
      if (result.success && result.data) {
        const newId = result.data.id || result.data.Id
        if (newId) {
          await loadDeclarations()
          return newId
        } else {
          console.error('ID non retourné par le backend:', result.data)
          return null
        }
      } else {
        console.error('Erreur création déclaration:', result.message || 'Erreur inconnue')
        return null
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la déclaration:', error)
      throw error // Propager l'erreur pour qu'elle soit gérée par handleSauvegarder
    }
  }

  const validateDeclaration = (declaration) => {
    const errors = []
    
    if (!declaration.adresse || !declaration.ville || !declaration.codePostal) {
      errors.push('Adresse incomplète')
    }
    
    if (!declaration.courriel || !declaration.courriel.includes('@')) {
      errors.push('Courriel invalide')
    }
    
    const revenusEmploi = parseFloat(declaration.revenusEmploi || 0)
    const revenusInvestissement = parseFloat(declaration.revenusInvestissement || 0)
    const revenusAutres = parseFloat(declaration.revenusAutres || 0)
    
    if (revenusEmploi < 0 || revenusInvestissement < 0 || revenusAutres < 0) {
      errors.push('Les revenus ne peuvent pas être négatifs')
    }
    
    const rpa = parseFloat(declaration.rpa || 0)
    const fraisMedicaux = parseFloat(declaration.fraisMedicaux || 0)
    
    if (rpa < 0 || fraisMedicaux < 0) {
      errors.push('Les déductions ne peuvent pas être négatives')
    }
    
    return errors
  }

  const updateDeclaration = async (id, declaration) => {
    try {
      // S'assurer que userId est un nombre
      const userId = typeof declaration.userId === 'number' 
        ? declaration.userId 
        : parseInt(declaration.userId || user?.id)
      
      if (isNaN(userId)) {
        console.error('UserId invalide:', declaration.userId, user?.id)
        return false
      }
      
      // Nettoyer les données avant envoi
      const cleanDeclaration = {
        ...declaration,
        userId: userId,
        // S'assurer que tous les nombres sont valides
        revenusEmploi: parseFloat(declaration.revenusEmploi || 0) || 0,
        impotRetenu: parseFloat(declaration.impotRetenu || 0) || 0,
        revenusInvestissement: parseFloat(declaration.revenusInvestissement || 0) || 0,
        revenusAutres: parseFloat(declaration.revenusAutres || 0) || 0,
        rpa: parseFloat(declaration.rpa || 0) || 0,
        fraisMedicaux: parseFloat(declaration.fraisMedicaux || 0) || 0,
        dons: parseFloat(declaration.dons || 0) || 0,
        autresDepenses: parseFloat(declaration.autresDepenses || 0) || 0
      }
      
      const result = await declarationService.updateDeclaration(id, cleanDeclaration)
      if (result.success) {
        await loadDeclarations()
        return true
      } else {
        console.error('Erreur mise à jour déclaration:', result.message)
        return false
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error)
      throw error // Propager l'erreur pour qu'elle soit gérée par handleSauvegarder
    }
  }

  const deleteDeclaration = async (id) => {
    try {
      const result = await declarationService.deleteDeclaration(id)
      if (result.success) {
        await loadDeclarations()
        return true
      }
      return false
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      return false
    }
  }

  const getDeclaration = async (id) => {
    try {
      const result = await declarationService.getDeclaration(id)
      if (result.success) {
        return result.data
      }
      return null
    } catch (error) {
      console.error('Erreur lors de la récupération:', error)
      return null
    }
  }

  const soumettreDeclaration = async (idOrDeclaration) => {
    try {
      let id
      let declaration
      
      if (typeof idOrDeclaration === 'string' || typeof idOrDeclaration === 'number') {
        // C'est un ID
        id = parseInt(idOrDeclaration)
        if (isNaN(id)) {
          return { success: false, message: 'ID de déclaration invalide' }
        }
        const result = await declarationService.soumettreDeclaration(id)
        if (result.success) {
          await loadDeclarations()
          await loadAvisCotisations()
          return {
            success: true,
            declaration: result.data,
            etatTraitement: result.data.etatTraitement
          }
        }
        return { success: false, message: result.message || 'Erreur lors de la soumission' }
      } else {
        // C'est une déclaration complète
        declaration = idOrDeclaration
        
        // S'assurer que userId est un nombre
        if (declaration.userId) {
          declaration.userId = parseInt(declaration.userId)
        }
        
        // Convertir l'ID si présent
        if (declaration.id) {
          id = parseInt(declaration.id)
          if (isNaN(id)) {
            id = null
          }
        }
        
        if (!id || isNaN(id)) {
          // Créer d'abord la déclaration
          const createResult = await addDeclaration(declaration)
          if (!createResult) {
            return { success: false, message: 'Erreur lors de la création' }
          }
          id = parseInt(createResult)
        } else {
          // Mettre à jour la déclaration existante
          const updateSuccess = await updateDeclaration(id, declaration)
          if (!updateSuccess) {
            return { success: false, message: 'Erreur lors de la mise à jour' }
          }
        }
        
        // Maintenant soumettre avec l'ID numérique
        const submitResult = await declarationService.soumettreDeclaration(id)
        if (submitResult.success) {
          await loadDeclarations()
          await loadAvisCotisations()
          return {
            success: true,
            declaration: submitResult.data,
            etatTraitement: submitResult.data.etatTraitement
          }
        }
        return { success: false, message: submitResult.message || 'Erreur lors de la soumission' }
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error)
      return { 
        success: false, 
        message: 'Erreur lors de la soumission : ' + (error.message || 'Erreur inconnue')
      }
    }
  }

  const getDeclarationsByUser = (userId) => {
    return declarations.filter(decl => decl.userId === userId)
  }

  const getAvisByUser = (userId) => {
    const userDeclarations = getDeclarationsByUser(userId)
    const declarationIds = userDeclarations.map(d => d.id)
    return avisCotisation.filter(avis => declarationIds.includes(avis.declarationId))
  }

  return (
    <DeclarationContext.Provider
      value={{
        declarations,
        avisCotisation,
        loading,
        addDeclaration,
        updateDeclaration,
        deleteDeclaration,
        getDeclaration,
        soumettreDeclaration,
        getDeclarationsByUser,
        getAvisByUser,
        loadDeclarations,
        loadAvisCotisations
      }}
    >
      {children}
    </DeclarationContext.Provider>
  )
}

export const useDeclarations = () => {
  const context = useContext(DeclarationContext)
  if (!context) {
    throw new Error('useDeclarations doit être utilisé dans un DeclarationProvider')
  }
  return context
}
