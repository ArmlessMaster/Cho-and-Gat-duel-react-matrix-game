import "./healthBar.scss";

const HealthBar = ({
  playerHealthPoints,
  playerName,
  playerImage,
  playerNumber,
}) => {
  return (
    <div
      className={
        playerNumber === 1
          ? "nes-container is-rounded health-bar-container"
          : "nes-container is-rounded health-bar-container-reverse"
      }
    >
      <div className="health-bar-player-personal-info">
        <div className="health-bar-player-name">
          <span>{playerName}&nbsp;</span>
        </div>
        <div
          className={
            playerNumber === 1
              ? "health-bar-player-image"
              : "health-bar-player-image-reverse"
          }
        >
          <img alt={`playerImage`} src={playerImage} />
        </div>
      </div>
      <div className="health-bar">
        {Array(3)
          .fill(0)
          .map((_, index) => index + 1)
          .map((item, jIndex) => {
            if (jIndex < playerHealthPoints) {
              return <span className="nes-icon is-large heart"></span>;
            }
            if (playerHealthPoints === 0) {
              return <span className="nes-icon is-large heart is-empty"></span>;
            } else {
              return (
                <span className="nes-icon is-large is-transparent heart"></span>
              );
            }
          })}
      </div>
    </div>
  );
};

export default HealthBar;
