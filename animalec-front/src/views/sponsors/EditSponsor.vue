<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Editar Sponsor</h2>

      <b-form v-if="form" @submit.prevent="save">
        <b-form-group label="Nome">
          <b-form-input v-model="form.name" required />
        </b-form-group>

        <b-form-group label="Email">
          <b-form-input v-model="form.email" type="email" required />
        </b-form-group>

        <b-form-group label="Website">
          <b-form-input v-model="form.website" type="url" required />
        </b-form-group>

        <b-form-group label="Descrição">
          <b-form-textarea v-model="form.description" rows="3" />
        </b-form-group>

        <b-form-group label="Animais (separados por vírgula)">
          <b-form-input v-model="animals" />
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
import sponsorsService from "@/api/sponsors.service.js";

export default {
  name: "EditSponsor",
  data() {
    return {
      form: null,
      animals: "",
      error: null
    };
  },
  async created() {
    this.error = null;
    try {
      const token = localStorage.getItem("token");
      const res = await sponsorsService.getSponsors(token);
      const id = this.$route.params.sponsorId;
      const sponsor = (res.body || []).find(s => s._id === id);

      if (!sponsor) {
        this.error = "Sponsor não encontrado.";
        return;
      }

      this.form = { ...sponsor };
      this.animals = (sponsor.Animals || []).join(", ");
    } catch (e) {
      this.error = "Erro ao carregar sponsor.";
    }
  },
  methods: {
    async save() {
      this.error = null;
      try {
        this.form.Animals = this.animals
          .split(",")
          .map(a => a.trim())
          .filter(a => a.length);

        const token = localStorage.getItem("token");
        await sponsorsService.editSponsor(token, this.form);
        this.$router.push({ name: "listSponsors" });
      } catch (e) {
        this.error = "Erro ao guardar alterações.";
      }
    }
  }
};
</script>
