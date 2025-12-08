import API_URL from './config.js';

export const sponsorsService = {
  async getSponsors(token) {
    const response = await fetch(`${API_URL}/sponsors`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token
      }
    });
    if (response.ok) return await response.json();
    throw Error(handleResponses(response.status));
  },

  async addSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors`, {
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

  async editSponsor(token, payload) {
    const response = await fetch(`${API_URL}/sponsors/${payload._id}`, {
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

  async removeSponsor(token, id) {
    const response = await fetch(`${API_URL}/sponsors/${id}`, {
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
      return "Dados inválidos. Verifique o email e o website (precisa de http:// ou https://).";
    default:
      return `Erro inesperado (código ${code}).`;
  }
}

export default sponsorsService;
