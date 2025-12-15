import api from '../api_config';

export const authService = {
  async register(userData) {
    try {
      const response = await api.post('/auth/register', userData);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return { success: true, user: response.data.user, token: response.data.token };
    } catch (error) {
      console.error('Erreur inscription:', error.response?.data);
      const errorMessage = error.response?.data?.message 
        || error.response?.data?.Message 
        || error.message 
        || 'Erreur lors de l\'inscription';
      return {
        success: false,
        message: errorMessage
      };
    }
  },

  async login(courriel, password) {
    try {
      const response = await api.post('/auth/login', { courriel, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
      return { success: true, user: response.data.user, token: response.data.token };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Courriel ou mot de passe incorrect'
      };
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

