<template>
  <section class="page-section">
    <b-container>
      <h2 class="mb-3">Lista de Experts</h2>

      <b-button variant="success" class="mb-3" @click="goAdd">
        Adicionar Expert
      </b-button>

      <b-table
        v-if="experts.length"
        :items="experts"
        :fields="fields"
        striped
        hover
        small
      >
        <template #cell(active)="data">
          <span>{{ data.item.active ? 'Sim' : 'Não' }}</span>
        </template>

        <template #cell(actions)="data">
          <b-button
            size="sm"
            variant="warning"
            class="mr-2"
            @click="edit(data.item._id)"
          >
            Editar
          </b-button>
          <b-button
            size="sm"
            variant="danger"
            @click="remove(data.item._id)"
          >
            Apagar
          </b-button>
        </template>
      </b-table>

      <p v-else class="text-muted">Não existem experts.</p>

      <p v-if="error" class="text-danger mt-2">{{ error }}</p>
    </b-container>
  </section>
</template>

<script>
import expertsService from "@/api/experts.service.js";

export default {
  name: "ListExperts",
  data() {
    return {
      experts: [],
      error: null,
      fields: [
        { key: "name", label: "Nome" },
        { key: "affiliation", label: "Afiliação" },
        { key: "specialty", label: "Especialidade" },
        { key: "active", label: "Ativo" },
        { key: "actions", label: "Ações" }
      ]
    };
  },
  async created() {
    await this.loadExperts();
  },
  methods: {
    async loadExperts() {
      this.error = null;
      try {
        const token = localStorage.getItem("token");
        const res = await expertsService.getExperts(token);
        this.experts = res.body || [];
      } catch (e) {
        this.error = "Erro ao carregar experts.";
      }
    },
    goAdd() {
      this.$router.push({ name: "addExpert" });
    },
    edit(id) {
      this.$router.push({ name: "editExpert", params: { expertId: id } });
    },
    async remove(id) {
      if (!confirm("Tem a certeza que pretende apagar este expert?")) return;
      try {
        const token = localStorage.getItem("token");
        await expertsService.removeExpert(token, id);
        await this.loadExperts();
      } catch (e) {
        this.error = "Erro ao apagar expert.";
      }
    }
  }
};
</script>
