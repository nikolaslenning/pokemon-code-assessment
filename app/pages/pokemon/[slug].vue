<script setup lang="ts">
import { useRoute } from 'vue-router';
import PokemonStats from '../../components/pokemonStats.vue';

const route = useRoute();
const { data: info } = useFetch<any>("/api/pokemon/info", {
    query: { pokemonName: route.params.slug}
});
</script>

<template>
    <div>
        <PokemonStats v-if="info" :poke-info="info"/>
    </div>
</template>