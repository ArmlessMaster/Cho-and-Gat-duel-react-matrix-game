import HitProbabilityTable from "../hitProbabilityTable/hitProbabilityTable";
import StartGameButton from "../startGameButton/startGameButton";
import "./startMenu.scss";

const StartMenu = ({
  handleStartGame,
  player1HittingChances,
  handleHitProbabilityTable1Change,
  player2HittingChances,
  handleHitProbabilityTable2Change,
}) => {
  return (
    <div>
      <div className="start-menu-wrapper">
        <p>
          After you start the game, you can change the game parameters 
          (the chances of hitting each barrier). Click the "Start" button
          to start the game
        </p>
      </div>
      <div className="start-menu-content">
        <HitProbabilityTable
          title="Cho"
          probability={player1HittingChances}
          onChange={handleHitProbabilityTable1Change}
        />
        <HitProbabilityTable
          title="Gat"
          probability={player2HittingChances}
          onChange={handleHitProbabilityTable2Change}
        />
      </div>

      <div className="start-menu-button">
        <StartGameButton onClick={handleStartGame} value={"Start"} />
      </div>
    </div>
  );
};

export default StartMenu;