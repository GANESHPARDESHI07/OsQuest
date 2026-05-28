import { useReducer, useEffect }
from "react";

import LRUBoard
from "./LRUBoard";

import {
  lruReducer,
  initialLRUState
}
from "./lruReducer";

function LRUMode({
  goBack
}) {

  const [state, dispatch] =
    useReducer(

      lruReducer,
      initialLRUState
    );

  // TIMER LOOP

  useEffect(() => {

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

  //CLEAR EFFECT
  useEffect(() => {

  if (
    state.activePage === null
  ) {
    return;
  }

  const timeout =
    setTimeout(() => {

      dispatch({
        type:
          "CLEAR_ACTIVE_PAGE"
      });

    }, 700);

  return () =>
    clearTimeout(timeout);

}, [state.activePage]);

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

          LRU PAGE REPLACEMENT

        </h1>

        <p className="
          text-zinc-400
          max-w-2xl
        ">

          Learn Least Recently Used
          replacement through memory
          access patterns and recency
          tracking.

        </p>

      </div>

      {/* BOARD */}

      <LRUBoard
        state={state}
        dispatch={dispatch}
      />

    </div>
  );
}

export default LRUMode;