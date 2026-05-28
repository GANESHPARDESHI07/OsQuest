export async function runExecution({

  processes,

  setRunningProcess,

  executionSpeed = 1200,

}) {

  for (const process of processes) {

    setRunningProcess(
      process.pid
    );

    await new Promise((resolve) =>
      setTimeout(
        resolve,
        executionSpeed
      )
    );
  }

  setRunningProcess(null);
}