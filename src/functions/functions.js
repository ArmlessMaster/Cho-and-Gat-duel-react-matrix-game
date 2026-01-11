export const generateSurvivalMatrixOfTwoPlayers = (
  player1HittingChances,
  player2HittingChances
) => {
  if (player1HittingChances.length !== player2HittingChances.length) {
    throw new Error(
      `Arrays player1HittingChances and player2HittingChances must be equal.\nplayer1HittingChances: ${player1HittingChances} \nplayer2HittingChances: ${player2HittingChances}`
    );
  }
  if (
    Math.max(...player1HittingChances) > 1 ||
    Math.max(...player2HittingChances) > 1 ||
    Math.min(...player1HittingChances) < 0 ||
    Math.min(...player2HittingChances) < 0
  ) {
    throw new Error(
      `Hit chances cannot be greater than 1 and less then 1.\nplayer1HittingChances: ${player1HittingChances} \nplayer2HittingChances: ${player2HittingChances}`
    );
  }

  let D1 = player2HittingChances[0];
  let D2 = player2HittingChances[1];
  let D3 = player2HittingChances[2];
  let D4 = player2HittingChances[3];

  let P1 = player1HittingChances[0];
  let P2 = player1HittingChances[1];
  let P3 = player1HittingChances[2];
  let P4 = player1HittingChances[3];

  const survivalMatrixOfTwoPlayers = [
    [
      { player1: 1 - D1, player2: 1 - P1 },
      { player1: P1 + (1 - P1) * (1 - D4), player2: 1 - P1 },
      { player1: P1 + (1 - P1) * (1 - D4), player2: 1 - P1 },
      { player1: P1 + (1 - P1) * (1 - D4), player2: 1 - P1 },
    ],
    [
      { player1: 1 - D1, player2: D1 + (1 - D1) * (1 - P4) },
      { player1: 1 - D2, player2: 1 - P2 },
      { player1: P2 + (1 - P2) * (1 - D4), player2: 1 - P2 },
      { player1: P2 + (1 - P2) * (1 - D4), player2: 1 - P2 },
    ],
    [
      { player1: 1 - D1, player2: D1 + (1 - D1) * (1 - P4) },
      { player1: 1 - D2, player2: D2 + (1 - D2) * (1 - P4) },
      { player1: 1 - D3, player2: 1 - P3 },
      { player1: P3 + (1 - P3) * (1 - D4), player2: 1 - P3 },
    ],
    [
      { player1: 1 - D1, player2: D1 + (1 - D1) * (1 - P4) },
      { player1: 1 - D2, player2: D2 + (1 - D2) * (1 - P4) },
      { player1: 1 - D3, player2: D3 + (1 - D3) * (1 - P4) },
      { player1: 1 - D4, player2: 1 - P4 },
    ],
  ];

  for (let i = 0; i < survivalMatrixOfTwoPlayers.length; i++) {
    for (let j = 0; j < survivalMatrixOfTwoPlayers[i].length; j++) {
      survivalMatrixOfTwoPlayers[i][j].player1 =
        Math.round(survivalMatrixOfTwoPlayers[i][j].player1 * 100) / 100;
      survivalMatrixOfTwoPlayers[i][j].player2 =
        Math.round(survivalMatrixOfTwoPlayers[i][j].player2 * 100) / 100;
    }
  }

  return survivalMatrixOfTwoPlayers;
};

export const survivalMatrixOfTwoPlayersToTable = (
  survivalMatrixOfTwoPlayers,
  player1Name = "Cho",
  player2Name = "Gat"
) => {
  if (!survivalMatrixOfTwoPlayers) {
    throw new Error(
      `Matrix survivalMatrixOfTwoPlayers is empty: survivalMatrixOfTwoPlayers: ${survivalMatrixOfTwoPlayers}`
    );
  }

  let table = [
    [[`${player1Name}`, `${player2Name}`], `A`, `B`, `C`, `D`],
    [
      `A`,
      [
        `${survivalMatrixOfTwoPlayers[0][0].player1}`,
        `${survivalMatrixOfTwoPlayers[0][0].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[0][1].player1}`,
        `${survivalMatrixOfTwoPlayers[0][1].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[0][2].player1}`,
        `${survivalMatrixOfTwoPlayers[0][2].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[0][3].player1}`,
        `${survivalMatrixOfTwoPlayers[0][3].player2}`,
      ],
    ],
    [
      `B`,
      [
        `${survivalMatrixOfTwoPlayers[1][0].player1}`,
        `${survivalMatrixOfTwoPlayers[1][0].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[1][1].player1}`,
        `${survivalMatrixOfTwoPlayers[1][1].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[1][2].player1}`,
        `${survivalMatrixOfTwoPlayers[1][2].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[1][3].player1}`,
        `${survivalMatrixOfTwoPlayers[1][3].player2}`,
      ],
    ],
    [
      `C`,
      [
        `${survivalMatrixOfTwoPlayers[2][0].player1}`,
        `${survivalMatrixOfTwoPlayers[2][0].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[2][1].player1}`,
        `${survivalMatrixOfTwoPlayers[2][1].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[2][2].player1}`,
        `${survivalMatrixOfTwoPlayers[2][2].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[2][3].player1}`,
        `${survivalMatrixOfTwoPlayers[2][3].player2}`,
      ],
    ],
    [
      `D`,
      [
        `${survivalMatrixOfTwoPlayers[3][0].player1}`,
        `${survivalMatrixOfTwoPlayers[3][0].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[3][1].player1}`,
        `${survivalMatrixOfTwoPlayers[3][1].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[3][2].player1}`,
        `${survivalMatrixOfTwoPlayers[3][2].player2}`,
      ],
      [
        `${survivalMatrixOfTwoPlayers[3][3].player1}`,
        `${survivalMatrixOfTwoPlayers[3][3].player2}`,
      ],
    ],
  ];

  return table;
};

export const generateRandomInteger = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const minMaxPlayer1 = (survivalMatrixOfTwoPlayers) => {
  let arrayMin = [];
  for (let i = 0; i < survivalMatrixOfTwoPlayers.length; i++) {
    let min = {
      row: i,
      col: 0,
      player1: survivalMatrixOfTwoPlayers[i][0].player1,
      player2: survivalMatrixOfTwoPlayers[i][0].player2,
    };
    for (let j = 0; j < survivalMatrixOfTwoPlayers[i].length; j++) {
      if (survivalMatrixOfTwoPlayers[i][j].player1 > min.player1) {
        min = {
          row: i,
          col: j,
          player1: survivalMatrixOfTwoPlayers[i][j].player1,
          player2: survivalMatrixOfTwoPlayers[i][j].player2,
        };
      }
    }
    arrayMin.push(min);
  }
  let minMax = arrayMin[0];
  for (let i = 0; i < arrayMin.length; i++) {
    if (minMax.player2 > arrayMin[i].player2) {
      minMax = arrayMin[i];
    }
  }

  // minMax = {
  //   row: -1,
  //   col: minMax.col,
  //   player1: minMax.player1
  // }

  return { minMax, arrayMin };
};

export const minMaxPlayer2 = (survivalMatrixOfTwoPlayers) => {
  let arrayMin = [];
  for (let i = 0; i < survivalMatrixOfTwoPlayers.length; i++) {
    let min = {
      row: 0,
      col: i,
      player2: survivalMatrixOfTwoPlayers[0][i].player2,
    };
    for (let j = 0; j < survivalMatrixOfTwoPlayers[i].length; j++) {
      if (survivalMatrixOfTwoPlayers[j][i].player2 > min.player2) {
        min = {
          row: j,
          col: i,
          player2: survivalMatrixOfTwoPlayers[j][i].player2,
        };
      }
    }
    arrayMin.push(min);
  }
  let minMax = arrayMin[0];
  for (let i = 0; i < arrayMin.length; i++) {
    if (minMax.player2 > arrayMin[i].player2) {
      minMax = arrayMin[i];
    }
  }

  // minMax = {
  //   row: minMax.row,
  //   col: -1,
  //   player2: minMax.player2
  // }
  
  return { minMax, arrayMin };
};

export const maxMin = (survivalMatrixOfTwoPlayers) => {
  let arrayMax = [];
  for (let i = 0; i < survivalMatrixOfTwoPlayers.length; i++) {
    let min = {
      row: 0,
      col: i,
      player2: survivalMatrixOfTwoPlayers[0][i].player2,
    };
    for (let j = 0; j < survivalMatrixOfTwoPlayers[i].length; j++) {
      if (survivalMatrixOfTwoPlayers[j][i].player2 > min.player2) {
        min = {
          row: j,
          col: i,
          player2: survivalMatrixOfTwoPlayers[j][i].player2,
        };
      }
    }
    arrayMax.push(min);
  }
  let maxMin = arrayMax[0];
  for (let i = 0; i < arrayMax.length; i++) {
    if (maxMin.player2 > arrayMax[i].player2) {
      maxMin = arrayMax[i];
    }
  }
  return { maxMin: maxMin, arrayMax: arrayMax };
};

export const formatDate = (hh, mm, ss) => {
  if (hh < 10) {
    hh = "0" + hh;
  }
  if (mm < 10) {
    mm = "0" + mm;
  }
  if (ss < 10) {
    ss = "0" + ss;
  }
  // This formats your string to HH:MM:SS
  var t = hh + ":" + mm + ":" + ss;
  return t;
};
