<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Lista de Sponsors</h2>

      <b-button variant="success" class="mb-3" @click="goAdd">
        Adicionar Sponsor
      </b-button>

      <b-table
        v-if="sponsors.length"
        :items="sponsors"
        :fields="fields"
        striped
        hover
        small
      >
        <template #cell(Animals)="data">
          <span>{{ (data.item.Animals || []).join(', ') }}</span>
        </template>

        <template #cell(actions)="data">
          <b-button
            size="sm"
            variant="warning"
            class="mr-2"
            @click="edit(data.item._id)"
          >Editar</b-button>
          
          <b-button
            size="sm"
            variant="danger"
            @click="remove(data.item._id)"
          >Apagar</b-button>
        </template>
      </b-table>

      <p v-else class="text-muted">Não existem sponsors.</p>

      <p v-if="error" class="text-danger mt-2">{{ error }}</p>
    </b-container>
  </section>
</template>

<script>
import sponsorsService from "@/api/sponsors.service.js";

export default {
  name: "ListSponsors",
  data() {
    return {
      sponsors: [],
      error: null,
      fields: [
        { key: "name", label: "Nome" },
        { key: "email", label: "Email" },
        { key: "website", label: "Website" },
        { key: "Animals", label: "Animais" },
        { key: "actions", label: "Ações" }
      ]
    };
  },
  async created() {
    await this.loadSponsors();
  },
  methods: {
    async loadSponsors() {
      this.error = null;
      try {
        const token = localStorage.getItem("token");
        const res = await sponsorsService.getSponsors(token);
        this.sponsors = res.body || [];
      } catch (e) {
        this.error = "Erro ao carregar sponsors.";
      }
    },
    goAdd() {
      this.$router.push({ name: "addSponsor" });
    },
    edit(id) {
      this.$router.push({ name: "editSponsor", params: { sponsorId: id } });
    },
    async remove(id) {
      if (!confirm("Tem a certeza que pretende apagar este sponsor?")) return;
      try {
        const token = localStorage.getItem("token");
        await sponsorsService.removeSponsor(token, id);
        await this.loadSponsors();
      } catch (e) {
        this.error = "Erro ao apagar sponsor.";
      }
    }
  }
};
</script>
