import { useState, useEffect } from "react";
import {
  generateSurvivalMatrixOfTwoPlayers,
  survivalMatrixOfTwoPlayersToTable,
  generateRandomInteger,
  minMaxPlayer1,
  minMaxPlayer2,
  formatDate,
} from "../../../functions/functions";
import Table from "../../layout/table/Table";
import StartMenu from "../../layout/startMenu/startMenu";
import HealthBar from "../../layout/healthBar/healthBar";
import Barrier from "../../layout/barrier/barrier";
import "./Main.scss";
import Logs from "../../layout/logs/logs";
import player1Image from "../../../images/Cho.png";
import player2Image from "../../../images/Gat.png";
import player1DeadImage from "../../../images/ChoDead.png";
import player2DeadImage from "../../../images/GatDead.png";

const Main = () => {
  const [player1HittingChances, setPlayer1HittingChances] = useState([
    0.1, 0.3, 0.4, 0.6,
  ]);
  const [player2HittingChances, setPlayer2HittingChances] = useState([
    0.3, 0.5, 0.6, 0.8,
  ]);

  const [player1ImageState, setPlayer1ImageState] = useState(player1Image)
  const [player2ImageState, setPlayer2ImageState] = useState(player2Image)

  const [history, setHistory] = useState([]);
  const [matrix, setMatrix] = useState([]);
  const [table, setTable] = useState([]);

  const [walkIsAllow, setWalkIsAllow] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [actionButtonDisabled, setActionButtonDisabled] = useState(false);

  const [player1Barrier, setPlayer1Barrier] = useState(null);
  const [player2Barrier, setPlayer2Barrier] = useState(null);
  const [player1HealthPoints, setPlayer1HealthPoints] = useState(null);
  const [player2HealthPoints, setPlayer2HealthPoints] = useState(null);
  const [minMaxPlayer1Value, setMinMaxPlayer1Value] = useState(null);
  const [minMaxPlayer2Value, setMinMaxPlayer2Value] = useState(null);

  const [player1BacklightCell, setPlayer1BacklightCell] = useState(null);
  const [player2BacklightCell, setPlayer2BacklightCell] = useState(null);

  useEffect(() => {
    if (!player1HealthPoints && player1HealthPoints !== null) {
      addMoveToHistory(`Cho died, Gat won!`);
      setPlayer1ImageState(player1DeadImage);
      setActionButtonDisabled(true);
    }
    if (!player2HealthPoints && player2HealthPoints !== null) {
      addMoveToHistory(`Gat died, Cho won!`);
      setPlayer2ImageState(player2DeadImage);
      setActionButtonDisabled(true);
    }
    if (
      !player1HealthPoints &&
      !player2HealthPoints &&
      player1HealthPoints !== null &&
      player2HealthPoints !== null
    ) {
      addMoveToHistory(`Cho and Gat are dead. Draw!`);
      setActionButtonDisabled(true);
    }
  }, [player1HealthPoints, player2HealthPoints]);

  const handleStartGame = () => {
    setGameStarted(!gameStarted);
    setPlayer1HealthPoints(3);
    setPlayer2HealthPoints(3);
    setMatrix(
      generateSurvivalMatrixOfTwoPlayers(
        player1HittingChances,
        player2HittingChances
      )
    );
    setTable(
      survivalMatrixOfTwoPlayersToTable(
        generateSurvivalMatrixOfTwoPlayers(
          player1HittingChances,
          player2HittingChances
        )
      )
    );
  };

  const handleResetGame = () => {
    setGameStarted(!gameStarted);
    setActionButtonDisabled(false);
    setPlayer1HittingChances([0.1, 0.3, 0.4, 0.6]);
    setPlayer2HittingChances([0.3, 0.5, 0.6, 0.8]);
    setHistory([]);
    setMatrix([]);
    setTable([]);
    setPlayer1Barrier(null);
    setPlayer2Barrier(null);
    setPlayer1HealthPoints(null);
    setPlayer2HealthPoints(null);
    setMinMaxPlayer1Value(null);
    setMinMaxPlayer2Value(null);
    setPlayer1BacklightCell(null);
    setPlayer2BacklightCell(null);
    setPlayer1ImageState(player1Image);
    setPlayer2ImageState(player2Image);
  };

  const addMoveToHistory = (parametr) => {
    const now = new Date();
    const time = formatDate(now.getHours(), now.getMinutes(), now.getSeconds());
    setHistory((prevState) => {
      const newHistory = [...prevState];
      newHistory.push(`${time} - ${parametr}`);
      return newHistory;
    });
  };

  const player1Shoot = (player1ShootFromBarrier) => {
    // let player1HittingChance = player1HittingChances[player1ShootFromBarrier];
    // let randomInteger = generateRandomInteger(0, 100);
    // if (randomInteger <= player1HittingChance * 100) {
    //   setPlayer2HealthPoints(() => {
    //     let newPlayer2HealthPoints = player2HealthPoints - 1;
    //     return newPlayer2HealthPoints;
    //   });
    //   return true;
    // }
    // return false;
    let player1HittingChance = player1HittingChances[player1ShootFromBarrier];
    let player2HittingChance = player2HittingChances[player1ShootFromBarrier];
    if (player1HittingChance > player2HittingChance) {
            setPlayer2HealthPoints(() => {
        let newPlayer2HealthPoints = player2HealthPoints - 1;
        return newPlayer2HealthPoints;
      });
      return true;
    }
    return false;
  };

  const player2Shoot = (player2ShootFromBarrier) => {
    // let player2HittingChance = player2HittingChances[player2ShootFromBarrier];
    // let randomInteger = generateRandomInteger(0, 100);
    // if (randomInteger <= player2HittingChance * 100) {
    //   setPlayer1HealthPoints(() => {
    //     let newPlayer1HealthPoints = player1HealthPoints - 1;
    //     return newPlayer1HealthPoints;
    //   });
    //   return true;
    // }
    // return false;
    let player1HittingChance = player1HittingChances[player2ShootFromBarrier];
    let player2HittingChance = player2HittingChances[player2ShootFromBarrier];
    if (player1HittingChance < player2HittingChance) {
            setPlayer1HealthPoints(() => {
        let newPlayer1HealthPoints = player1HealthPoints - 1;
        return newPlayer1HealthPoints;
      });
      return true;
    }
    return false;
  };

  const handleHitProbabilityTable1Change = (event, index) => {
    const newValue = parseFloat(event.target.value);

    if (!isNaN(newValue)) {
      const isValid = newValue > 0 && newValue < 1;
      const isGreaterThanPrevious =
        index === 0 || newValue > player1HittingChances[index - 1];
      const isLessThanNext =
        index === 3 || newValue < player1HittingChances[index + 1];
      const hasValidDifference =
        (index === 0 ||
          Math.abs(newValue - player1HittingChances[index - 1]) >= 0.05) &&
        (index === 3 ||
          Math.abs(newValue - player1HittingChances[index + 1]) >= 0.05);

      if (
        isValid &&
        isGreaterThanPrevious &&
        isLessThanNext &&
        hasValidDifference
      ) {
        setPlayer1HittingChances((prevValues) => {
          const temp = JSON.parse(JSON.stringify(prevValues));
          temp[index] = newValue;
          return temp;
        });
      }
    }
  };

  const handleHitProbabilityTable2Change = (event, index) => {
    const newValue = parseFloat(event.target.value);

    if (!isNaN(newValue)) {
      const isValid = newValue > 0 && newValue < 1;
      const isGreaterThanPrevious =
        index === 0 || newValue > player2HittingChances[index - 1];
      const isLessThanNext =
        index === 3 || newValue < player2HittingChances[index + 1];
      const hasValidDifference =
        (index === 0 ||
          Math.abs(newValue - player2HittingChances[index - 1]) >= 0.05) &&
        (index === 3 ||
          Math.abs(newValue - player2HittingChances[index + 1]) >= 0.05);

      if (
        isValid &&
        isGreaterThanPrevious &&
        isLessThanNext &&
        hasValidDifference
      ) {
        setPlayer2HittingChances((prevValues) => {
          const temp = JSON.parse(JSON.stringify(prevValues));
          temp[index] = newValue;
          return temp;
        });
      }
    }
  };

  const handleSetBarier = (index) => {
    setWalkIsAllow(false);
    const barriers = { 0: "A", 1: "B", 2: "C", 3: "D" };
    const botIndex = generateRandomInteger(0, 3);

    let player1IsShooted = false;
    let player2IsShooted = false;

    let isPlayer1Shooted = false;
    let isPlayer2Shooted = false;

    let indexStr = "" + index;
    let botIndexStr = "" + botIndex;

    if (index === botIndex) {
      setPlayer1Barrier(index);
      setPlayer2Barrier(botIndex);
      let plr1Shoot = player1Shoot(index);
      let plr2Shoot = player2Shoot(botIndex);
      setPlayer1BacklightCell({ row: botIndex, col: -1 });
      setPlayer2BacklightCell({ row: -1, col: botIndex });

      addMoveToHistory(
        plr1Shoot
          ? `Cho hit ${barriers[indexStr]} barrier`
          : `Cho missed ${barriers[indexStr]} barrier`
      );
      addMoveToHistory(
        plr2Shoot
          ? `Gat hit ${barriers[botIndexStr]} barrier`
          : `Gat missed ${barriers[botIndexStr]} barrier`
      );

      if (plr1Shoot) {
        addMoveToHistory(`Gat lost 1 health point`);
      }
      if (plr2Shoot) {
        addMoveToHistory(`Cho lost 1 health point`);
      }

      player1IsShooted = true;
      player2IsShooted = true;

      isPlayer1Shooted = plr1Shoot;
      isPlayer2Shooted = plr2Shoot;
    } else if (index < botIndex) {
      setPlayer1Barrier(index);
      setPlayer2Barrier(index);
      let plr1Shoot = player1Shoot(index);

      setPlayer1BacklightCell({ row: index, col: -1 });
      setPlayer2BacklightCell({ row: -1, col: botIndex });

      addMoveToHistory(
        plr1Shoot
          ? `Cho hit ${barriers[indexStr]} barrier`
          : `Cho missed  ${barriers[indexStr]} barrier`
      );

      if (plr1Shoot) {
        addMoveToHistory(`Gat lost 1 health point`);
      }

      player1IsShooted = true;

      isPlayer1Shooted = plr1Shoot;
    } else if (index > botIndex) {
      setPlayer1Barrier(botIndex);
      setPlayer2Barrier(botIndex);

      let plr2Shoot = player2Shoot(botIndex);

      setPlayer1BacklightCell({ row: index, col: -1 });
      setPlayer2BacklightCell({ row: -1, col: botIndex });

      addMoveToHistory(
        plr2Shoot
          ? `Gat hit ${barriers[botIndexStr]} barrier`
          : `Gat missed ${barriers[botIndexStr]} barrier`
      );

      if (plr2Shoot) {
        addMoveToHistory(`Cho lost 1 health point`);
      }

      player2IsShooted = true;

      isPlayer2Shooted = plr2Shoot;
    }

    setTimeout(() => {
      if (!isPlayer2Shooted && !isPlayer1Shooted) {
        setPlayer1Barrier(3);
        setPlayer2Barrier(3);
        if (player1IsShooted && !player2IsShooted) {
          let plr2Shoot = player2Shoot(3);

          addMoveToHistory(
            plr2Shoot
              ? `Gat shot second and hit the barrier with a D`
              : `Gat shot second and missed the barrier with a D`
          );

          if (plr2Shoot) {
            addMoveToHistory(`Cho lost 1 health point`);
          }
        }
        if (player2IsShooted && !player1IsShooted) {
          let plr1Shoot = player1Shoot(3);

          addMoveToHistory(
            plr1Shoot
              ? `Cho shot second and hit the barrier with a D`
              : `Cho shot second and missed the barrier with a D`
          );

          if (plr1Shoot) {
            addMoveToHistory(`Gat lost 1 health point`);
          }
        }
      }
      setWalkIsAllow(true);
    }, 1500);
  };

  const getMinMax = () => {
    if (minMaxPlayer1Value && minMaxPlayer2Value) {
      setMinMaxPlayer1Value(null);
      setMinMaxPlayer2Value(null);
    } else {
      setMinMaxPlayer1Value(minMaxPlayer1(matrix));
      setMinMaxPlayer2Value(minMaxPlayer2(matrix));
    }
  };

  if (!gameStarted) {
    return (
      <div>
        <StartMenu
          handleStartGame={handleStartGame}
          player1HittingChances={player1HittingChances}
          handleHitProbabilityTable1Change={handleHitProbabilityTable1Change}
          player2HittingChances={player2HittingChances}
          handleHitProbabilityTable2Change={handleHitProbabilityTable2Change}
        ></StartMenu>
      </div>
    );
  }

  if (gameStarted) {
    return (
      <div>
        <div>
          <div className="container">
          <Table
            table={table}
            minMaxPlayer1Value={minMaxPlayer1Value}
            minMaxPlayer2Value={minMaxPlayer2Value}
            player1BacklightCell={player1BacklightCell}
            player2BacklightCell={player2BacklightCell}
          ></Table>
          <div className="health-bar-action-buttons-containers">
            <HealthBar
              playerHealthPoints={player1HealthPoints}
              playerName={"Cho"}
              playerImage={player1ImageState}
              playerNumber={1}
            />
            </div>
            <div className="health-bar-action-buttons-containers1">
            <HealthBar
              playerHealthPoints={player2HealthPoints}
              playerName={"Gat"}
              playerImage={player2ImageState}
              playerNumber={2}
            />
          </div>
            <Barrier
              player1Barrier={player1Barrier}
              player1Name={"Cho"}
              player2Barrier={player2Barrier}
              player2Name={"Gat"}
              player2Image={player2ImageState}
              player1Image={player1ImageState}
            />
             <div class="action-buttons-container">
              <button
                type="button"
                className={
                  !walkIsAllow || actionButtonDisabled
                    ? "nes-btn is-disabled"
                    : "nes-btn is-warning"
                }
                disabled={!walkIsAllow || actionButtonDisabled}
                onClick={() => {
                  handleSetBarier(0);
                }}
              >
                A
              </button>
              <button
                type="button"
                className={
                  !walkIsAllow || actionButtonDisabled
                    ? "nes-btn is-disabled"
                    : "nes-btn is-warning"
                }
                disabled={!walkIsAllow || actionButtonDisabled}
                onClick={() => {
                  handleSetBarier(1);
                }}
              >
                B
              </button>
              <button
                type="button"
                className={
                  !walkIsAllow || actionButtonDisabled
                    ? "nes-btn is-disabled"
                    : "nes-btn is-warning"
                }
                disabled={!walkIsAllow || actionButtonDisabled}
                onClick={() => {
                  handleSetBarier(2);
                }}
              >
                C
              </button>
              <button
                type="button"
                className={
                  !walkIsAllow || actionButtonDisabled
                    ? "nes-btn is-disabled"
                    : "nes-btn is-warning"
                }
                disabled={!walkIsAllow || actionButtonDisabled}
                onClick={() => {
                  handleSetBarier(3);
                }}
              >
                D
              </button>
            </div>
            <div className="nesbutton-wrapper">
              <button type="button" class="nes-btn is-primary" onClick={getMinMax}>
                Get the optimal strategy
              </button>
              <button type="button" class="nes-btn is-error" onClick={handleResetGame}>
                Restart game
              </button>
            </div>
          </div>
        </div>

        <div>
          <Logs history={history} setHistory={setHistory}></Logs>
        </div>
      </div>
    );
  }
};

export default Main;
