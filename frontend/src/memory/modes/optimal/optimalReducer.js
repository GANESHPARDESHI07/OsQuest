import { optimalLevels }
from "./optimalLevels";

export const initialOptimalState = {

  level: 1,

  frameCount: 3,

  frames: [null, null, null],

  currentIndex: 0,

  currentPage: 7,

  pageSequence: [
    7,0,1,2,0,3,0,4
  ],

  faults: 0,

  hits: 0,

  score: 0,

  futureDistances: {},

  awaitingReplacement: false,

  correctVictim: null,
  

  message:
    "Press NEXT STEP",

  history: [],
  levelComplete: false,
};

function calculateFutureDistances(

  frames,
  sequence,
  currentIndex

) {

  const distances = {};

  frames.forEach(page => {

    if (page === null) {
      return;
    }

    const futureIndex =
      sequence
      .slice(currentIndex + 1)
      .indexOf(page);

    distances[page] =

      futureIndex === -1

        ? Infinity

        : futureIndex + 1;
  });

  return distances;
}

export function optimalReducer(
  state,
  action
) {

  switch (action.type) {

    case "NEXT_STEP": {

      const page =

  state.pageSequence[
    state.currentIndex
  ];

// FINISHED

if (
  state.currentIndex >=
  state.pageSequence.length
) {

  return {

  ...state,

  levelComplete: true,

  message:
    "Level Complete!",
};
}

// PAGE HIT

if (
  state.frames.includes(page)
) {

  const updatedDistances =
    calculateFutureDistances(

      state.frames,

      state.pageSequence,

      state.currentIndex
    );

  return {

    ...state,

    hits:
      state.hits + 1,

    currentIndex:
      state.currentIndex + 1,

    currentPage:
      state.pageSequence[
        state.currentIndex + 1
      ],

    futureDistances:
      updatedDistances,

    history: [

      ...state.history,

      {
        step:
          state.currentIndex,

        page,

        result: "HIT",
      }
    ],

    message:
      `PAGE HIT: ${page}`,
  };
}

// PAGE FAULT

let updatedFrames = [
  ...state.frames
];

// EMPTY FRAME EXISTS

const emptyIndex =
  updatedFrames.indexOf(null);

if (emptyIndex !== -1) {

  updatedFrames[
    emptyIndex
  ] = page;

  const updatedDistances =
    calculateFutureDistances(

      updatedFrames,

      state.pageSequence,

      state.currentIndex
    );

  return {

    ...state,

    frames:
      updatedFrames,

    faults:
      state.faults + 1,

    currentIndex:
      state.currentIndex + 1,

    currentPage:
      state.pageSequence[
        state.currentIndex + 1
      ],

    futureDistances:
      updatedDistances,

    history: [

      ...state.history,

      {
        step:
          state.currentIndex,

        page,

        result: "FAULT",
      }
    ],

    message:
      `PAGE FAULT: ${page}`,
  };
}

// MEMORY FULL

const distances =
  calculateFutureDistances(

    state.frames,

    state.pageSequence,

    state.currentIndex
  );

// FIND OPTIMAL VICTIM

let victim = null;

let maxDistance = -1;

Object.entries(
  distances
).forEach(([page, distance]) => {

  if (
    distance > maxDistance
  ) {

    maxDistance =
      distance;

    victim =
      Number(page);
  }
});

return {

  ...state,

  futureDistances:
    distances,

  awaitingReplacement: true,

  correctVictim:
    victim,

  message:
    `Select page used farthest in future`,
};
    }

    case "SELECT_FRAME": {

      const selected =
  action.payload;

// WRONG SELECTION

if (
  selected !==
  state.correctVictim
) {

  return {

    ...state,

    score:
      Math.max(
        0,
        state.score - 5
      ),

    message:
      `Wrong choice! Optimal wanted ${state.correctVictim}`,
  };
}

// CORRECT SELECTION

const incomingPage =
  state.pageSequence[
    state.currentIndex
  ];

const updatedFrames =
  state.frames.map(frame =>

    frame === selected

      ? incomingPage

      : frame
  );

const updatedDistances =
  calculateFutureDistances(

    updatedFrames,

    state.pageSequence,

    state.currentIndex
  );

return {

  ...state,

  frames:
    updatedFrames,

  faults:
    state.faults + 1,

  score:
    state.score + 10,

  currentIndex:
    state.currentIndex + 1,

  currentPage:
    state.pageSequence[
      state.currentIndex + 1
    ],

  futureDistances:
    updatedDistances,

  awaitingReplacement: false,

  correctVictim: null,

  history: [

    ...state.history,

    {
      step:
        state.currentIndex,

      page:
        incomingPage,

      result: "FAULT",
    }
  ],

  message:
    `Correct Optimal replacement`,
};
    }

    case "NEXT_LEVEL": {

  const nextLevel =
    optimalLevels[
      state.level
    ];

  // NO MORE LEVELS

  if (!nextLevel) {

    return {

      ...state,

      message:
        "All levels complete!",
    };
  }

  return {

    level:
      nextLevel.level,

    frameCount:
      nextLevel.frameCount,

    frames: Array(

      nextLevel.frameCount

    ).fill(null),

    currentIndex: 0,

    currentPage:
      nextLevel.sequence[0],

    pageSequence:
      nextLevel.sequence,

    faults: 0,

    hits: 0,

    score:
      state.score,

    futureDistances: {},

    awaitingReplacement: false,

    correctVictim: null,

    history: [],

    levelComplete: false,

    message:
      nextLevel.description,
  };
}

    default:
      return state;
  }
}