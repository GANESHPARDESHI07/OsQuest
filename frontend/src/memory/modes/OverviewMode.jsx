import { useReducer } from "react";

import ProcessPanel from "../components/ProcessPanel";
import RamView from "../components/RamView";
import InfoPanel from "../components/InfoPanel";
import StatusBar from "../components/StatusBar";
import { useEffect } from "react";

import { generateProcess }
from "../logic/generateProcesses";
import {
  memoryReducer,
  initialState
} from "../logic/memoryReducer";

function OverviewMode() {

  const [state, dispatch] = useReducer(
    memoryReducer,
    initialState
  );
useEffect(() => {

  const timer = setInterval(() => {

    dispatch({
      type: "TICK_RUNNING_PROCESSES"
    });

  }, 1000);

  return () => clearInterval(timer);

}, []);

useEffect(() => {

  state.runningProcesses.forEach(process => {

     if (process.duration <= 0) {

  dispatch({

    type: "TERMINATE_PROCESS",

    payload: {
      pid: process.pid
    }
  });

  dispatch({

    type: "DEALLOCATE_PROCESS",

    payload: {
      pid: process.pid
    }
  });
}

  });

}, [state.runningProcesses]);

  useEffect(() => {

  const interval = setInterval(() => {

    if (state.processQueue.length < 5) {

      dispatch({
        type: "ADD_PROCESS",
        payload: generateProcess(),
      });

    }

  }, 5000);

  

  return () => clearInterval(interval);

}, [state.processQueue.length]);

  return (

    <div className="
      min-h-screen
      bg-black
      text-white
      flex
      flex-col
    ">
        

      {/* HEADER */}

      <div className="
        p-4
        border-b
        border-cyan-500/30
      ">

        <h1 className="
          text-4xl
          font-bold
          tracking-wider
          text-cyan-400
        ">
          MEMORY COMMAND CENTER
        </h1>

      </div>

      {/* MAIN AREA */}

      <div className="
        flex
        flex-1
        overflow-hidden
      ">

        {/* LEFT */}

        <div className="
          w-[22%]
          border-r
          border-cyan-500/20
          overflow-y-auto
          max-h-[calc(100vh-140px)]
        ">

          <ProcessPanel
            state={state}
            dispatch={dispatch}
          />

        </div>

        {/* CENTER */}

        <div className="
          flex-1
          overflow-auto
        ">

          <RamView ram={state.ram} />

        </div>

        {/* RIGHT */}

        <div className="
          w-[25%]
          border-l
          border-cyan-500/20
          overflow-y-auto
          max-h-[calc(100vh-140px)]
        ">

          <InfoPanel state={state} />

        </div>

      </div>

      {/* BOTTOM */}

      <StatusBar state={state} />

    </div>
  );
}

export default OverviewMode;