export function rrScheduler(
  processes,
  quantum
) {

  // Deep copy processes
  const queue = processes.map(
    (process) => ({

      ...process,

      remainingBurst:
        process.burstTime,

    })
  );

  const timeline = [];

  let currentTime = 0;

  while (queue.some(
    (p) => p.remainingBurst > 0
  )) {

    for (const process of queue) {

      // Skip completed
      if (
        process.remainingBurst <= 0
      ) {
        continue;
      }

      // Execute slice
      const executionTime =
        Math.min(
          quantum,
          process.remainingBurst
        );

      timeline.push({

        pid: process.pid,

        executed:
          executionTime,

        startTime:
          currentTime,

        endTime:
          currentTime +
          executionTime,

      });

      currentTime += executionTime;

      process.remainingBurst -=
        executionTime;
    }
  }

  return timeline;
}

