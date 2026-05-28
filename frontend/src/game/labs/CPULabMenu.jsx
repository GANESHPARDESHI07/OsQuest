import { useNavigate } from "react-router-dom";

function CPULabMenu() {

  const navigate = useNavigate();

  const algorithms = [

    {
      name: "FCFS",
      description:
        "First Come First Serve Scheduling",
      route: "/cpu-lab/fcfs",
    },

    {
      name: "SJF",
      description:
        "Shortest Job First Scheduling",
      route: "/cpu-lab/sjf",
    },

    {
  name: "Priority",
  description:
    "Priority Based CPU Scheduling",
  route: "/cpu-lab/priority",
},
    {
  name: "Round Robin",

  description:
    "Time Quantum Based Scheduling",

  route: "/cpu-lab/rr",
},

  ];

  return (

    <div className="
    min-h-screen
    bg-[#06121f]
    text-white
    px-8 py-10
    ">

      {/* HEADER */}
      <div className="mb-10">

        <h1 className="
        text-5xl
        font-bold
        tracking-tight
        ">

          CPU Lab

        </h1>

        <p className="
        text-slate-300
        text-lg
        mt-3
        ">

          Select a scheduling algorithm
          to begin simulation.

        </p>

      </div>

      {/* ALGORITHM GRID */}
      <div className="
      grid
      grid-cols-1
      md:grid-cols-2
      gap-8
      ">

        {
          algorithms.map((algo) => (

            <div
              key={algo.name}
              className="
              bg-slate-800/40
              backdrop-blur-sm
              border border-cyan-400/20
              rounded-2xl
              p-8
              shadow-lg shadow-cyan-500/5
              hover:border-cyan-300/40
              transition-all duration-300
              hover:-translate-y-1
              "
            >

              <h2 className="
              text-3xl
              font-bold
              mb-4
              ">

                {algo.name}

              </h2>

              <p className="
              text-slate-300
              leading-relaxed
              mb-8
              ">

                {algo.description}

              </p>

              <button
                onClick={() =>
                  navigate(algo.route)
                }
                className="
                bg-cyan-500
                hover:bg-cyan-400
                px-6 py-3
                rounded-2xl
                text-lg
                font-semibold
                transition-all duration-200
                hover:scale-[1.02]
                active:scale-95
                "
              >

                ▶ Enter Lab

              </button>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default CPULabMenu;