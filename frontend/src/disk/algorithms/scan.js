export function SCAN(

  head,
  queue,
  direction

) {

  if (!queue.length)
    return null;

  const sorted =
    [...queue].sort(

      (a, b) =>
        a.track - b.track

    );

  if (direction === "right") {

    const rightSide =
      sorted.filter(
        req => req.track >= head
      );

    if (rightSide.length) {
      return rightSide[0];
    }

    return sorted[sorted.length - 1];
  }

  const leftSide =
    sorted.filter(
      req => req.track <= head
    );

  if (leftSide.length) {
    return leftSide[leftSide.length - 1];
  }

  return sorted[0];
}