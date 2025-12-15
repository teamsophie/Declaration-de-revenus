import React, { createContext, useContext, useEffect, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useStore } from './StoreProvider'
import AuthViewModel from '../viewmodels/AuthViewModel'

const AuthContext = createContext(null)

export const AuthProvider = observer(({ children }) => {
  const rootStore = useStore()
  
  // Mémoriser le ViewModel pour éviter de le recréer à chaque rendu
  const authViewModel = useMemo(() => {
    return new AuthViewModel(rootStore.authModel)
  }, [rootStore.authModel])

  // Charger les déclarations quand l'utilisateur change
  useEffect(() => {
    if (rootStore.authModel.user?.id) {
      // L'utilisateur est connecté, on peut charger ses données
    }
  }, [rootStore.authModel.user?.id])

  return (
    <AuthContext.Provider value={authViewModel}>
      {children}
    </AuthContext.Provider>
  )
})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider')
  }
  return context
}

