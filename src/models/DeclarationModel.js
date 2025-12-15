import { makeAutoObservable } from 'mobx'

class DeclarationModel {
  declarations = []
  avisCotisation = []
  loading = false

  constructor() {
    makeAutoObservable(this)
  }

  setDeclarations(declarations) {
    this.declarations = declarations || []
  }

  addDeclaration(declaration) {
    this.declarations.push(declaration)
  }

  updateDeclaration(updatedDeclaration) {
    const index = this.declarations.findIndex(d => d.id === updatedDeclaration.id)
    if (index !== -1) {
      this.declarations[index] = updatedDeclaration
    }
  }

  removeDeclaration(id) {
    this.declarations = this.declarations.filter(d => d.id !== id)
  }

  setAvisCotisation(avis) {
    this.avisCotisation = avis || []
  }

  addAvisCotisation(avis) {
    this.avisCotisation.push(avis)
  }

  setLoading(loading) {
    this.loading = loading
  }

  getDeclarationById(id) {
    return this.declarations.find(d => d.id === id)
  }

  getDeclarationsByUserId(userId) {
    return this.declarations.filter(d => String(d.userId) === String(userId))
  }

  getAvisByDeclarationId(declarationId) {
    return this.avisCotisation.find(a => a.declarationId === declarationId)
  }

  getAvisByUserId(userId) {
    const userDeclarationIds = this.getDeclarationsByUserId(userId).map(d => d.id)
    return this.avisCotisation.filter(avis => userDeclarationIds.includes(avis.declarationId))
  }
}

export default DeclarationModel

