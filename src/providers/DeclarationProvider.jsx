import React, { createContext, useContext, useEffect, useMemo } from 'react'
import { observer } from 'mobx-react-lite'
import { useStore } from './StoreProvider'
import { useAuth } from './AuthProvider'
import DeclarationViewModel from '../viewmodels/DeclarationViewModel'

const DeclarationContext = createContext(null)

export const DeclarationProvider = observer(({ children }) => {
  const rootStore = useStore()
  const authViewModel = useAuth()
  
  // Mémoriser le ViewModel pour éviter de le recréer à chaque rendu
  const declarationViewModel = useMemo(() => {
    return new DeclarationViewModel(
      rootStore.declarationModel,
      rootStore.authModel
    )
  }, [rootStore.declarationModel, rootStore.authModel])

  // Charger les déclarations quand l'utilisateur change
  useEffect(() => {
    if (rootStore.authModel.user?.id) {
      declarationViewModel.loadDeclarations()
      declarationViewModel.loadAvisCotisations()
    } else {
      rootStore.declarationModel.setDeclarations([])
      rootStore.declarationModel.setAvisCotisation([])
    }
  }, [rootStore.authModel.user?.id, declarationViewModel])

  return (
    <DeclarationContext.Provider value={declarationViewModel}>
      {children}
    </DeclarationContext.Provider>
  )
})

export const useDeclarations = () => {
  const context = useContext(DeclarationContext)
  if (!context) {
    throw new Error('useDeclarations doit être utilisé dans un DeclarationProvider')
  }
  return context
}

