module.exports = {
  success: {
    s0: {
      http: 201,
      code: "SPONSOR_CREATED",
      message: "Sponsor criado com sucesso!",
      body: {}
    },
    s1: {
      http: 200,
      code: "SPONSOR_UPDATED",
      message: "Sponsor atualizado com sucesso!",
      body: {}
    },
    s2: {
      http: 200,
      code: "SPONSOR_FOUND",
      message: "Sponsor encontrado com sucesso!",
      body: {}
    },
    s3: {
      http: 200,
      code: "SPONSOR_DELETED",
      message: "Sponsor eliminado com sucesso!",
      body: {}
    },
    s4: {
      http: 200,
      code: "SPONSOR_DEACTIVATED",
      message: "Sponsor desativado com sucesso!",
      body: {}
    },
    s5: {
      http: 200,
      code: "NO_SPONSORS",
      message: "Não existem sponsors!",
      body: []
    },
    s6: {
      http: 200,
      code: "SPONSOR_ACTIVATED",
      message: "Sponsor ativado com sucesso!",
      body: {}
    }
  },
  error: {
    e0: {
      http: 404,
      code: "SPONSOR_NOT_FOUND",
      message: "Sponsor não encontrado!",
      body: {}
    }
  }
};
