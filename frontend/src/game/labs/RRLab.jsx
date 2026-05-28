import { useEffect, useState } from "react";

import {
  arrayMove,
} from "@dnd-kit/sortable";

import { generateProcesses }
from "../logic/generateProcesses";

import { rrScheduler }
from "../logic/rrScheduler";

import { levelConfig }
from "../data/levelConfig";

import WelcomePanel
from "../components/WelcomePanel";

import ProcessQueue
from "../components/ProcessQueue";

import ControlPanel
from "../components/ControlPanel";

import ExecutionPanel
from "../components/ExecutionPanel";

import GanttChart
from "../components/GanttChart";

import ResultPanel
from "../components/ResultPanel";

import DashboardLayout
from "../components/DashboardLayout";

import HeaderPanel
from "../components/HeaderPanel";

function RRLab() {

  // =========================
  // STATES
  // =========================

  const [processes, setProcesses] =
    useState([]);

  const [timeline, setTimeline] =
    useState([]);

  const [message, setMessage] =
    useState("");

  const [runningIndex,
setRunningIndex] =
    useState(null);

  const [executionComplete,
    setExecutionComplete] =
    useState(false);

  const [showExecution,
    setShowExecution] =
    useState(false);

  const [level, setLevel] =
    useState(1);

  const [timeLeft, setTimeLeft] =
    useState(60);

  const [score, setScore] =
    useState(0);

  const [quantum, setQuantum] =
    useState(2);

  const [gameOver, setGameOver] =
    useState(false);

  // =========================
  // GENERATE LEVEL
  // =========================

  function generateLevel(
    currentLevel
  ) {

    const config =
      levelConfig[currentLevel];

    const generated =
      generateProcesses(
  config.processCount
)

    const shuffled =
      [...generated].sort(
        () => Math.random() - 0.5
      );

    setProcesses(shuffled);

    setTimeline([]);

    setExecutionComplete(false);

    setShowExecution(false);

    setRunningIndex(null);

    setMessage("");

    setGameOver(false);

    setTimeLeft(
      config.timeLimit
    );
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

    return () =>
      clearInterval(timer);

  }, [gameOver]);

  // =========================
  // DRAG END
  // =========================

  function handleDragEnd(event) {

    const { active, over } =
      event;

    if (
      !over ||
      active.id === over.id
    ) {
      return;
    }

    const oldIndex =
      processes.findIndex(
        (p) =>
          p.pid === active.id
      );

    const newIndex =
      processes.findIndex(
        (p) =>
          p.pid === over.id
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
  // RUN ROUND ROBIN
  // =========================

 async function validateRR() {

  setShowExecution(true);

  const rrTimeline =
    rrScheduler(
      processes,
      quantum
    );

  setTimeline(rrTimeline);

  setMessage(
    "✅ Round Robin Executed!"
  );

  // Animation
  for (

    const [index, slice]

    of rrTimeline.entries()

  ) {

    setRunningIndex(index);

    await new Promise(

      (resolve) =>

        setTimeout(
          resolve,
          1000
        )

    );
  }

  setRunningIndex(null);

  setExecutionComplete(true);

  setScore(
    (prev) =>
      prev + 100
  );

  // Level progression
  setTimeout(() => {

    if (level < 5) {

      const nextLevel =
        level + 1;

      setLevel(nextLevel);

      generateLevel(
        nextLevel
      );
    }

  }, 3000);
}

  // =========================
  // RESTART
  // =========================

  function restartGame() {

    generateLevel(level);
  }

  // =========================
  // UI
  // =========================

  return (

    <div className="
    min-h-screen
    bg-[#06121f]
    text-white
    px-6 py-5
    ">

      {/* HEADER */}
      <HeaderPanel
        timeLeft={timeLeft}
        score={score}
        level={level}
        title=" Round Robin Scheduling "
      />

      {/* WELCOME */}
      <WelcomePanel
        title=" Welcome to RR Lab "
        description=" Execute processes using Round Robin Scheduling."
      />

      {/* QUANTUM */}
      <div className="mb-6">

        <label className="
        text-lg
        text-slate-300
        mr-4
        ">

          Time Quantum:

        </label>

        <input
          type="number"
          min="1"
          value={quantum}
          onChange={(e) =>
            setQuantum(
              Number(
                e.target.value
              )
            )
          }
          className="
          bg-slate-800
          border
          border-cyan-400/30
          rounded-xl
          px-4 py-2
          w-24
          text-white
          "
        />

      </div>

      {/* MAIN DASHBOARD */}
      <DashboardLayout>

        {/* LEFT PANEL */}
        <div className="
        col-span-12
        xl:col-span-4
        space-y-6
        ">

          <ProcessQueue
            processes={processes}
            handleDragEnd={
              handleDragEnd
            }
          />

          <ControlPanel
            validateFCFS={
              validateRR
            }
            restartGame={
              restartGame
            }
          />

          <ResultPanel
            message={message}
          />

        </div>

        {/* RIGHT PANEL */}
        <div className="
        col-span-12
        xl:col-span-8
        space-y-6
        ">

          {

            !showExecution ? (

              <div className="
              bg-slate-800/40
              backdrop-blur-sm
              border
              border-cyan-400/20
              rounded-2xl
              p-8
              shadow-lg
              shadow-cyan-500/5
              min-h-[350px]
              flex
              flex-col
              justify-center
              ">

                <h2 className="
                text-4xl
                font-bold
                mb-4
                ">

                  Mission

                </h2>

                <p className="
                text-slate-300
                text-lg
                leading-relaxed
                ">

                  Observe how
                  Round Robin
                  rotates CPU
                  execution
                  using time slices.

                </p>

                <p className="
                text-slate-400
                mt-3
                ">

                  Different
                  quantum values
                  produce different
                  execution behavior.

                </p>

              </div>

            ) : (

              <>

                <ExecutionPanel
                  processes={
                    timeline
                  }
                  runningIndex={runningIndex}
                />

                <GanttChart
                  executionComplete={
                    executionComplete
                  }
                  timeline={
                    timeline
                  }
                />

              </>

            )

          }

        </div>

      </DashboardLayout>

    </div>
  );
}

export default RRLab;