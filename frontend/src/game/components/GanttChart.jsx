import { panelStyle }
from "../styles/panelStyles";

function GanttChart({

  executionComplete,
  timeline,

}) {

  if (
    !executionComplete ||
    !timeline
  ) {
    return null;
  }

  return (

    <div className={`
    ${panelStyle}
    mt-8
    `}>

      <h2 className="
      text-3xl
      mb-6
      ">

        Gantt Chart

      </h2>

      <div className="
      overflow-x-auto
      rounded-2xl
      border
      border-cyan-400/20
      bg-slate-800/40
      p-4
      ">

        <div className="
        flex
        items-center
        min-w-max
        ">

          {

            timeline.map(
              (
                slice,
                index
              ) => (

                <div
                  key={index}
                >

                  <div

                    className="

                    bg-cyan-400
                    text-slate-900

                    px-8 py-5

                    border
                    border-slate-900

                    text-xl
                    font-bold

                    min-w-[110px]
                    text-center

                    "

                  >

                    {slice.pid}

                  </div>

                  <div className="
                  flex
                  justify-between
                  text-lg
                  ">

                    <span>
                      {
                        slice.startTime
                      }
                    </span>

                    <span>
                      {
                        slice.endTime
                      }
                    </span>

                  </div>

                </div>

              )
            )

          }

        </div>

      </div>

    </div>
  );
}

export default GanttChart;