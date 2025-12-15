import React, { createContext, useContext } from 'react'
import RootStore from '../models/RootStore'

const StoreContext = createContext(null)

export const StoreProvider = ({ children }) => {
  const rootStore = new RootStore()

  return (
    <StoreContext.Provider value={rootStore}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => {
  const context = useContext(StoreContext)
  if (!context) {
    throw new Error('useStore doit être utilisé dans un StoreProvider')
  }
  return context
}

