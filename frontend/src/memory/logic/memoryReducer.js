import { TOTAL_FRAMES } from "./constants";

export const initialState = {

  ram: Array(TOTAL_FRAMES).fill(null),

  freeFrames: Array.from(
    { length: TOTAL_FRAMES },
    (_, i) => i
  ),

  pageTables: {},

  logs: [],

  processQueue: [],

  runningProcesses: [],

  stability: 100,

  score: 0,

  currentTranslation: null,
};

export function memoryReducer(state, action) {

  switch (action.type) {

    case "ALLOCATE_PAGE":

      return {

        ...state,

        ram: state.ram.map((frame, index) =>

          index === action.payload.frame

            ? {
                pid: action.payload.pid,
                page: action.payload.page,
              }

            : frame
        ),

        freeFrames: state.freeFrames.filter(
          f => f !== action.payload.frame
        ),

        pageTables: {

          ...state.pageTables,

          [action.payload.pid]: {

            ...state.pageTables[action.payload.pid],

            [action.payload.page]: {
              frame: action.payload.frame,
              valid: true,
            }
          }
        },

        logs: [

          ...state.logs,

          `Allocated Page ${action.payload.page}
           to Frame ${action.payload.frame}`
        ]
      };



    case "ADD_PROCESS":

      return {

        ...state,

        processQueue: [
          ...state.processQueue,
          action.payload
        ],

        logs: [
          ...state.logs,
          `Incoming Process P${action.payload.pid}`
        ]
      };



    case "REMOVE_PROCESS":

      return {

        ...state,

        processQueue:
          state.processQueue.filter(
            p => p.id !== action.payload
          )
      };



    case "INCREASE_SCORE":

      return {

        ...state,

        score:
          state.score + action.payload
      };



    case "DECREASE_STABILITY":

      return {

        ...state,

        stability: Math.max(
          0,
          state.stability - action.payload
        ),

        logs: [
          ...state.logs,
          `System Stability Reduced`
        ]
      };


      case "START_PROCESS":

  return {

    ...state,

    runningProcesses: [
      ...state.runningProcesses,
      {
        ...action.payload,
        status: "RUNNING",
      }
    ],

    logs: [
      ...state.logs,
      `Process P${action.payload.pid} started execution`
    ].slice(-12)
  };

  case "TERMINATE_PROCESS":

  return {

    ...state,

    runningProcesses:
      state.runningProcesses.filter(
        p => p.pid !== action.payload.pid
      ),

    logs: [
      ...state.logs,
      `Process P${action.payload.pid} terminated`
    ].slice(-12)
  };
case "ALLOCATION_FAILED":

  return {

    ...state,

    stability: Math.max(
      0,
      state.stability - 10
    ),

    logs: [

      ...state.logs,

      `FAILED to allocate P${action.payload.pid}
       | Not enough memory`

    ].slice(-12)
  };

  case "DEALLOCATE_PROCESS":

  // REMOVE ALL FRAMES OF PROCESS

  const updatedRam = state.ram.map(frame => {

    if (
      frame &&
      frame.pid === action.payload.pid
    ) {
      return null;
    }

    return frame;
  });

  // RECALCULATE FREE FRAMES

  const updatedFreeFrames = [];

  updatedRam.forEach((frame, index) => {

    if (frame === null) {
      updatedFreeFrames.push(index);
    }

  });

  // REMOVE PAGE TABLE

  const updatedPageTables = {
    ...state.pageTables
  };

  delete updatedPageTables[action.payload.pid];

  return {

    ...state,

    ram: updatedRam,

    freeFrames: updatedFreeFrames,

    pageTables: updatedPageTables,

    logs: [

      ...state.logs,

      `Freed memory for P${action.payload.pid}`

    ].slice(-12)
  };

case "TICK_RUNNING_PROCESSES":

  return {

    ...state,

    runningProcesses:
      state.runningProcesses.map(process => ({

        ...process,

        duration: Math.max(
  0,
  process.duration - 1
)
      }))
  };

    default:
      return state;
  }
}