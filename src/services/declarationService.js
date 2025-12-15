import api from '../api_config';

export const declarationService = {
  async getDeclarations(userId) {
    try {
      const response = await api.get(`/declarations?userId=${userId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erreur lors de la récupération des déclarations'
      };
    }
  },

  async getDeclaration(id) {
    try {
      const numericId = typeof id === 'number' ? id : parseInt(id);
      if (isNaN(numericId)) {
        return {
          success: false,
          message: 'ID de déclaration invalide'
        };
      }
      const response = await api.get(`/declarations/${numericId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erreur lors de la récupération de la déclaration'
      };
    }
  },

  async createDeclaration(declaration) {
    try {
      const response = await api.post('/declarations', declaration);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur createDeclaration:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || error.response?.data?.Message || error.message || 'Erreur lors de la création de la déclaration',
        error: error
      };
    }
  },

  async updateDeclaration(id, declaration) {
    try {
      const numericId = typeof id === 'number' ? id : parseInt(id);
      if (isNaN(numericId)) {
        return {
          success: false,
          message: 'ID de déclaration invalide'
        };
      }
      const response = await api.put(`/declarations/${numericId}`, declaration);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur updateDeclaration:', error.response?.data || error.message);
      return {
        success: false,
        message: error.response?.data?.message || error.response?.data?.Message || error.message || 'Erreur lors de la mise à jour de la déclaration',
        error: error
      };
    }
  },

  async deleteDeclaration(id) {
    try {
      await api.delete(`/declarations/${id}`);
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erreur lors de la suppression de la déclaration'
      };
    }
  },

  async soumettreDeclaration(id) {
    try {
      // S'assurer que l'ID est un nombre
      const numericId = typeof id === 'number' ? id : parseInt(id);
      if (isNaN(numericId)) {
        return {
          success: false,
          message: 'ID de déclaration invalide'
        };
      }
      const response = await api.post(`/declarations/${numericId}/soumettre`);
      return { success: true, data: response.data };
    } catch (error) {
      console.error('Erreur soumettreDeclaration:', error);
      return {
        success: false,
        message: error.response?.data?.message || error.response?.data?.Message || 'Erreur lors de la soumission de la déclaration'
      };
    }
  },

  async getAvisCotisations(userId) {
    try {
      const response = await api.get(`/aviscotisations/user/${userId}`);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Erreur lors de la récupération des avis'
      };
    }
  }
};

