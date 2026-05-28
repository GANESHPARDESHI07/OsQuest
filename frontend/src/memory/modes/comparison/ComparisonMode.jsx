import { useReducer }
from "react";

import ComparisonBoard
from "./ComparisonBoard";

import {
  fifoReducer,
  initialFIFOState
}
from "../fifo/fifoReducer";

import {
  lruReducer,
  initialLRUState
}
from "../lru/lruReducer";

function ComparisonMode({
  goBack
}) {

  const [
    fifoState,
    fifoDispatch
  ] = useReducer(

    fifoReducer,
    initialFIFOState
  );

  const [
    lruState,
    lruDispatch
  ] = useReducer(

    lruReducer,
    initialLRUState
  );

  function nextStepBoth() {

  // FIFO STEP

  if (
    fifoState.awaitingReplacement
  ) {

    fifoDispatch({

      type: "SELECT_FRAME",

      payload:
        fifoState.correctVictim,
    });

  }

  else {

    fifoDispatch({
      type: "NEXT_STEP"
    });
  }

  // LRU STEP

  if (
    lruState.awaitingReplacement
  ) {

    lruDispatch({

      type: "SELECT_FRAME",

      payload:
        lruState.correctVictim,
    });

  }

  else {

    lruDispatch({
      type: "NEXT_STEP"
    });
  }
}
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
        justify-between
        items-center
        mb-8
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

        <h1 className="
          text-4xl
          text-cyan-400
          font-bold
        ">

          FIFO vs LRU

        </h1>

      </div>

      

      <ComparisonBoard

        fifoState={fifoState}
        lruState={lruState}

        nextStepBoth={
          nextStepBoth
        }
      />

    </div>
  );
}

export default ComparisonMode;