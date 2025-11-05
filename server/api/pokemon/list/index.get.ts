interface PokemonListEntry {
   name: string; url: string
}

export default defineEventHandler(async (event) => {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=60');
  const data = await res.json();
  
  // Fetch sprites
  const withSprites = await Promise.all(
    data.results.map(async (p: PokemonListEntry) => {
      const pokemonData = await fetch(p.url);
      const pokemon = await pokemonData.json();
      return {
        name: p.name,
        url: p.url,
        sprite: pokemon.sprites?.front_default || null
      };
    })
  );
  
  return withSprites;
});

