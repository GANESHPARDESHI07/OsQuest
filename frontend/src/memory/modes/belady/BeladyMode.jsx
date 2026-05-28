import { useReducer }
from "react";

import BeladyBoard
from "./BeladyBoard";

import {

  beladyReducer,
  initialBeladyState

} from "./beladyReducer";

function BeladyMode({

  goBack

}) {

  const [state, dispatch]
    = useReducer(

      beladyReducer,
      initialBeladyState
    );

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      p-6
    ">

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

          BELADY ANOMALY LAB

        </h1>

      </div>

      <BeladyBoard

        state={state}
        dispatch={dispatch}

      />

    </div>
  );
}

export default BeladyMode;