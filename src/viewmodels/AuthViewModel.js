import { authService } from '../services/authService'

class AuthViewModel {
  constructor(authModel) {
    this.authModel = authModel
  }

  async register(userData) {
    try {
      const result = await authService.register(userData)
      if (result.success) {
        this.authModel.setUser(result.user)
      }
      return result
    } catch (error) {
      return { success: false, message: 'Erreur lors de l\'inscription' }
    }
  }

  async login(courriel, password) {
    try {
      const result = await authService.login(courriel, password)
      if (result.success) {
        this.authModel.setUser(result.user)
      }
      return result
    } catch (error) {
      return { success: false, message: 'Erreur lors de la connexion' }
    }
  }

  logout() {
    authService.logout()
    this.authModel.logout()
  }

  get user() {
    return this.authModel.user
  }

  get loading() {
    return this.authModel.loading
  }
}

export default AuthViewModel

