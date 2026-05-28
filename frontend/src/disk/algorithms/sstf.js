export function SSTF(head, queue) {
  if (!queue.length) return null;

  return queue.reduce((closest, current) => {
    const currentDistance =
      Math.abs(current.track - head);

    const closestDistance =
      Math.abs(closest.track - head);

    return currentDistance < closestDistance
      ? current
      : closest;
  });
}