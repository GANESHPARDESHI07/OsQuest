export const initialBeladyState = {

  customSequence:
    "1,2,3,4,1,2,5,1,2,3,4,5",

  comparisonResults: [],

  frameCounts: [2, 3, 4],

  anomalyDetected: false,

  newFrameCount: "",

  message:
    "Run experiment to detect Belady anomaly.",
};

/* =========================
   FIFO
========================= */

function simulateFIFO(
  sequence,
  frameCount
) {

  let frames = [];

  let queue = [];

  let faults = 0;

  sequence.forEach(page => {

    // HIT

    if (
      frames.includes(page)
    ) {
      return;
    }

    faults++;

    // EMPTY SPACE

    if (
      frames.length <
      frameCount
    ) {

      frames.push(page);

      queue.push(page);

      return;
    }

    // FIFO REPLACEMENT

    const victim =
      queue.shift();

    frames =
      frames.map(frame =>

        frame === victim
          ? page
          : frame
      );

    queue.push(page);
  });

  return faults;
}

/* =========================
   LRU
========================= */

function simulateLRU(
  sequence,
  frameCount
) {

  let frames = [];

  let usage = {};

  let faults = 0;

  sequence.forEach(
    (page, index) => {

    // HIT

    if (
      frames.includes(page)
    ) {

      usage[page] = index;

      return;
    }

    faults++;

    // EMPTY SPACE

    if (
      frames.length <
      frameCount
    ) {

      frames.push(page);

      usage[page] = index;

      return;
    }

    // FIND LRU

    let lruPage =
      frames[0];

    frames.forEach(frame => {

      if (
        usage[frame] <
        usage[lruPage]
      ) {

        lruPage = frame;
      }
    });

    frames =
      frames.map(frame =>

        frame === lruPage
          ? page
          : frame
      );

    delete usage[lruPage];

    usage[page] = index;
  });

  return faults;
}

/* =========================
   OPTIMAL
========================= */

function simulateOptimal(
  sequence,
  frameCount
) {

  let frames = [];

  let faults = 0;

  sequence.forEach(
    (page, index) => {

    // HIT

    if (
      frames.includes(page)
    ) {
      return;
    }

    faults++;

    // EMPTY SPACE

    if (
      frames.length <
      frameCount
    ) {

      frames.push(page);

      return;
    }

    // FIND FUTURE USE

    let victim =
      frames[0];

    let farthest =
      -1;

    frames.forEach(frame => {

      const nextUse =
        sequence
          .slice(index + 1)
          .indexOf(frame);

      // NEVER USED AGAIN

      if (
        nextUse === -1
      ) {

        victim = frame;

        farthest = Infinity;

        return;
      }

      if (
        nextUse > farthest
      ) {

        farthest = nextUse;

        victim = frame;
      }
    });

    frames =
      frames.map(frame =>

        frame === victim
          ? page
          : frame
      );
  });

  return faults;
}

/* =========================
   REDUCER
========================= */

export function beladyReducer(
  state,
  action
) {

  switch (action.type) {

    /* =========================
       CUSTOM SEQUENCE
    ========================= */

    case "SET_CUSTOM_SEQUENCE": {

      return {

        ...state,

        customSequence:
          action.payload,
      };
    }

    /* =========================
       FRAME INPUT
    ========================= */

    case "SET_FRAME_INPUT": {

      return {

        ...state,

        newFrameCount:
          action.payload,
      };
    }

    /* =========================
       ADD FRAME COUNT
    ========================= */

    case "ADD_FRAME_COUNT": {

      const value =
        Number(
          state.newFrameCount
        );

      // INVALID

      if (

        !value ||

        state.frameCounts.includes(
          value
        )

      ) {

        return state;
      }

      return {

        ...state,

        frameCounts: [

          ...state.frameCounts,

          value

        ].sort((a,b)=>a-b),

        newFrameCount: "",
      };
    }

    /* =========================
       RUN EXPERIMENT
    ========================= */

    case "RUN_EXPERIMENT": {

      // PARSE USER INPUT

      const sequence =

        state.customSequence

          .split(",")

          .map(num =>
            Number(num.trim())
          )

          .filter(
            num => !isNaN(num)
          );

      const results = [];

      // RUN ALL ALGORITHMS

      state.frameCounts.forEach(
        count => {

        const fifoFaults =
          simulateFIFO(
            sequence,
            count
          );

        const lruFaults =
          simulateLRU(
            sequence,
            count
          );

        const optimalFaults =
          simulateOptimal(
            sequence,
            count
          );

        results.push({

          frameCount:
            count,

          fifo:
            fifoFaults,

          lru:
            lruFaults,

          optimal:
            optimalFaults,
        });
      });

      /* =========================
         BELADY DETECTION
      ========================= */

      let anomalyDetected =
        false;

      for (
        let i = 1;
        i < results.length;
        i++
      ) {

        if (

          results[i].fifo >

          results[i - 1].fifo

        ) {

          anomalyDetected =
            true;

          break;
        }
      }

      return {

        ...state,

        comparisonResults:
          results,

        anomalyDetected,

        message:

          anomalyDetected

          ? `
            Belady anomaly detected!
            FIFO faults increased
            with more frames.
          `

          : `
            No Belady anomaly
            detected.
          `,
      };
    }

    default:
      return state;
  }
}