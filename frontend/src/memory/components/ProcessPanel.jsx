import { allocateMemory }
from "../logic/memoryManager";

function ProcessPanel({
  state,
  dispatch
}) {

  return (

    <div className="p-4">

      <h2 className="
        text-xl
        mb-4
        text-cyan-400
      ">
        Incoming Processes
      </h2>

      <div className="
        flex
        flex-col
        gap-4
      ">

        {state.processQueue.map(process => (

          <div
            key={process.id}

            className="
              border
              border-cyan-500/30
              rounded-xl
              p-4
              bg-zinc-900
            "
          >

            <h3 className="
              text-lg
              font-bold
            ">
              Process P{process.pid}
            </h3>

            <p>
              Memory: {process.memory}B
            </p>

            <p>
              Priority: {process.priority}
            </p>

            <p>
              Timeout: {process.timeout}s
            </p>

            <button
              className="
                mt-4
                w-full
                py-2
                rounded-lg
                bg-cyan-500/20
                hover:bg-cyan-500/40
                border
                border-cyan-400
                transition-all
              "

              onClick={() => {

                const success = allocateMemory(
  process.pid,
  process.memory,
  state,
  dispatch
);
    if (success) {

  dispatch({
    type: "START_PROCESS",
    payload: process,
  });

  dispatch({
    type: "REMOVE_PROCESS",
    payload: process.id,
  });

  dispatch({
    type: "INCREASE_SCORE",
    payload: 10,
  });
}

              }}
            >
              Allocate
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ProcessPanel;