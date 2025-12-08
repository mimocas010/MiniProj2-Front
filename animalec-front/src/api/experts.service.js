import API_URL from './config.js';

export const expertsService = {
  async getExperts(token) {
    const response = await fetch(`${API_URL}/experts`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) return await response.json();
    throw Error(handleResponses(response.status));
  },

  async addExpert(token, payload) {
    const response = await fetch(`${API_URL}/experts`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(payload)
    });
    if (response.ok) return await response.json();
    throw Error(handleResponses(response.status));
  },

  async editExpert(token, payload) {
    const response = await fetch(`${API_URL}/experts/${payload._id}`, {
      method: "PUT",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      },
      body: JSON.stringify(payload)
    });
    if (response.ok) return await response.json();
    throw Error(handleResponses(response.status));
  },

  async removeExpert(token, id) {
    const response = await fetch(`${API_URL}/experts/${id}`, {
      method: "DELETE",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) return await response.json();
    throw Error(handleResponses(response.status));
  }
};

function handleResponses(code) {
  switch (code) {
    case 401:
      return "Não está autorizado a executar esta ação!";
    case 406:
      return "Dados inválidos (verifique os campos).";
    default:
      return `Erro inesperado (código ${code}).`;
  }
}

export default expertsService;
