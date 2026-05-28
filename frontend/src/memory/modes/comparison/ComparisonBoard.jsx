function ComparisonBoard({

  fifoState,
  lruState,

  nextStepBoth

}) {

  return (

    <div className="
      flex
      flex-col
      gap-8
    ">

      {/* TIMELINE */}

      <div className="
        p-5
        rounded-2xl
        border
        border-cyan-500/20
        bg-zinc-900
      ">

        <div className="
          flex
          justify-between
          items-center
          mb-4
        ">

          <h2 className="
            text-2xl
            text-cyan-400
            font-bold
          ">

            SYNCHRONIZED TIMELINE

          </h2>

          <button

            onClick={nextStepBoth}

            className="
              px-6
              py-2
              rounded-xl
              border
              border-cyan-400
              bg-cyan-500/10
              hover:bg-cyan-500/20
              transition-all
            "
          >

            NEXT STEP

          </button>

        </div>

        {/* TABLE */}

        <div className="
          rounded-xl
          border
          border-zinc-700
          overflow-hidden
        ">

          {/* HEADER */}

          <div className="
            grid
            grid-cols-4
            bg-black
            text-cyan-300
            text-sm
            font-bold
            border-b
            border-zinc-700
          ">

            <div className="p-3">
              STEP
            </div>

            <div className="p-3">
              PAGE
            </div>

            <div className="p-3">
              FIFO
            </div>

            <div className="p-3">
              LRU
            </div>

          </div>

          {/* BODY */}

          <div className="
            max-h-[220px]
            overflow-y-auto
          ">

            {
              fifoState.history.map(
                (entry, index) => {

                const lruEntry =
                  lruState.history[index];

                return (

                  <div

                    key={index}

                    className="
                      grid
                      grid-cols-4
                      text-sm
                      border-b
                      border-zinc-800
                    "
                  >

                    <div className="p-3">
                      {entry.step}
                    </div>

                    <div className="p-3">
                      {entry.page}
                    </div>

                    <div className={`
                      p-3

                      ${
                        entry.result ===
                        "HIT"

                        ? "text-green-400"

                        : "text-red-400"
                      }
                    `}>

                      {entry.result}

                    </div>

                    <div className={`
                      p-3

                      ${
                        lruEntry?.result ===
                        "HIT"

                        ? "text-green-400"

                        : "text-red-400"
                      }
                    `}>

                      {
                        lruEntry?.result
                      }

                    </div>

                  </div>
                );
              })
            }

          </div>

        </div>

      </div>

      {/* MAIN COMPARISON */}

      <div className="
        grid
        grid-cols-[1fr_280px_1fr]
        gap-6
        items-start
      ">

        {/* FIFO */}

        <div className="
          p-5
          rounded-2xl
          border
          border-pink-500/30
          bg-zinc-900
        ">

          <h2 className="
            text-3xl
            text-pink-400
            mb-5
          ">

            FIFO

          </h2>

          <div className="
            flex
            flex-col
            gap-3
          ">

            {fifoState.frames.map(
              (frame, index) => (

              <div

                key={index}

                className="
                  h-16
                  rounded-xl
                  border
                  border-pink-500/30
                  bg-black
                  flex
                  items-center
                  justify-center
                  text-xl
                "
              >

                {frame ?? "EMPTY"}

              </div>
            ))}
          </div>

        </div>

        {/* CENTER MATRIX */}

        <div className="
          p-5
          rounded-2xl
          border
          border-yellow-500/30
          bg-yellow-500/10
        ">

          <h2 className="
            text-xl
            text-yellow-400
            font-bold
            mb-5
            text-center
          ">

            PERFORMANCE

          </h2>

          <div className="
            space-y-4
            text-sm
          ">

            <div>

              <p className="
                text-zinc-400
              ">
                FIFO Faults
              </p>

              <p className="
                text-2xl
                text-pink-400
              ">
                {fifoState.faults}
              </p>

            </div>

            <div>

              <p className="
                text-zinc-400
              ">
                LRU Faults
              </p>

              <p className="
                text-2xl
                text-cyan-400
              ">
                {lruState.faults}
              </p>

            </div>

            <div className="
              pt-4
              border-t
              border-yellow-500/20
            ">

              {

                fifoState.faults <
                lruState.faults

                ? (

                  <p className="
                    text-pink-300
                  ">

                    FIFO performing
                    better

                  </p>
                )

                : lruState.faults <
                  fifoState.faults

                ? (

                  <p className="
                    text-cyan-300
                  ">

                    LRU performing
                    better

                  </p>
                )

                : (

                  <p className="
                    text-yellow-300
                  ">

                    Algorithms tied

                  </p>
                )
              }

            </div>

          </div>

        </div>

        {/* LRU */}

        <div className="
          p-5
          rounded-2xl
          border
          border-cyan-500/30
          bg-zinc-900
        ">

          <h2 className="
            text-3xl
            text-cyan-400
            mb-5
          ">

            LRU

          </h2>

          <div className="
            flex
            flex-col
            gap-3
          ">

            {lruState.frames.map(
              (frame, index) => (

              <div

                key={index}

                className="
                  h-16
                  rounded-xl
                  border
                  border-cyan-500/30
                  bg-black
                  flex
                  items-center
                  justify-between
                  px-5
                "
              >

                <span className="
                  text-xl
                ">

                  {frame ?? "EMPTY"}

                </span>

                {
                  frame !== null && (

                    <span className="
                      text-xs
                      text-cyan-300
                    ">

                      Last:
                      {" "}

                      {
                        lruState
                        .usageHistory[
                          frame
                        ]
                      }

                    </span>
                  )
                }

              </div>
            ))}
          </div>

        </div>

      </div>

    </div>
  );
}

export default ComparisonBoard;