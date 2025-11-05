export default defineEventHandler(async (event) => {
    const { pokemonName } = getQuery(event);

    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    const data = await res.json();

    return data;
});