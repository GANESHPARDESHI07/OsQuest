import {

  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend

} from "recharts";

function BeladyBoard({

  state,
  dispatch

}) {

  /* =========================
     CHART DATA
  ========================= */

  const chartData =
    state.comparisonResults;

  /* =========================
     PARSED PAGE SEQUENCE
  ========================= */

  const parsedSequence =

    state.customSequence

      .split(",")

      .map(num =>
        Number(num.trim())
      )

      .filter(
        num => !isNaN(num)
      );

  return (

    <div className="
      grid
      grid-cols-[1fr_340px]
      gap-6
    ">

      {/* =========================
          LEFT PANEL
      ========================= */}

      <div className="
        p-6
        rounded-2xl
        border
        border-cyan-500/20
        bg-zinc-900
      ">

        {/* HEADER */}

        <div className="
          flex
          justify-between
          items-start
          gap-6
          mb-6
        ">

          <h2 className="
            text-3xl
            text-cyan-400
            min-w-[180px]
          ">

            BELADY
            EXPERIMENT

          </h2>

          {/* SEQUENCE INPUT */}

          <textarea

            value={
              state.customSequence
            }

            onChange={(e)=>

              dispatch({

                type:
                  "SET_CUSTOM_SEQUENCE",

                payload:
                  e.target.value,
              })
            }

            className="
              flex-1
              h-32
              rounded-xl
              border
              border-zinc-700
              bg-black
              p-4
              outline-none
              focus:border-cyan-400
              resize-none
            "

            placeholder="
              Enter sequence:
              1,2,3,4...
            "
          />

          {/* RUN BUTTON */}

          <button

            onClick={() =>

              dispatch({
                type:
                  "RUN_EXPERIMENT"
              })
            }

            className="
              px-6
              py-4
              rounded-xl
              border
              border-cyan-400
              bg-cyan-500/10
              hover:bg-cyan-500/20
              transition-all
              h-fit
            "
          >

            RUN
            TEST

          </button>

        </div>

        {/* FRAME INPUT */}

        <div className="
          flex
          gap-3
          items-center
          mb-8
        ">

          <input

            type="number"

            value={
              state.newFrameCount
            }

            onChange={(e) =>

              dispatch({

                type:
                  "SET_FRAME_INPUT",

                payload:
                  e.target.value,
              })
            }

            placeholder="Frames"

            className="
              w-28
              px-4
              py-3
              rounded-xl
              border
              border-zinc-700
              bg-black
              outline-none
              focus:border-cyan-400
            "
          />

          <button

            onClick={() =>

              dispatch({
                type:
                  "ADD_FRAME_COUNT"
              })
            }

            className="
              px-5
              py-3
              rounded-xl
              border
              border-pink-400
              bg-pink-500/10
              hover:bg-pink-500/20
              transition-all
            "
          >

            ADD

          </button>

        </div>

        {/* PAGE SEQUENCE */}

        <div className="
          mb-10
        ">

          <p className="
            text-zinc-400
            mb-3
          ">

            PAGE SEQUENCE

          </p>

          <div className="
            flex
            flex-wrap
            gap-2
          ">

            {
              parsedSequence.map(
                (page, index) => (

                <div

                  key={index}

                  className="
                    w-12
                    h-12
                    rounded-lg
                    border
                    border-cyan-500/30
                    bg-black
                    flex
                    items-center
                    justify-center
                  "
                >

                  {page}

                </div>
              ))
            }

          </div>

        </div>

        {/* RESULTS */}

        <div className="
          grid
          grid-cols-3
          gap-5
        ">

          {
            state.comparisonResults.map(
              result => (

              <div

                key={
                  result.frameCount
                }

                className="
                  p-5
                  rounded-2xl
                  border
                  border-pink-500/20
                  bg-black
                "
              >

                <p className="
                  text-zinc-500
                  mb-2
                ">

                  Frames

                </p>

                <h3 className="
                  text-4xl
                  text-pink-400
                  mb-5
                ">

                  {
                    result.frameCount
                  }

                </h3>

                <div className="
                  space-y-3
                  text-sm
                ">

                  <div className="
                    flex
                    justify-between
                  ">

                    <span>
                      FIFO
                    </span>

                    <span className="
                      text-cyan-300
                    ">

                      {result.fifo}

                    </span>

                  </div>

                  <div className="
                    flex
                    justify-between
                  ">

                    <span>
                      LRU
                    </span>

                    <span className="
                      text-green-300
                    ">

                      {result.lru}

                    </span>

                  </div>

                  <div className="
                    flex
                    justify-between
                  ">

                    <span>
                      OPTIMAL
                    </span>

                    <span className="
                      text-yellow-300
                    ">

                      {
                        result.optimal
                      }

                    </span>

                  </div>

                </div>

              </div>
            ))
          }

        </div>

      </div>

      {/* =========================
          RIGHT PANEL
      ========================= */}

      <div className="
        flex
        flex-col
        gap-6
      ">

        {/* GRAPH */}

        <div className="
          p-6
          rounded-2xl
          border
          border-cyan-500/20
          bg-zinc-950
        ">

          <h2 className="
            text-2xl
            text-cyan-400
            mb-6
          ">

            PAGE FAULT TREND

          </h2>

          <div className="
            h-[320px]
          ">

            <ResponsiveContainer
              width="100%"
              height="100%"
            >

              <LineChart
                data={chartData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#333"
                />

                <XAxis
                  dataKey="frameCount"
                  stroke="#aaa"
                />

                <YAxis
                  stroke="#aaa"
                />

                <Tooltip />

                <Legend />

                <Line
                  type="monotone"
                  dataKey="fifo"
                  stroke="#22d3ee"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="lru"
                  stroke="#4ade80"
                  strokeWidth={3}
                />

                <Line
                  type="monotone"
                  dataKey="optimal"
                  stroke="#facc15"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

        {/* ANALYSIS */}

        <div className="
          p-6
          rounded-2xl
          border
          border-yellow-500/20
          bg-zinc-900
        ">

          <h2 className="
            text-2xl
            text-yellow-400
            mb-5
          ">

            ANALYSIS

          </h2>

          <div className="
            space-y-5
          ">

            <div>

              <p className="
                text-zinc-500
                mb-2
              ">

                Status

              </p>

              <p className="
                text-lg
                text-white
              ">

                {state.message}

              </p>

            </div>

            {
              state.anomalyDetected && (

                <div className="
                  p-5
                  rounded-xl
                  border
                  border-red-500/30
                  bg-red-500/10
                ">

                  <h3 className="
                    text-xl
                    text-red-400
                    mb-3
                  ">

                    BELADY ANOMALY

                  </h3>

                  <p className="
                    text-zinc-300
                  ">

                    Increasing memory
                    unexpectedly caused
                    MORE page faults
                    in FIFO replacement.

                  </p>

                </div>
              )
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default BeladyBoard;