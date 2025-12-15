import { declarationService } from '../services/declarationService'

class DeclarationViewModel {
  constructor(declarationModel, authModel) {
    this.declarationModel = declarationModel
    this.authModel = authModel
  }

  async loadDeclarations() {
    if (!this.authModel.user?.id) return
    
    this.declarationModel.setLoading(true)
    try {
      const userId = typeof this.authModel.user.id === 'number' 
        ? this.authModel.user.id 
        : parseInt(this.authModel.user.id)
      
      if (isNaN(userId)) {
        console.error('UserId invalide pour charger les déclarations:', this.authModel.user.id)
        this.declarationModel.setDeclarations([])
        return
      }
      
      const result = await declarationService.getDeclarations(userId)
      if (result.success) {
        this.declarationModel.setDeclarations(result.data || [])
      } else {
        console.error('Erreur lors du chargement des déclarations:', result.message)
        this.declarationModel.setDeclarations([])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des déclarations:', error)
      this.declarationModel.setDeclarations([])
    } finally {
      this.declarationModel.setLoading(false)
    }
  }

  async loadAvisCotisations() {
    if (!this.authModel.user?.id) return
    
    try {
      const userId = typeof this.authModel.user.id === 'number' 
        ? this.authModel.user.id 
        : parseInt(this.authModel.user.id)
      
      if (isNaN(userId)) {
        return
      }
      
      const result = await declarationService.getAvisCotisations(userId)
      if (result.success) {
        this.declarationModel.setAvisCotisation(result.data || [])
      }
    } catch (error) {
      console.error('Erreur lors du chargement des avis:', error)
    }
  }

  async addDeclaration(declaration) {
    try {
      const userId = typeof declaration.userId === 'number'
        ? declaration.userId
        : parseInt(declaration.userId || this.authModel.user?.id)

      if (isNaN(userId)) {
        console.error('UserId invalide:', declaration.userId, this.authModel.user?.id)
        return null
      }

      const cleanDeclaration = {
        ...declaration,
        userId: userId,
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
        await this.loadDeclarations()
        return result.data.id
      } else {
        console.error('Erreur création déclaration:', result.message)
        return null
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout de la déclaration:', error)
      return null
    }
  }

  async updateDeclaration(id, declaration) {
    try {
      const result = await declarationService.updateDeclaration(id, declaration)
      if (result.success) {
        await this.loadDeclarations()
        return true
      } else {
        console.error('Erreur mise à jour déclaration:', result.message)
        return false
      }
    } catch (error) {
      console.error('Erreur lors de la mise à jour:', error)
      return false
    }
  }

  async deleteDeclaration(id) {
    try {
      const result = await declarationService.deleteDeclaration(id)
      if (result.success) {
        this.declarationModel.removeDeclaration(id)
        await this.loadDeclarations()
        return true
      } else {
        console.error('Erreur suppression déclaration:', result.message)
        return false
      }
    } catch (error) {
      console.error('Erreur lors de la suppression:', error)
      return false
    }
  }

  async getDeclaration(id) {
    try {
      const result = await declarationService.getDeclaration(id)
      if (result.success) {
        return result.data
      }
      return null
    } catch (error) {
      console.error('Erreur lors de la récupération de la déclaration:', error)
      return null
    }
  }

  async soumettreDeclaration(idOrDeclaration) {
    try {
      const id = typeof idOrDeclaration === 'object' ? idOrDeclaration.id : idOrDeclaration
      const numericId = typeof id === 'number' ? id : parseInt(id)
      
      if (isNaN(numericId)) {
        return { success: false, message: 'ID de déclaration invalide' }
      }

      const result = await declarationService.soumettreDeclaration(numericId)
      if (result.success) {
        await this.loadDeclarations()
        await this.loadAvisCotisations()
        return { success: true, data: result.data }
      } else {
        return { success: false, message: result.message || 'Erreur lors de la soumission' }
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error)
      return { success: false, message: 'Erreur lors de la soumission de la déclaration' }
    }
  }

  get declarations() {
    return this.declarationModel.declarations
  }

  get avisCotisation() {
    return this.declarationModel.avisCotisation
  }

  get loading() {
    return this.declarationModel.loading
  }

  getDeclarationsByUser(userId) {
    return this.declarationModel.getDeclarationsByUserId(userId)
  }

  getAvisByUser(userId) {
    return this.declarationModel.getAvisByUserId(userId)
  }
}

export default DeclarationViewModel

