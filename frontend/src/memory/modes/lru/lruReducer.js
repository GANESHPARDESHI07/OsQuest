import { lruLevels }
from "./lruLevels";

export const initialLRUState = {

  level: 1,

  frameCount: 3,

  frames: [null, null, null],

  pageSequence: [
    7,0,1,2,0,3,0,4
  ],

  currentIndex: 0,

  currentPage: 7,

  faults: 0,

  hits: 0,

  score: 0,

  usageHistory: {},

  awaitingReplacement: false,

  correctVictim: null,

  lastAction: null,

  levelComplete: false,

  status: "WAITING",

  message:
    "Learn Least Recently Used replacement.",

    activePage: null,
    history: [],

  decisionTimer: 5,
};

export function lruReducer(
  state,
  action
) {

  switch (action.type) {

    case "NEXT_STEP": {

      // COMPLETE

      if (
        state.currentIndex >=
        state.pageSequence.length
      ) {

        return {

  ...state,

  levelComplete: true,

  status: "COMPLETE",

  message:
    "Level Complete!",
};
      }

      const page =
        state.pageSequence[
          state.currentIndex
        ];

      // PAGE HIT

      if (
        state.frames.includes(page)
      ) {

        return {

          ...state,

          hits:
            state.hits + 1,
            activePage: page,

          usageHistory: {

            ...state.usageHistory,

            [page]:
              state.currentIndex,
          },

          currentIndex:
            state.currentIndex + 1,

          currentPage:
            state.pageSequence[
              state.currentIndex + 1
            ] ?? null,

          lastAction: "HIT",

          message:
            `PAGE HIT: ${page}`,

            history: [

  ...state.history,

  {

    step:
      state.currentIndex,

    page,

    result: "HIT",
  }
],
        };
      }

      // PAGE FAULT

      let updatedFrames = [
        ...state.frames
      ];

      const emptyIndex =
        updatedFrames.indexOf(null);

      // EMPTY FRAME EXISTS

      if (emptyIndex !== -1) {

        updatedFrames[
          emptyIndex
        ] = page;

        return {

          ...state,

          frames:
            updatedFrames,

          faults:
            state.faults + 1,

          usageHistory: {

            ...state.usageHistory,

            [page]:
              state.currentIndex,
          },

          currentIndex:
            state.currentIndex + 1,

          currentPage:
            state.pageSequence[
              state.currentIndex + 1
            ] ?? null,

          lastAction: "FAULT",

          message:
            `PAGE FAULT: ${page}`,

            history: [

  ...state.history,

  {

    step:
      state.currentIndex,

    page,

    result: "FAULT",
  }
],
        };
      }

      // FIND LRU PAGE

      let lruPage =
        state.frames[0];

      let oldestUsage =
        state.usageHistory[
          lruPage
        ];

      state.frames.forEach(page => {

        if (
          state.usageHistory[
            page
          ] < oldestUsage
        ) {

          oldestUsage =
            state.usageHistory[
              page
            ];

          lruPage = page;
        }
      });

      return {

        ...state,

        awaitingReplacement: true,

        correctVictim:
          lruPage,

        lastAction:
          "AWAITING_SELECTION",

        message:
          `Select LRU victim for page ${page}`,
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
            activePage:
  incomingPage,

          lastAction:
            "WRONG_SELECTION",

          message:
            `Wrong replacement! LRU wanted ${state.correctVictim}`,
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

      return {

        ...state,

        frames:
          updatedFrames,

        faults:
          state.faults + 1,

        score:
          state.score + 10,

        awaitingReplacement: false,

        correctVictim: null,

        usageHistory: {

          ...state.usageHistory,

          [incomingPage]:
            state.currentIndex,
        },

        currentIndex:
          state.currentIndex + 1,

        currentPage:
          state.pageSequence[
            state.currentIndex + 1
          ] ?? null,

        lastAction:
          "CORRECT_SELECTION",

        decisionTimer: 5,

        message:
          "Correct LRU replacement",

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
      };
    }


    case "CLEAR_ACTIVE_PAGE": {

  return {

    ...state,

    activePage: null,
  };
}

    case "TIMER_TICK": {

      if (
        !state.awaitingReplacement
      ) {

        return state;
      }

      // TIMER EXPIRED

      if (
        state.decisionTimer <= 1
      ) {

        return {

          ...state,

          decisionTimer: 5,

          awaitingReplacement: false,

          score:
            Math.max(
              0,
              state.score - 10
            ),

          faults:
            state.faults + 1,

          lastAction:
            "WRONG_SELECTION",

          currentIndex:
            state.currentIndex + 1,

          currentPage:
            state.pageSequence[
              state.currentIndex + 1
            ] ?? null,

          message:
            "Too slow! LRU replacement missed.",
        };
      }

      return {

        ...state,

        decisionTimer:
          state.decisionTimer - 1,
      };
    }

    case "NEXT_LEVEL": {

  const nextLevel =
    lruLevels[
      state.level
    ];

  // FINISHED ALL LEVELS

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

    pageSequence:
      nextLevel.sequence,

    currentIndex: 0,

    currentPage:
      nextLevel.sequence[0],

    faults: 0,

    hits: 0,

    score:
      state.score,

    usageHistory: {},

    awaitingReplacement: false,

    correctVictim: null,

    lastAction: null,

    levelComplete: false,

    decisionTimer: 5,

    activePage: null,

    history: [],

    status: "WAITING",

    message:
      nextLevel.description,
  };
}

    default:
      return state;
  }
}