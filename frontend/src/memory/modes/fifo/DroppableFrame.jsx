import {
  useDroppable
}
from "@dnd-kit/core";

function DroppableFrame({
  frame,
  index,
  state,
  dispatch
}) {

  const {
    isOver,
    setNodeRef
  } = useDroppable({

    id: `frame-${index}`,
  });

  return (

    <div

      ref={setNodeRef}

      onClick={() => {

        // FALLBACK CLICK SUPPORT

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
        justify-center
        text-2xl
        transition-all
        duration-300

        ${
          isOver
          ? `
            scale-105
            border-cyan-400
            bg-cyan-500/20
          `
          : `
            border-cyan-500/30
            bg-black
          `
        }

        ${
          state.awaitingReplacement &&
          frame === state.correctVictim

          ? `
            border-yellow-400
            bg-yellow-500/10
          `
          : ""
        }

        ${
          state.lastAction ===
          "WRONG_SELECTION"

          ? "animate-pulse"

          : ""
        }
      `}
    >

      {frame ?? "EMPTY"}

    </div>
  );
}

export default DroppableFrame;