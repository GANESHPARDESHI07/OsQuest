import { PAGE_SIZE }
from "./constants";

export function allocateMemory(
  pid,
  size,
  state,
  dispatch
) {

  const pagesNeeded =
    Math.ceil(size / PAGE_SIZE);

  // HARD CHECK

  if (
    state.freeFrames.length
    < pagesNeeded
  ) {

    dispatch({
      type: "ALLOCATION_FAILED",

      payload: {
        pid,
        pagesNeeded,
      }
    });

    return false;
  }

  // LOCAL COPY

  let availableFrames = [
    ...state.freeFrames
  ];

  for (
    let page = 0;
    page < pagesNeeded;
    page++
  ) {

    const frame =
      availableFrames.shift();

    dispatch({

      type: "ALLOCATE_PAGE",

      payload: {
        pid,
        page,
        frame,
      }
    });
  }

  return true;
}