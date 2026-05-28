import RunningProcesses
from "./RunningProcesses";

function InfoPanel({ state }) {

  return (

    <div className="p-4">

      <h2 className="
        text-2xl
        text-cyan-400
        mb-4
      ">
        SYSTEM LOGS
      </h2>

      <div className="
        flex
        flex-col
        gap-2
      ">

        {state.logs.map((log, index) => (

          <div
            key={index}

            className="
              bg-zinc-900
              border
              border-cyan-500/20
              rounded-lg
              p-2
              text-sm
            "
          >
            {log}

            <RunningProcesses
  runningProcesses={state.runningProcesses}
/>
          </div>

        ))}

      </div>

    </div>
  );
}

export default InfoPanel;