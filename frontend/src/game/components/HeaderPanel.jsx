import { statCardStyle } from "../styles/panelStyles";

function HeaderPanel({
  timeLeft,
  score,
  level,
  title,
}) {

  return (

    <div className="flex items-center justify-between mb-8">

      <h1 className="text-4xl xl:text-5xl font-bold tracking-tight">
        FCFS CPU Scheduling
      </h1>

      <div className="flex gap-4">

        {/* LEVEL */}
        <div className={statCardStyle}>

          🎮 Level:
          {" "}
          {level}

        </div>

        {/* TIMER */}
        <div className={statCardStyle}>

          ⏱ Timer:
          {" "}
          {timeLeft}

        </div>

        {/* SCORE */}
        <div className={statCardStyle}>

          ⭐ Score:
          {" "}
          {score}

        </div>

      </div>

    </div>
  );
}

export default HeaderPanel;