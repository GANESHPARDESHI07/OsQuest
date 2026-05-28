export function priorityScheduler(
  processes
) {

  return [...processes].sort(
    (a, b) => {

      // Lower priority number
      // executes first

      if (
        a.priority !== b.priority
      ) {

        return (
          a.priority - b.priority
        );
      }

      // Tie breaker
      return (
        a.arrivalTime -
        b.arrivalTime
      );
    }
  );
}