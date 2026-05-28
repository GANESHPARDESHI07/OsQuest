export function calculateMetrics(processes) {

  let currentTime = 0;

  const completedProcesses = [];

  for (const process of processes) {

    // CPU waits if process arrives later
    if (currentTime < process.arrivalTime) {
      currentTime = process.arrivalTime;
    }

    const startTime = currentTime;

    const completionTime =
      startTime + process.burstTime;

    const turnaroundTime =
      completionTime - process.arrivalTime;

    const waitingTime =
      turnaroundTime - process.burstTime;

    completedProcesses.push({
      ...process,
      startTime,
      completionTime,
      turnaroundTime,
      waitingTime,
    });

    currentTime = completionTime;
  }

  // Throughput
  const throughput =
    completedProcesses.length / currentTime;

  return {
    completedProcesses,
    throughput,
    totalTime: currentTime,
  };
}