<script setup lang="ts">
import { ref, computed } from "vue";
import PokemonCard from "./pokemonCard.vue";

interface PokemonWithSprite {
  name: string;
  url: string;
  sprite: string | null;
}

const searchQuery = ref("");
const { data: items } = useFetch<PokemonWithSprite[]>("/api/pokemon/list");

const filteredItems = computed(() => {
  if (!items.value) return [];
  if (!searchQuery.value) return items.value;
  return items.value.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});
</script>

<template>
  <div class="poke-list">
    <input
      v-model="searchQuery"
      placeholder="Search Pokémon..."
      class="search-input"
    />

    <div class="poke-card-container">
      <h2 v-if="!items">Loading...</h2>
      <h2 v-else-if="!filteredItems.length">No Pokemon match your search...</h2>
      <!-- <template v-else> -->
        <PokemonCard
          v-for="poke in filteredItems"
          :key="poke.name"
          :name="poke.name"
          :url="poke.sprite"
          v-else
        />
        
      <!-- </template> -->
    </div>
  </div>
</template>

<style scoped>

.search-input {
    border-radius: 8px;
    padding: 0.5rem 1rem;
    font-size: 1rem;
    margin-bottom: 1rem;
    max-width: 300px;
    width: 100%;
}

.poke-card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
</style>
