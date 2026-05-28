import { useReducer }
from "react";

import OptimalBoard
from "./OptimalBoard";

import {

  optimalReducer,
  initialOptimalState

} from "./optimalReducer";

function OptimalMode({

  goBack

}) {

  const [state, dispatch]
    = useReducer(

      optimalReducer,
      initialOptimalState
    );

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

          OPTIMAL PAGE REPLACEMENT

        </h1>

      </div>

      <OptimalBoard

        state={state}
        dispatch={dispatch}

      />

    </div>
  );
}

export default OptimalMode;