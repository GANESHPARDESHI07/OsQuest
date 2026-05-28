import { panelStyle }
from "../styles/panelStyles";

function ExecutionPanel({

  processes,
  runningIndex,

}) {

  return (

    <div className={`
    ${panelStyle}
    mt-8
    `}>

      <h2 className="
      text-3xl
      mb-6
      ">

        CPU Execution

      </h2>

      <div className="
      flex
      gap-4
      flex-wrap
      ">

        {

          processes.map((process, index) => (

              <div

                key={index}

                className={`

                w-[110px]
                h-[75px]

                rounded-2xl

                flex
                items-center
                justify-center

                text-xl
                font-bold

                border

                transition-all
                duration-500

                ${

                  runningIndex ===
                  index

                  ?

                  "bg-green-500 border-green-300 scale-105 shadow-lg shadow-green-500/30"

                  :

                  "bg-slate-800 border-cyan-400/30"

                }

                `}
              >

                {process.pid}

              </div>

            )
          )

        }

      </div>

    </div>
  );
}

export default ExecutionPanel;