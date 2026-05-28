function TerminalBox() {

  const logs = [

    "Initializing OSQuest...",
    "Loading CPU modules...",
    "Memory systems online...",
    "Disk systems ready...",
    "Security protocols active...",

  ];

  return (

    <div className="
    mt-14
    w-full
    max-w-xl
    rounded-3xl
    border
    border-cyan-500/20
    bg-black/40
    backdrop-blur-xl
    p-8
    shadow-2xl
    shadow-cyan-500/10
    ">

      <div className="
      flex
      gap-3
      mb-6
      ">

        <div className="w-4 h-4 rounded-full bg-red-500"></div>

        <div className="w-4 h-4 rounded-full bg-yellow-500"></div>

        <div className="w-4 h-4 rounded-full bg-green-500"></div>

      </div>

      <div className="
      space-y-4
      font-mono
      text-cyan-300
      text-lg
      ">

        {logs.map((log, index) => (

          <div
            key={index}
            className="flex justify-between"
          >

            <span>

              {">"} {log}

            </span>

            <span className="text-green-400">

              [OK]

            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default TerminalBox;