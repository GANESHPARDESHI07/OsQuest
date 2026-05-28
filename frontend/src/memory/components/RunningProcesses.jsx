function RunningProcesses({ runningProcesses }) {

  return (

    <div className="mt-8">

      <h2 className="
        text-xl
        text-cyan-400
        mb-4
      ">
        RUNNING PROCESSES
      </h2>

      <div className="
        flex
        flex-col
        gap-3
      ">

        {runningProcesses.map(process => (

          <div
            key={process.id}

            className="
              bg-zinc-900
              border
              border-cyan-500/20
              rounded-xl
              p-3
            "
          >

            <div className="
              flex
              justify-between
              mb-2
            ">

              <p>
                P{process.pid}
              </p>

              <p>
                {process.duration}s
              </p>

            </div>

            <div className="
              h-2
              rounded-full
              bg-zinc-700
              overflow-hidden
            ">

              <div
                className="
                  h-full
                  bg-cyan-400
                "

                style={{
                  width: `${
                    (process.duration / 30) * 100
                  }%`
                }}
              />

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RunningProcesses;