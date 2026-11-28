async function getPokemonImage(pokemonName) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
    if (!response.ok) throw new Error('Fail to find the pokemon');

    const data = await response.json();
    return data.sprites.other['official-artwork'].front_default;
  } catch (error) {
    console.error(error);
    return null;
  }
}

async function getAllPokemonImages(pokemons) {
  const promises = pokemons.map((name) => getPokemonImage(name));

  const imageUrls = await Promise.all(promises);

  return imageUrls;
}

export default getAllPokemonImages;
