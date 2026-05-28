import { panelStyle } from "../styles/panelStyles";

function MetricsPanel({ metrics }) {

  if (!metrics) return null;

  return (

    <div className={`${panelStyle} mt-8`}>

      <h2 className="text-3xl mb-6 font-semibold tracking-tight">
        Process Metrics
      </h2>

      {/* TABLE CONTAINER */}
      <div className="
      overflow-hidden
      rounded-2xl
      border border-cyan-400/20
      bg-slate-800/40
      ">

        <table className="w-full border-collapse">

          {/* TABLE HEADER */}
          <thead>

            <tr className="bg-cyan-400 text-slate-900">

              <th className="border border-cyan-400/10 p-3">
                PID
              </th>

              <th className="border border-cyan-400/10 p-3">
                AT
              </th>

              <th className="border border-cyan-400/10 p-3">
                BT
              </th>

              <th className="border border-cyan-400/10 p-3">
                CT
              </th>

              <th className="border border-cyan-400/10 p-3">
                TAT
              </th>

              <th className="border border-cyan-400/10 p-3">
                WT
              </th>

            </tr>

          </thead>

          {/* TABLE BODY */}
          <tbody>

            {
              metrics.completedProcesses.map((process) => (

                <tr
                  key={process.pid}
                  className="
                  text-center
                  even:bg-white/5
                  hover:bg-cyan-400/5
                  transition-colors
                  "
                >

                  <td className="border border-cyan-400/10 p-3">
                    {process.pid}
                  </td>

                  <td className="border border-cyan-400/10 p-3">
                    {process.arrivalTime}
                  </td>

                  <td className="border border-cyan-400/10 p-3">
                    {process.burstTime}
                  </td>

                  <td className="border border-cyan-400/10 p-3">
                    {process.completionTime}
                  </td>

                  <td className="border border-cyan-400/10 p-3">
                    {process.turnaroundTime}
                  </td>

                  <td className="border border-cyan-400/10 p-3">
                    {process.waitingTime}
                  </td>

                </tr>

              ))
            }

          </tbody>

        </table>

      </div>

      {/* THROUGHPUT */}
      <div className="mt-5 text-xl text-cyan-300 font-medium">

        Throughput:
        {" "}
        {metrics.throughput.toFixed(2)}

      </div>

    </div>
  );
}

export default MetricsPanel;