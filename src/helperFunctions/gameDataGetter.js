const url = "https://pokeapi.co/api/v2/pokemon/?offset=20&limit=200";
const spriteUrl =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/";

const getData = async function () {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch data");
  return res.json();
};

const returnData = async function (len) {
  try {
    const data = await getData();
    const pokemonArray = [];

    const selected = new Set();

    while (pokemonArray.length < len) {
      const randomNumber = Math.floor(Math.random() * data.results.length);

      if (selected.has(randomNumber)) continue;
      selected.add(randomNumber);

      const newPokemon = data.results[randomNumber];
      newPokemon.id = newPokemon.url.split("/")[6];
      newPokemon.sprite = `${spriteUrl}${newPokemon.id}.png`;
      pokemonArray.push(newPokemon);
    }
    return pokemonArray;
  } catch (err) {
    console.error(err);
  }
};

export default returnData;
