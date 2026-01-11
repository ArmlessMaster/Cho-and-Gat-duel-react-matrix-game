import "./Table.scss";

const Table = ({
  table,
  caption,
  minMaxPlayer1Value,
  minMaxPlayer2Value,
  player1BacklightCell,
  player2BacklightCell,
}) => {
  return (
    table.length > 0 && (
      <div className="nes-table-responsive table-content">
        <table className="nes-table is-bordered is-centered table-math is-dark">
          <caption>{caption}</caption>
          <tbody>
            {table.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, columnIndex) => {
                  let cellStyles = { background: undefined };

                  if (player1BacklightCell && player2BacklightCell) {
                    const isBacklightPlayer1 =
                      rowIndex - 1 === player1BacklightCell.row &&
                      columnIndex - 1 === player1BacklightCell.col;
                    const isBacklightPlayer2 =
                      rowIndex - 1 === player2BacklightCell.row &&
                      columnIndex - 1 === player2BacklightCell.col;
                    const isBacklightPlayer2EquivisBacklightPlayer1 =
                      player1BacklightCell.row === player2BacklightCell.row &&
                      player1BacklightCell.col === player2BacklightCell.col &&
                      rowIndex - 1 === player2BacklightCell.row &&
                      columnIndex - 1 === player2BacklightCell.col;
                    if (isBacklightPlayer1) {
                      cellStyles.background = "#135200";
                    }
                    if (isBacklightPlayer2) {
                      cellStyles.background = "#520000";
                    }
                    if (isBacklightPlayer2EquivisBacklightPlayer1) {
                      cellStyles.background = "#524e00";
                    }
                  }


                  if (minMaxPlayer1Value && minMaxPlayer2Value) {
                    const isMinMaxPlayer1 =
                      rowIndex - 1 === minMaxPlayer1Value.minMax.row &&
                      columnIndex - 1 === minMaxPlayer1Value.minMax.col;
                    if (isMinMaxPlayer1) {
                      cellStyles.background = "#005230";
                    }
                  }

                  if (Array.isArray(cell)) {
                    return (
                      <td key={columnIndex} style={cellStyles}>
                        {cell[0]}
                        <br />
                        {cell[1]}
                      </td>
                    );
                  } else {
                    return (
                      <td key={columnIndex} style={cellStyles}>
                        {cell}
                      </td>
                    );
                  }
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  );
};

export default Table;
