export function generateProcesses(
  count = 5,
  fixedArrival = false
) {

  const processes = [];

  const usedArrivalTimes = [];

  const usedBurstTimes = [];

  const usedPriorities = [];

  for (let i = 0; i < count; i++) {

    let arrivalTime;

    let burstTime;

    // =========================
    // ARRIVAL TIME
    // =========================

    // FOR SJF
    if (fixedArrival) {

      arrivalTime = 0;

    }

    // FOR FCFS
    else {

      do {

        arrivalTime =
          Math.floor(Math.random() * 10);

      }
      while (
        usedArrivalTimes.includes(arrivalTime)
      );

      usedArrivalTimes.push(arrivalTime);
    }

    // =========================
    // UNIQUE BURST TIME
    // =========================

    do {

      burstTime =
        Math.floor(Math.random() * 9) + 1;

    }
    while (
      usedBurstTimes.includes(burstTime)
    );

    usedBurstTimes.push(burstTime);

    // =========================
    // CREATE PROCESS
    // =========================

    let priority;

    do {

      priority =
        Math.floor(Math.random() * 20) + 1;

        }
        while (
        usedPriorities.includes(priority)
        );

        usedPriorities.push(priority);

    processes.push({

      pid: `P${i + 1}`,

      arrivalTime,

      burstTime,

      priority,
    
    });

  }

  return processes;
}