<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Adicionar Sponsor</h2>

      <b-form @submit.prevent="save">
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
          <b-form-input 
            v-model="animals"
            placeholder="bolinha, branquinha"
          />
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
import sponsorsService from "@/api/sponsors.service.js";

export default {
  name: "AddSponsor",
  data() {
    return {
      form: {
        name: "",
        email: "",
        website: "",
        description: "",
        Animals: []
      },
      animals: "",
      error: null
    };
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
        await sponsorsService.addSponsor(token, this.form);
        this.$router.push({ name: "listSponsors" });
      } catch (e) {
        // MOSTRAR a mensagem vinda do service
        this.error = e.message || "Erro ao adicionar sponsor.";
      }
    }
  }
};
</script>