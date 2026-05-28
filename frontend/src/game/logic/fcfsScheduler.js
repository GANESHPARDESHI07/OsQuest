export function fcfsScheduler(processes) {

  const sorted = [...processes].sort(
    (a, b) => a.arrivalTime - b.arrivalTime
  );

  return sorted;
}