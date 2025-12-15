import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Charger l'utilisateur depuis localStorage au démarrage
  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        // Formater la date de naissance si elle existe
        if (parsedUser.dateNaissance) {
          parsedUser.dateNaissanceFormatted = formatDateForInput(parsedUser.dateNaissance)
        }
        setUser(parsedUser)
      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur:', error)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }
    setLoading(false)
  }, [])

  // Sauvegarder l'utilisateur dans localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  }, [user])

  const register = async (userData) => {
    try {
      const result = await authService.register(userData)
      if (result.success) {
        // Formater la date de naissance pour l'input date
        if (result.user.dateNaissance) {
          result.user.dateNaissanceFormatted = formatDateForInput(result.user.dateNaissance)
        }
        setUser(result.user)
      }
      return result
    } catch (error) {
      return { success: false, message: 'Erreur lors de l\'inscription' }
    }
  }

  // Fonction pour formater une date ISO en YYYY-MM-DD
  const formatDateForInput = (dateValue) => {
    if (!dateValue) return ''
    
    if (typeof dateValue === 'string') {
      // Extraire directement la partie date du format ISO (2002-01-02T00:00:00 -> 2002-01-02)
      // Utiliser substring pour extraire les 10 premiers caractères (YYYY-MM-DD)
      if (dateValue.length >= 10 && dateValue.indexOf('T') !== -1) {
        return dateValue.substring(0, 10)
      }
      // Si c'est déjà au format YYYY-MM-DD
      if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
        return dateValue
      }
    }
    
    return ''
  }

  const login = async (courriel, password) => {
    try {
      const result = await authService.login(courriel, password)
      if (result.success) {
        // Formater la date de naissance pour l'input date
        if (result.user.dateNaissance) {
          const formattedDate = formatDateForInput(result.user.dateNaissance)
          // Ajouter la date formatée à l'objet utilisateur
          result.user.dateNaissanceFormatted = formattedDate
        }
        setUser(result.user)
      }
      return result
    } catch (error) {
      return { success: false, message: 'Erreur lors de la connexion' }
    }
  }

  const logout = () => {
    authService.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }
  return context
}
