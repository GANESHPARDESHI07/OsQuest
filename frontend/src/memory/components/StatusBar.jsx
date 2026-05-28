function StatusBar({ state }) {

  const usedFrames =
    state.ram.filter(Boolean).length;

  const ramUsage =
    (usedFrames / state.ram.length) * 100;

  return (

    <div className="
      h-16
      border-t
      border-cyan-500/20
      flex
      items-center
      justify-around
      bg-zinc-950
      text-sm
    ">

      <p>
        RAM Usage:
        {ramUsage.toFixed(0)}%
      </p>

      <p>
        Used Frames:
        {usedFrames}
      </p>

      <p>
        Free Frames:
        {state.freeFrames.length}
      </p>

      <p>
        Stability:
        {state.stability}%
      </p>

      <p>
        Score:
        {state.score}
      </p>

    </div>
  );
}

export default StatusBar;