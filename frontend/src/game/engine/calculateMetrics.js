export function calculateMetrics(
  processes
) {

  let currentTime = 0;

  const completedProcesses = [];

  for (const process of processes) {

    const startTime =
      Math.max(
        currentTime,
        process.arrivalTime
      );

    const completionTime =
      startTime +
      process.burstTime;

    const turnaroundTime =
      completionTime -
      process.arrivalTime;

    const waitingTime =
      turnaroundTime -
      process.burstTime;

    completedProcesses.push({

      ...process,

      startTime,

      completionTime,

      turnaroundTime,

      waitingTime,

    });

    currentTime = completionTime;
  }

  const throughput =
    completedProcesses.length /
    currentTime;

  return {

    completedProcesses,

    throughput,

  };
}