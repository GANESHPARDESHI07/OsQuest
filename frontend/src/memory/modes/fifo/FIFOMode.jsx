import { useReducer, useEffect }
from "react";

import FIFOBoard
from "./FIFOBoard";

import {
  fifoReducer,
  initialFIFOState
}
from "./fifoReducer";

function FIFOMode({ goBack }) {

  const [state, dispatch] = useReducer(
    fifoReducer,
    initialFIFOState
  );

  // TIMER LOOP

  useEffect(() => {

    // ONLY RUN TIMER
    // DURING REPLACEMENT MODE

    if (
      !state.awaitingReplacement
    ) {
      return;
    }

    const interval =
      setInterval(() => {

        dispatch({
          type: "TIMER_TICK"
        });

      }, 1000);

    return () =>
      clearInterval(interval);

  }, [state.awaitingReplacement]);

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      p-6
    ">

      {/* HEADER */}

      <div className="
        flex
        items-center
        justify-between
        mb-6
      ">

        <button

          onClick={goBack}

          className="
            px-4
            py-2
            rounded-lg
            border
            border-cyan-500/30
            hover:bg-cyan-500/10
            transition-all
          "
        >

          ← Back

        </button>

        <div className="
          text-right
        ">

          <p className="
            text-zinc-500
            text-sm
          ">
            LEVEL
          </p>

          <h2 className="
            text-2xl
            text-cyan-400
            font-bold
          ">
            {state.level}
          </h2>

        </div>

      </div>

      {/* TITLE */}

      <div className="
        mb-8
      ">

        <h1 className="
          text-4xl
          text-cyan-400
          font-bold
          mb-2
        ">

          FIFO PAGE REPLACEMENT

        </h1>

        <p className="
          text-zinc-400
          max-w-2xl
        ">

          Learn First-In-First-Out
          page replacement by managing
          memory frames and selecting
          the correct victim page.

        </p>

      </div>

      {/* MAIN BOARD */}

      <FIFOBoard
        state={state}
        dispatch={dispatch}
      />

    </div>
  );
}

export default FIFOMode;