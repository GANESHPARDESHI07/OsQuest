
function getRecencyStyle(
  currentIndex,
  lastUsed
) {

  if (
    lastUsed === undefined
  ) {

    return `
      border-zinc-700
      bg-black
    `;
  }

  const age =
    currentIndex - lastUsed;

  // VERY RECENT

  if (age <= 1) {

    return `
      border-cyan-400
      bg-cyan-500/20
    `;
  }

  // RECENT

  if (age <= 3) {

    return `
      border-blue-400
      bg-blue-500/10
    `;
  }

  // OLD

  if (age <= 5) {

    return `
      border-orange-400
      bg-orange-500/10
    `;
  }

  // VERY OLD

  return `
    border-red-400
    bg-red-500/10
  `;
}


function LRUBoard({
  state,
  dispatch
}) {

  const totalRequests =
    state.hits + state.faults;

  const faultRate =
    totalRequests === 0
      ? 0
      : (
          (state.faults /
          totalRequests) * 100
        ).toFixed(0);

  const upcomingPages =
    state.pageSequence.slice(
      state.currentIndex + 1,
      state.currentIndex + 4
    );

  return (

    <div className="
      grid
      grid-cols-3
      gap-6
    ">

      {/* LEFT PANEL */}

      <div className="
        bg-zinc-900
        border
        border-cyan-500/20
        rounded-2xl
        p-6
      ">

        <h2 className="
          text-2xl
          text-cyan-400
          mb-4
        ">
          PAGE SEQUENCE
        </h2>

        {/* CURRENT PAGE */}

        <div className="
          mb-6
        ">

          <p className="
            text-sm
            text-yellow-400
            mb-3
          ">
            CURRENT PAGE
          </p>

          <div className="
            w-20
            h-20
            rounded-2xl
            border
            border-yellow-400
            bg-yellow-500/10
            flex
            items-center
            justify-center
            text-4xl
          ">

            {state.currentPage ?? "-"}

          </div>

        </div>

        {/* PAGE SEQUENCE */}

        <div className="
          flex
          gap-2
          flex-wrap
          mb-8
        ">

          {state.pageSequence.map(
            (page, index) => (

            <div

              key={index}

              className={`
                w-12
                h-12
                rounded-lg
                flex
                items-center
                justify-center
                border
                transition-all

                ${
                  index ===
                  state.currentIndex

                  ? `
                    bg-cyan-500/30
                    border-cyan-400
                    scale-110
                  `

                  : `
                    bg-zinc-800
                    border-zinc-700
                  `
                }
              `}
            >

              {page}

            </div>
          ))}
        </div>

        {/* UPCOMING */}

        <div>

          <h3 className="
            text-xl
            text-cyan-300
            mb-4
          ">
            UPCOMING PAGES
          </h3>

          <div className="
            flex
            gap-3
          ">

            {upcomingPages.map(
              (page, index) => (

              <div

                key={index}

                className="
                  w-14
                  h-14
                  rounded-xl
                  border
                  border-cyan-500/30
                  bg-cyan-500/10
                  flex
                  items-center
                  justify-center
                  text-xl
                "
              >

                {page}

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* CENTER PANEL */}

      <div className="
        bg-zinc-900
        border
        border-cyan-500/20
        rounded-2xl
        p-6
      ">

        <h2 className="
          text-2xl
          text-cyan-400
          mb-6
        ">
          MEMORY FRAMES
        </h2>

        <div className="
          flex
          flex-col
          gap-4
        ">

          {state.frames.map(
            (frame, index) => (

            <div

              key={index}

              onClick={() => {

                if (
                  state.awaitingReplacement
                ) {

                  dispatch({

                    type: "SELECT_FRAME",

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
                transition-all
                duration-300
                cursor-pointer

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
                    ${getRecencyStyle(

  state.currentIndex,

  state.usageHistory[
    frame
  ]
)}
${
  frame ===
  state.activePage

  ? `
    ring-4
    ring-cyan-400
    scale-105
    shadow-lg
    shadow-cyan-500/30
  `

  : ""
}

`

                  
                }
              `}
            >

              <div className="
                text-2xl
              ">

                {frame ?? "EMPTY"}

              </div>

              {
                frame !== null && (

                  <div className="
                    text-right
                  ">

                    <p className="
                      text-xs
                      text-zinc-500
                    ">
                      LAST USED
                    </p>

                    <p className="
                      text-cyan-300
                    ">

                      {
                        state.usageHistory[
                          frame
                        ]
                      }

                    </p>

                  </div>
                )
              }

            </div>
          ))}
        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="
        bg-zinc-900
        border
        border-cyan-500/20
        rounded-2xl
        p-6
      ">

        <h2 className="
          text-2xl
          text-cyan-400
          mb-4
        ">
          RECENCY HISTORY
        </h2>

        {/* RECENCY LIST */}

        <div className="
          space-y-3
          mb-8
        ">

          {
            Object.entries(
              state.usageHistory
            )

            .sort(
              (
                a,
                b
              ) => b[1] - a[1]
            )

            .map(
              ([page, step]) => (

              <div

                key={page}

                className="
                  flex
                  justify-between
                  p-3
                  rounded-xl
                  border
                  border-cyan-500/20
                  bg-black
                "
              >

                <span>
                  Page {page}
                </span>

                <span className="
                  text-cyan-300
                ">
                  Step {step}
                </span>

              </div>
            ))
          }

        </div>

        {/* TIMER */}

        {
          state.awaitingReplacement && (

            <div className="
              mb-6
            ">

              <div className="
                flex
                justify-between
                mb-2
              ">

                <p className="
                  text-yellow-400
                ">
                  Decision Timer
                </p>

                <p className="
                  text-yellow-400
                ">
                  {state.decisionTimer}s
                </p>

              </div>

              <div className="
                h-3
                rounded-full
                bg-zinc-800
                overflow-hidden
              ">

                <div

                  className="
                    h-full
                    bg-yellow-400
                    transition-all
                    duration-1000
                  "

                  style={{
                    width: `${
                      (
                        state.decisionTimer / 5
                      ) * 100
                    }%`
                  }}
                />

              </div>

            </div>
          )
        }

        {/* STATS */}

        <div className="
          space-y-3
          text-lg
        ">

          <p>
            Faults: {state.faults}
          </p>

          <p>
            Hits: {state.hits}
          </p>

          <p>
            Score: {state.score}
          </p>

          <p>
            Fault Rate:
            {" "}
            {faultRate}%
          </p>

          <p className="
            text-yellow-400
            min-h-[60px]
          ">

            {state.message}

          </p>

        </div>

        {/* NEXT STEP */}

        <button

          disabled={
            state.awaitingReplacement
          }

          onClick={() =>
            dispatch({
              type: "NEXT_STEP"
            })
          }

          className="
            mt-6
            w-full
            py-3
            rounded-xl
            bg-cyan-500/20
            border
            border-cyan-400
            hover:bg-cyan-500/30
            transition-all
            disabled:opacity-40
          "
        >

          NEXT STEP

        </button>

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
  );
}

export default LRUBoard;