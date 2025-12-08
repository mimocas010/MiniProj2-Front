<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Editar Expert</h2>

      <b-form v-if="form" @submit.prevent="save">
        <b-form-group label="Nome">
          <b-form-input v-model="form.name" required />
        </b-form-group>

        <b-form-group label="Afiliação">
          <b-form-input v-model="form.affiliation" required />
        </b-form-group>

        <b-form-group label="Especialidade">
          <b-form-input v-model="form.specialty" required />
        </b-form-group>

        <b-button type="submit" variant="success" class="mr-2">
          Guardar
        </b-button>

        <b-button @click="$router.go(-1)" variant="secondary">
          Cancelar
        </b-button>

        <p v-if="error" class="text-danger mt-2">{{ error }}</p>
      </b-form>

      <p v-else class="text-muted">A carregar dados...</p>
    </b-container>
  </section>
</template>

<script>
import expertsService from "@/api/experts.service.js";

export default {
  name: "EditExpert",
  data() {
    return {
      form: null,
      error: null
    };
  },
  async created() {
    this.error = null;
    try {
      const token = localStorage.getItem("token");
      const res = await expertsService.getExperts(token);
      const id = this.$route.params.expertId;
      const expert = (res.body || []).find(e => e._id === id);

      if (!expert) {
        this.error = "Expert não encontrado.";
        return;
      }

      this.form = { ...expert };
    } catch (e) {
      this.error = "Erro ao carregar expert.";
    }
  },
  methods: {
    async save() {
      this.error = null;
      try {
        const token = localStorage.getItem("token");
        await expertsService.editExpert(token, this.form);
        this.$router.push({ name: "listExperts" });
      } catch (e) {
        this.error = "Erro ao guardar alterações.";
      }
    }
  }
};
</script>
