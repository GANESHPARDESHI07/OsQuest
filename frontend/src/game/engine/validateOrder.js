export function validateOrder(
  userProcesses,
  correctProcesses
) {

  const userOrder =
    userProcesses.map(
      (process) => process.pid
    );

  const expectedOrder =
    correctProcesses.map(
      (process) => process.pid
    );

  return (
    JSON.stringify(userOrder) ===
    JSON.stringify(expectedOrder)
  );
}