function ControlPanel({
  validateFCFS,
  restartGame,
}) {

  return (

    <div className="flex gap-4 flex-wrap">

      {/* RUN BUTTON */}
      <button
        onClick={validateFCFS}
        className="
        bg-cyan-500 hover:bg-cyan-400
        transition-all duration-200
        px-6 py-3
        rounded-2xl
        text-lg font-semibold
        shadow-lg shadow-cyan-500/20
        hover:scale-[1.02]
        active:scale-95
        "
      >

        ▶ RUN FCFS

      </button>

      {/* RESTART BUTTON */}
      <button
        onClick={restartGame}
        className="
        bg-red-500 hover:bg-red-400
        transition-all duration-200
        px-6 py-3
        rounded-2xl
        text-lg font-semibold
        shadow-lg shadow-red-500/20
        hover:scale-[1.02]
        active:scale-95
        "
      >

        ↺ RESTART

      </button>

    </div>
  );
}

export default ControlPanel;