function OptimalBoard({

  state,
  dispatch

}) {

  return (

    <div className="
      grid
      grid-cols-[320px_1fr_320px]
      gap-6
    ">

      {/* LEFT PANEL */}

      <div className="
        p-5
        rounded-2xl
        border
        border-cyan-500/20
        bg-zinc-900
      ">

        <h2 className="
          text-2xl
          text-cyan-400
          mb-5
        ">

          FUTURE TIMELINE

        </h2>

        <div className="
          flex
          flex-wrap
          gap-2
        ">

          {
            state.pageSequence.map(
              (page, index) => (

              <div

                key={index}

                className={`
                  w-12
                  h-12
                  rounded-lg
                  border
                  flex
                  items-center
                  justify-center
                  transition-all

                  ${
                    index ===
                    state.currentIndex

                    ? `
                      border-yellow-400
                      bg-yellow-500/20
                      scale-110
                    `

                    : index <
                      state.currentIndex

                    ? `
                      border-zinc-700
                      bg-zinc-800
                      opacity-40
                    `

                    : `
                      border-cyan-500/30
                      bg-black
                    `
                  }
                `}
              >

                {page}

              </div>
            ))
          }

        </div>

        <div className="
          mt-8
          p-4
          rounded-xl
          border
          border-yellow-500/20
          bg-yellow-500/10
        ">

          <p className="
            text-sm
            text-yellow-300
            mb-2
          ">

            CURRENT PAGE

          </p>

          <div className="
            w-16
            h-16
            rounded-xl
            border
            border-yellow-400
            bg-black
            flex
            items-center
            justify-center
            text-3xl
          ">

            {
              state.currentPage
              ?? "-"
            }

          </div>

        </div>

      </div>

      {/* CENTER PANEL */}

      <div className="
        p-5
        rounded-2xl
        border
        border-pink-500/20
        bg-zinc-900
      ">

        <div className="
          flex
          justify-between
          items-center
          mb-6
        ">

          <h2 className="
            text-3xl
            text-pink-400
          ">

            MEMORY FRAMES

          </h2>

          <button

            onClick={() =>

              dispatch({
                type: "NEXT_STEP"
              })
            }

            className="
              px-6
              py-3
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

        <div className="
          flex
          flex-col
          gap-4
        ">

          {
            state.frames.map(
              (frame, index) => (

              <div

                key={index}

                onClick={() => {

                  if (
                    state.awaitingReplacement
                  ) {

                    dispatch({

                      type:
                        "SELECT_FRAME",

                      payload: frame,
                    });
                  }
                }}

                className={`
                  h-20
                  rounded-xl
                  border
                  flex
                  items-center
                  justify-between
                  px-6
                  cursor-pointer
                  transition-all

                  ${
                    state.awaitingReplacement &&
                    frame ===
                    state.correctVictim

                    ? `
                      border-yellow-400
                      bg-yellow-500/10
                      scale-105
                    `

                    : `
                      border-pink-500/30
                      bg-black
                    `
                  }
                `}
              >

                <span className="
                  text-2xl
                ">

                  {frame ?? "EMPTY"}

                </span>

                {
                  frame !== null && (

                    <span className="
                      text-sm
                      text-zinc-400
                    ">

                      Distance:
                      {" "}

                      {

                        state
                        .futureDistances[
                          frame
                        ] === Infinity

                        ? "NEVER"

                        : state
                          .futureDistances[
                            frame
                          ]
                      }

                    </span>
                  )
                }

              </div>
            ))
          }

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="
        p-5
        rounded-2xl
        border
        border-cyan-500/20
        bg-zinc-900
      ">

        <h2 className="
          text-2xl
          text-cyan-400
          mb-5
        ">

          FUTURE ANALYZER

        </h2>

        <div className="
          space-y-4
        ">

          {
            Object.entries(
              state.futureDistances
            ).map(

              ([page, distance]) => (

              <div

                key={page}

                className={`
                  p-4
                  rounded-xl
                  border

                  ${
                    Number(page) ===
                    state.correctVictim

                    ? `
                      border-yellow-400
                      bg-yellow-500/10
                    `

                    : `
                      border-zinc-700
                      bg-black
                    `
                  }
                `}
              >

                <div className="
                  flex
                  justify-between
                  items-center
                ">

                  <span>

                    Page {page}

                  </span>

                  <span className="
                    text-cyan-300
                  ">

                    {
                      distance === Infinity

                      ? "NEVER"

                      : `${distance} steps`
                    }

                  </span>

                </div>

              </div>
            ))
          }

        </div>

        {/* STATS */}

        <div className="
          mt-8
          pt-6
          border-t
          border-zinc-700
          space-y-3
        ">

          <p>
            Faults:
            {" "}
            {state.faults}
          </p>

          <p>
            Hits:
            {" "}
            {state.hits}
          </p>

          <p>
            Score:
            {" "}
            {state.score}
          </p>

          <p className="
            text-yellow-400
          ">

            {state.message}

          </p>

        </div>
        {
  state.levelComplete && (

    <button

      onClick={() =>

        dispatch({
          type: "NEXT_LEVEL"
        })
      }

      className="
        mt-6
        w-full
        py-3
        rounded-xl
        border
        border-green-400
        bg-green-500/10
        hover:bg-green-500/20
        transition-all
      "
    >

      NEXT LEVEL

    </button>
  )
}

      </div>

    </div>
  );
}

export default OptimalBoard;