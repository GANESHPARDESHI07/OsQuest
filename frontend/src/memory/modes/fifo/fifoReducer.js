import { fifoLevels }
from "./fifoLevels";

const firstLevel =
  fifoLevels[0];

export const initialFIFOState = {

  level: firstLevel.level,

  frameCount:
    firstLevel.frameCount,

  frames: Array(
    firstLevel.frameCount
  ).fill(null),

  queue: [],

  pageSequence:
    firstLevel.sequence,

  currentIndex: 0,

  currentPage:
    firstLevel.sequence[0],

  faults: 0,

  hits: 0,

  score: 0,

  selectedFrame: null,

  awaitingReplacement: false,

  correctVictim: null,

  levelComplete: false,

  status: "WAITING",
  decisionTimer: 5,
  history: [],

  message:firstLevel.description,
  lastAction: null,
};

export function fifoReducer(
  state,
  action
) {

  switch (action.type) {

    // timer tric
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
        "Too slow! FIFO replacement missed.",
    };
  }

  return {

    ...state,

    decisionTimer:
      state.decisionTimer - 1,
  };
}

    // NEXT STEP

    case "NEXT_STEP": {


      

      // SIMULATION COMPLETE

      if (
        state.currentIndex >=
        state.pageSequence.length
      ) {

        return {

  ...state,

  status: "COMPLETE",

  levelComplete: true,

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

          hits: state.hits + 1,

          currentIndex:
            state.currentIndex + 1,

          currentPage:
            state.pageSequence[
              state.currentIndex + 1
            ],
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

      let updatedQueue = [
        ...state.queue
      ];

      // EMPTY FRAME AVAILABLE

      const emptyIndex =
        updatedFrames.indexOf(null);

      if (emptyIndex !== -1) {

        updatedFrames[
          emptyIndex
        ] = page;

        updatedQueue.push(page);

        return {

          ...state,

          frames: updatedFrames,

          queue: updatedQueue,

          faults:
            state.faults + 1,

          currentIndex:
            state.currentIndex + 1,

          currentPage:
            state.pageSequence[
              state.currentIndex + 1
            ],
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

      // MEMORY FULL

      const victim =
        updatedQueue[0];

      return {

        ...state,

        awaitingReplacement: true,
        

        correctVictim: victim,
        lastAction: "AWAITING_SELECTION",

        message:
          `Select FIFO victim for page ${page}`,
      };
    }

    // FRAME SELECTION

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
            
            lastAction: "WRONG_SELECTION",
            decisionTimer: 5,

          message:
            `Wrong replacement! FIFO wanted ${state.correctVictim}`,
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

      const updatedQueue = [
        ...state.queue
      ];

      updatedQueue.shift();

      updatedQueue.push(
        incomingPage
      );

      return {

        ...state,

        frames: updatedFrames,

        queue: updatedQueue,

        faults:
          state.faults + 1,

        score:
          state.score + 10,

        awaitingReplacement: false,

        correctVictim: null,

        currentIndex:
          state.currentIndex + 1,

        currentPage:
  state.pageSequence[
    state.currentIndex + 1
  ] ?? null,
          lastAction: "CORRECT_SELECTION",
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
          "Correct FIFO replacement",
      };
    }

    // NEXT LEVEL

    case "NEXT_LEVEL": {

      const nextLevel =
        fifoLevels[state.level];

      if (!nextLevel) {
        return state;
      }

      return {

        level:
          nextLevel.level,

        frameCount:
          nextLevel.frameCount,

        frames: Array(
          nextLevel.frameCount
        ).fill(null),

        queue: [],

        pageSequence:
          nextLevel.sequence,

        currentIndex: 0,

        currentPage:
          nextLevel.sequence[0],

        faults: 0,

        hits: 0,

        score: state.score,

        selectedFrame: null,

        awaitingReplacement: false,

        correctVictim: null,

        levelComplete: false,

        status: "WAITING",
        lastAction: null,

        message:
          nextLevel.description,
      };
    }

    default:
      return state;
  }
}