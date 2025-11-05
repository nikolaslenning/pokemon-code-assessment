<script setup lang="ts">
    defineProps<{
    name: string;
    url: string | null;
    }>();
</script>

<template>
  <RouterLink  :to="'/pokemon/' + name" class="poke-card" :aria-label="`View {{name}} page link`">
    <img v-if="url" :src="url" :alt="name" />
    <p class="poke-title">{{ name }}</p>
  </RouterLink >
</template>

<style scoped>
.poke-title {    
  color: #003a70;
    text-transform: capitalize;
    font-size: 1.5rem;
}

.poke-card {
    background: #ffcb05;
    border-radius: 8px;
    border: 2px solid transparent;
    flex: 1 1 300px;
    padding: 1rem;
    text-align: center;
    text-decoration: none;
    &:hover {
        border: 2px solid #003a70;
        font-weight: 700;
    }
}
</style>
