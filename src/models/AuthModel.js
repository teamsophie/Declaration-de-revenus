import { makeAutoObservable } from 'mobx'

class AuthModel {
  user = null
  loading = true

  constructor() {
    makeAutoObservable(this)
    this.loadUserFromStorage()
  }

  loadUserFromStorage() {
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser)
        if (parsedUser.dateNaissance) {
          parsedUser.dateNaissanceFormatted = this.formatDateForInput(parsedUser.dateNaissance)
        }
        this.user = parsedUser
      } catch (error) {
        console.error('Erreur lors du chargement de l\'utilisateur:', error)
        localStorage.removeItem('user')
        localStorage.removeItem('token')
      }
    }
    this.loading = false
  }

  formatDateForInput(dateValue) {
    if (!dateValue) return ''
    try {
      const dateObj = new Date(dateValue)
      if (!isNaN(dateObj.getTime())) {
        const year = dateObj.getFullYear()
        const month = String(dateObj.getMonth() + 1).padStart(2, '0')
        const day = String(dateObj.getDate()).padStart(2, '0')
        return `${year}-${month}-${day}`
      }
    } catch (e) {
      console.error('Error formatting date in AuthModel:', e, dateValue)
    }
    return ''
  }

  setUser(user) {
    if (user && user.dateNaissance) {
      user.dateNaissanceFormatted = this.formatDateForInput(user.dateNaissance)
    }
    this.user = user
    if (user) {
      localStorage.setItem('user', JSON.stringify(user))
    } else {
      localStorage.removeItem('user')
      localStorage.removeItem('token')
    }
  }

  setLoading(loading) {
    this.loading = loading
  }

  logout() {
    this.user = null
    localStorage.removeItem('user')
    localStorage.removeItem('token')
  }
}

export default AuthModel

