export function sjfScheduler(processes) {

  const sorted = [...processes].sort(
    (a, b) =>
      a.burstTime - b.burstTime
  );

  return sorted;
}