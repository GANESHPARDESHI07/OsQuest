const processColors = {
  1: "bg-cyan-500/30 border-cyan-400",
  2: "bg-pink-500/30 border-pink-400",
  3: "bg-yellow-500/30 border-yellow-400",
};

function RamView({ ram }) {

  return (

    <div className="
      p-6
    ">

      <h2 className="
        text-2xl
        text-cyan-400
        mb-6
      ">
        RAM GRID
      </h2>

      <div className="
        grid
        grid-cols-4
        gap-4
      ">

        {ram.map((frame, index) => (

          <div
            key={index}

            className={`
              h-15
              rounded-2xl
              border
              flex
              flex-col
              justify-center
              items-center
              transition-all
duration-700
ease-in-out
              shadow-lg

              ${frame
                ? processColors[frame.pid]
                : "bg-zinc-900 border-zinc-700"}
            `}
          >

            <p className="font-bold">
              Frame {index}
            </p>

            {frame ? (
              <>
                <p>P{frame.pid}</p>
                <p>Page {frame.page}</p>
              </>
            ) : (
              <p className="text-zinc-500">
                FREE
              </p>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

export default RamView;