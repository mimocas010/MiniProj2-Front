<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Adicionar Expert</h2>

      <b-form @submit.prevent="save">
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
    </b-container>
  </section>
</template>

<script>
import expertsService from "@/api/experts.service.js";

export default {
  name: "AddExpert",
  data() {
    return {
      form: {
        name: "",
        affiliation: "",
        specialty: ""
      },
      error: null
    };
  },
  methods: {
    async save() {
      this.error = null;
      try {
        const token = localStorage.getItem("token");
        await expertsService.addExpert(token, this.form);
        this.$router.push({ name: "listExperts" });
      } catch (e) {
        this.error = e.message || "Erro ao adicionar expert.";
      }
    }
  }
};
</script>
