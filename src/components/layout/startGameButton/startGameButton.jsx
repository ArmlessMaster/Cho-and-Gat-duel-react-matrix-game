import "./startGameButton.scss";

const StartGameButton = ({ value, onClick }) => {
  return <button className="nes-btn is-primary"  onClick={onClick}>Start</button>;
};

export default StartGameButton;