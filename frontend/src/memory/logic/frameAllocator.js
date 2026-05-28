export function allocateFrame(freeFrames) {

  if (freeFrames.length === 0) {
    return null;
  }

  return freeFrames[0];
}