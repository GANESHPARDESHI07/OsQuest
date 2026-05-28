import { useEffect, useState } from "react";

import {
  arrayMove,
} from "@dnd-kit/sortable";

import { generateProcesses } from "../logic/generateProcesses";

import { fcfsScheduler } from "../logic/fcfsScheduler";



import { levelConfig } from "../data/levelConfig";

import WelcomePanel from "../components/WelcomePanel";

import ProcessQueue from "../components/ProcessQueue";

import ControlPanel from "../components/ControlPanel";

import ExecutionPanel from "../components/ExecutionPanel";

import GanttChart from "../components/GanttChart";

import MetricsPanel from "../components/MetricsPanel";

import ResultPanel from "../components/ResultPanel";

import DashboardLayout from "../components/DashboardLayout";

import HeaderPanel from "../components/HeaderPanel";

import { validateOrder } from "../engine/validateOrder";

import { calculateMetrics }
from "../logic/calculateMetrics";

import { runExecution } from "../engine/runExecution";


function FCFSLab() {

  // =========================
  // STATES
  // =========================

  const [processes, setProcesses] = useState([]);

  const [correctOrder, setCorrectOrder] = useState([]);

  const [message, setMessage] = useState("");

  
  const [metrics, setMetrics] = useState(null);

  const [runningProcess, setRunningProcess] = useState(null);

  const [executionComplete, setExecutionComplete] = useState(false);

  const [showExecution, setShowExecution] = useState(false);

  const [level, setLevel] = useState(1);

  const [timeLeft, setTimeLeft] = useState(60);

  const [score, setScore] = useState(0);

  const [gameOver, setGameOver] = useState(false);

  

  // =========================
  // GENERATE LEVEL
  // =========================

  function generateLevel(currentLevel) {

    const config = levelConfig[currentLevel];

    const generated = generateProcesses(
      config.processCount
    );

    // Correct FCFS Order
    const correct = fcfsScheduler([
      ...generated,
    ]);

    setCorrectOrder(correct);

    // Shuffle only for user display
    const shuffled = [...generated].sort(
      () => Math.random() - 0.5
    );

    setProcesses(shuffled);

    // Reset Level State
    setTimeLeft(config.timeLimit);

    setExecutionComplete(false);

    setShowExecution(false);

    setRunningProcess(null);

    setMessage("");

    setMetrics(null);

    setGameOver(false);
  }

  // =========================
  // INITIAL LOAD
  // =========================

  useEffect(() => {

    generateLevel(1);

  }, []);

  // =========================
  // TIMER ENGINE
  // =========================

  useEffect(() => {

    if (gameOver) return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => {

        if (prev <= 1) {

          clearInterval(timer);

          setGameOver(true);

          setMessage(
            "⏰ Time Over! Retry Level."
          );

          return 0;
        }

        return prev - 1;
      });

    }, 1000);

    return () => clearInterval(timer);

  }, [gameOver]);

  // =========================
  // DRAG END
  // =========================

  function handleDragEnd(event) {

    const { active, over } = event;

    if (!over || active.id === over.id)
      return;

    const oldIndex = processes.findIndex(
      (p) => p.pid === active.id
    );

    const newIndex = processes.findIndex(
      (p) => p.pid === over.id
    );

    setProcesses(
      arrayMove(
        processes,
        oldIndex,
        newIndex
      )
    );
  }

  // =========================
  // VALIDATE FCFS
  // =========================
async function validateFCFS() {

  if (gameOver) return;

  setExecutionComplete(false);

  setRunningProcess(null);

  const isCorrect =
    validateOrder(
      processes,
      correctOrder
    );

  // =========================
  // WRONG ANSWER
  // =========================

  if (!isCorrect) {

    setMessage(
      "❌ Wrong Order! -10 Points"
    );

    setScore((prev) =>
      Math.max(0, prev - 10)
    );

    return;
  }

  // =========================
  // CORRECT ANSWER
  // =========================

  const bonus = timeLeft * 2;

  const earnedScore =
    100 + bonus;

  setScore(
    (prev) => prev + earnedScore
  );

  setMessage(
    `✅ Correct FCFS! +${earnedScore} Points`
  );

  // =========================
  // CALCULATE METRICS
  // =========================

  const calculatedMetrics =
    calculateMetrics(correctOrder);

  setMetrics(calculatedMetrics);

  setShowExecution(true);

  // =========================
  // EXECUTION SIMULATION
  // =========================

  await runExecution({

    processes:
      calculatedMetrics.completedProcesses,

    setRunningProcess,

  });

  setExecutionComplete(true);

  // =========================
  // NEXT LEVEL
  // =========================

  setTimeout(() => {

    setLevel((prevLevel) => {

      if (prevLevel >= 5) {

        setMessage(
          "🏆 Congratulations! All Levels Complete!"
        );

        setGameOver(true);

        return prevLevel;
      }

      const nextLevel =
        prevLevel + 1;

      generateLevel(nextLevel);

      return nextLevel;
    });

  }, 3000);
}

  // =========================
  // RESTART GAME
  // =========================

  function restartGame() {

    generateLevel(level);
  }

  // =========================
  // UI
  // =========================

  return (

    <div className="min-h-screen bg-[#06121f] text-white px-6 py-5">

      {/* HEADER */}
      <HeaderPanel
        timeLeft={timeLeft}
        score={score}
        level={level}
        title="FCFS CPU Scheduling"
      />

      {/* WELCOME */}
      <WelcomePanel
  title="Welcome to CPU Lab"
  description="
  Arrange processes according to
  FCFS scheduling.
  "
/>

      {/* MAIN DASHBOARD */}
<DashboardLayout>

  {/* LEFT PANEL */}
  <div className="col-span-12 xl:col-span-4 space-y-6">

    <ProcessQueue
      processes={processes}
      handleDragEnd={handleDragEnd}
    />

    <ControlPanel
      validateFCFS={validateFCFS}
      restartGame={restartGame}
    />

    <ResultPanel
      message={message}
    />

  </div>

  {/* RIGHT PANEL */}
  <div className="col-span-12 xl:col-span-8 space-y-6">

    {
      !showExecution ? (

        <div className="
        bg-slate-800/40
        backdrop-blur-sm
        border border-cyan-400/20
        rounded-2xl
        p-8
        shadow-lg shadow-cyan-500/5
        min-h-[350px]
        flex flex-col justify-center
        ">

          <h2 className="text-4xl font-bold mb-4">
            Mission
          </h2>

          <p className="text-slate-300 text-lg leading-relaxed">

            Arrange the processes according to
            FCFS scheduling.

          </p>

          <p className="text-slate-400 mt-3">

            The CPU execution sequence will be
            revealed after successful scheduling.

          </p>

        </div>

      ) : (

        <>
  <ExecutionPanel
    processes={
      metrics
        ? metrics.completedProcesses
        : []
    }
    runningProcess={runningProcess}
  />

  <GanttChart
    executionComplete={executionComplete}
    metrics={metrics}
  />

  <MetricsPanel
    metrics={metrics}
  />
</>
      )
    }

  </div>

</DashboardLayout>
</div>
);
}

export default FCFSLab;