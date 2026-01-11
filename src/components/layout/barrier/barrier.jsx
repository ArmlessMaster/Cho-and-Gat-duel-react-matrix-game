import "./barrier.scss";
import backgroundImage from "../../../images/forest.jpg"
import sable from "../../../images/sable.png"
const Barrier = ({
  player1Barrier,
  player2Barrier,
  player1Name,
  player2Name,
  player1Image,
  player2Image
}) => {
  const barriers = {
    0: <img className="sable-content" src={sable} />,
    1: <img className="sable-content" src={sable}  />,
    2: <img className="sable-content" src={sable}  />,
    3: <img className="sable-content" src={sable}  />
  };

  if (player1Barrier === null && player2Barrier === null) {
    return (
    <div className="game-container">
        <img className="background-image" src={backgroundImage} />
        <div className="barrier-container">
        <div style={{color: "white"}} className="first"><span>TAKE THE FIRST STEP</span></div>
        </div>
      </div>
    )
  }

  return (
      <div className="game-container">
        <img className="background-image" src={backgroundImage}></img>
        <div className="barrier-container" style={{marginTop: "47%"}}>
          <div className="barrier">
            {["0", "1", "2", "3"].map((item) => (
              <span className="span-wrapper" key={item}>
                
                {player1Barrier + "" === item + "" ? (
                  <>
                    <div className="image-wrapper">
                      <span className="player-span">
                        {player1Name}
                      </span>
                      <img src={player1Image} className="heroes-image" alt="Player 1" />
                    </div>
                  </>
                  
                ) : (
                  ""
                )}
                {barriers[item]}{" "}
              </span>
            ))}
          </div>

          <div className="barrier">
            {["3", "2", "1", "0"].map((item) => (
              <span className="span-wrapper" key={item}>
                {barriers[item]}{" "}
                {player2Barrier + "" === item + "" ? (
                  <>
                    <div className="image-wrapper">
                    <span className="player-span1">
                        {player2Name}
                      </span>
                      <img src={player2Image} className="heroes1-image" alt="Player 2" />
                      
                    </div>
                  </>
                ) : (
                  ""
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
  );
};

export default Barrier;
