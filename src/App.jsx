import { useState, useEffect } from "react";
import returnData from "./helperFunctions/gameDataGetter";
import shuffleData from "./helperFunctions/shuffleData";
import Game from "./components/Game";
import Loader from "./components/Loader";
import GameOverWindow from "./components/GameOverWindow";
import ScoreDisplay from "./components/ScoreDisplay";
import "./styles/App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [pokeData, setPokeData] = useState();
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [gameRunning, setGameRunning] = useState(false);
  const [max, setMax] = useState(0);
  const [replayCount, setReplayCount] = useState(0);

  useEffect(() => {
    async function getData() {
      const data = await returnData(10);
      setPokeData(data);
      setLoading(false);
      setGameRunning(true);
    }
    getData();
  }, [replayCount]);

  useEffect(() => {
    if (score === 10) {
      setGameRunning(false);
      setSelected([]);
    }
  }, [score]);

  function updateSelected(id) {
    if (!selected.includes(id)) {
      setSelected((prev) => [...prev, id]);
      setScore((prev) => prev + 1);
      setGameRunning(true);
      setPokeData((prev) => [...shuffleData(prev)]);
    } else {
      setSelected([]);
      setGameRunning(false);
    }
  }

  function replayGame() {
    setLoading(true);
    setPokeData([]);
    setSelected([]);
    setGameRunning(false);
    setMax(score > max ? score : max);
    setScore(0);
    setReplayCount((prev) => prev + 1);
  }

  return (
    <div id="game-area">
      <h1>Pokemon Memory Cards</h1>
      {loading && !gameRunning && <Loader />}
      {!loading && gameRunning && (
        <Game pokemons={pokeData} handleSelected={updateSelected} />
      )}
      {!loading && !gameRunning && (
        <GameOverWindow score={score} replayGame={replayGame} />
      )}
      {!loading && gameRunning && <ScoreDisplay score={score} max={max} />}
    </div>
  );
}

export default App;
