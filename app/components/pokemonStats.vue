<script setup lang="ts">
import { onMounted, ref } from 'vue';

const props = defineProps<{
    pokeInfo: any;
}>();

const abilities = ref<string[]>([]);

onMounted(() => {
    if (props.pokeInfo?.abilities) {
        props.pokeInfo.abilities.forEach((el: any) => {
            abilities.value.push(el.ability.name);
        });
    }
});
</script>

<template cla>
    <div class="poke-stats">
        <div class="poke-card">
            <h2 class="name">{{ pokeInfo.name }}</h2>
            <img class="poke-sprite" :src="pokeInfo.sprites?.front_default" :alt="pokeInfo.name" />

            <div class="stats-list">
                <p><strong>Height:</strong> {{ pokeInfo.height }}</p>
                <p><strong>Weight:</strong> {{ pokeInfo.weight }}</p>
                <p><strong>Base Experience:</strong> {{ pokeInfo.base_experience }}</p>
                <p class="type-row"><strong>Abilities:</strong> {{ abilities.join(', ') }}</p>
            </div>


            <div class="types">
                <p class="type-row"><strong>Type:</strong>
                    <span v-for="type in pokeInfo.types" :key="type.slot" class="type-badge">
                        {{ type.type.name }}
                    </span>
                </p>
            </div>

        </div>

        <div class="poke-nav">
            <RouterLink class="button" v-if="pokeInfo.id > 1" :to="`/pokemon/${pokeInfo.id - 1}`"  aria-label="Previous Pokemon page link">Previous</RouterLink>
            <RouterLink class="button" v-if="pokeInfo.id < 1025" :to="`/pokemon/${pokeInfo.id + 1}`" aria-label="next Pokemon page link">Next</RouterLink>
        </div>

    </div>
</template>

<style scoped>

.poke-stats {
    color: #003a70;
    max-width: 400px;
    width: 100%;
}

.poke-card {
    border: 1px solid #ffcb05;
    border-radius: 8px;
    padding: 1rem;
}

.poke-sprite {
    min-width: 200px;
}

.poke-nav {
    display: flex;
    font-size: 1.2rem;
    justify-content: space-between;
    margin: 1rem 0;
}

.type-badge {
    display: inline-block;
    padding: 0.25rem 0.5rem;
    margin: 0.25rem;
    background: #eee;
    border-radius: 4px;
}

.stats-list {
    text-align: start;
}

.ability-row,
.name,
.type-row {
    text-transform: capitalize;
}

.button {
    width: 100px;
}
</style>
