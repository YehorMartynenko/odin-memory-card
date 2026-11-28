async function getPokemonImage(pokemonName) {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
    if (!response.ok) throw new Error('Fail to find the pokemon');

    const data = await response.json();

    const pokemonImage = {
      id: data.id,
      name: data.name,
      url: data.sprites.other['official-artwork'].front_default,
    };
    return pokemonImage;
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

export function shuffle(array) {
  const copyArray = [...array];
  let currentIndex = copyArray.length;

  while (currentIndex > 0) {
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    [copyArray[currentIndex], copyArray[randomIndex]] = [
      copyArray[randomIndex],
      copyArray[currentIndex],
    ];
  }
  return copyArray;
}

export default getAllPokemonImages;
