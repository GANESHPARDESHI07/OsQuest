import {
  DndContext
}
from "@dnd-kit/core";

import DraggablePage
from "./DraggablePage";

import DroppableFrame
from "./DroppableFrame";


function FIFOBoard({
  state,
  dispatch
}) {

  const totalRequests =
    state.hits + state.faults;

  const faultRate =
    totalRequests === 0
      ? 0
      : (
          (state.faults / totalRequests) * 100
        ).toFixed(0);


function handleDragEnd(
  event
) {

  const { over } = event;

  if (
    !over ||
    !state.awaitingReplacement
  ) {
    return;
  }

  const frameIndex =
    Number(
      over.id.replace(
        "frame-",
        ""
      )
    );

  const selectedFrame =
    state.frames[
      frameIndex
    ];

  dispatch({

    type: "SELECT_FRAME",

    payload: selectedFrame,
  });
}
const upcomingPages =
  state.pageSequence.slice(
    state.currentIndex + 1,
    state.currentIndex + 4
  );

  return (
    <DndContext
  onDragEnd={handleDragEnd}
    DndContext>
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

        <div className="
  mt-8
">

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

        {/* CURRENT PAGE */}

        <div className="
  mb-6
">

  <p className="
    text-sm
    text-yellow-400
    mb-3
  ">
    DRAG THIS PAGE
  </p>

  {
    state.awaitingReplacement

    ? (

      <DraggablePage
        page={state.currentPage}
      />
    )

    : (

      <div className="
        w-20
        h-20
        rounded-2xl
        border
        border-zinc-700
        bg-zinc-900
        flex
        items-center
        justify-center
        text-zinc-600
      ">

        WAIT

      </div>
    )
  }

</div>

        {/* PAGE SEQUENCE */}

        <div className="
          flex
          gap-2
          flex-wrap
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
                  index === state.currentIndex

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
          FRAMES
        </h2>

        <div className="
          flex
          flex-col
          gap-4
        ">

          {state.frames.map(
  (frame, index) => (

  <DroppableFrame
    key={index}
    frame={frame}
    index={index}
    state={state}
    dispatch={dispatch}
  />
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
          FIFO TIMELINE
        </h2>

        {/* LABELS */}

        <div className="
          flex
          justify-between
          text-sm
          text-zinc-500
          mb-3
        ">

          <p>OLDEST</p>

          <p>NEWEST</p>

        </div>

        {/* TIMELINE */}

        <div className="
          flex
          items-center
          gap-3
          flex-wrap
          mb-6
        ">

          {state.queue.map(
            (page, index) => (

            <div
              key={index}

              className="
                flex
                items-center
                gap-3
              "
            >

              <div className={`
                w-14
                h-14
                rounded-xl
                border
                flex
                items-center
                justify-center
                text-lg
                transition-all

                ${
                  index === 0

                  ? `
                    border-red-400
                    bg-red-500/20
                    scale-110
                  `

                  : `
                    border-pink-500/40
                    bg-pink-500/20
                  `
                }
              `}>

                {page}

              </div>

              {
                index !==
                state.queue.length - 1 && (

                  <div className="
                    text-zinc-500
                    text-xl
                  ">
                    →
                  </div>
                )
              }

            </div>
          ))}
        </div>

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
            Fault Rate: {faultRate}%
          </p>

          <p className={`
            min-h-[60px]
            transition-all

            ${
              state.lastAction === "HIT"
                ? "text-green-400"

              : state.lastAction === "FAULT"
                ? "text-red-400"

              : state.lastAction === "WRONG_SELECTION"
                ? "text-red-500"

              : state.lastAction === "CORRECT_SELECTION"
                ? "text-cyan-400"

              : state.lastAction === "AWAITING_SELECTION"
                ? "text-yellow-400"

              : "text-zinc-300"
            }
          `}>
            {state.message}
          </p>

        </div>

        {/* FIFO EXPLANATION */}

        {
          state.awaitingReplacement && (

            <div className="
              mt-4
              p-4
              rounded-xl
              border
              border-yellow-500/30
              bg-yellow-500/10
            ">

              <p className="
                text-yellow-300
                text-sm
              ">

                FIFO removes the page
                that entered memory first.

              </p>

              <p className="
                mt-2
                text-lg
              ">

                Current oldest page:

                {" "}

                <span className="
                  text-red-400
                  font-bold
                ">
                  {state.correctVictim}
                </span>

              </p>

            </div>
          )
        }

        {/* NEXT BUTTON */}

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
            disabled:cursor-not-allowed
          "
        >

          NEXT STEP

        </button>

        {/* NEXT LEVEL */}

        {
          state.levelComplete && (

            <button

              onClick={() =>
                dispatch({
                  type: "NEXT_LEVEL"
                })
              }

              className="
                mt-4
                w-full
                py-3
                rounded-xl
                bg-pink-500/20
                border
                border-pink-400
                hover:bg-pink-500/30
                transition-all
              "
            >

              NEXT LEVEL

            </button>
          )
        }

        {/* LEVEL COMPLETE */}

        {
          state.levelComplete && (

            <div className="
              mt-6
              p-4
              rounded-xl
              border
              border-green-500/30
              bg-green-500/10
              text-center
            ">

              <h3 className="
                text-2xl
                text-green-400
                mb-2
              ">
                LEVEL COMPLETE
              </h3>

              <p>
                Final Score:
                {" "}
                {state.score}
              </p>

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

            </div>
          )
        }

      </div>

    </div>
    
    </DndContext>
  );
}

export default FIFOBoard;