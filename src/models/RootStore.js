import AuthModel from './AuthModel'
import DeclarationModel from './DeclarationModel'

class RootStore {
  constructor() {
    this.authModel = new AuthModel()
    this.declarationModel = new DeclarationModel()
  }

  getStores() {
    return {
      auth: this.authModel,
      declaration: this.declarationModel
    }
  }
}

export default RootStore

