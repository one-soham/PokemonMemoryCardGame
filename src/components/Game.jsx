import "../styles/Game.css";

export default function Game({ pokemons, handleSelected }) {
  return (
    <div id="card-area">
      {pokemons.map((pokemon) => {
        return (
          <div
            key={pokemon.id}
            onClick={() => handleSelected(pokemon.id)}
            className="pokemon-card"
          >
            <img src={pokemon.sprite} alt={`${pokemon.name}'s sprite`} />
            <h3>{pokemon.name.toUpperCase()}</h3>
          </div>
        );
      })}
    </div>
  );
}
