let nextPID = 1;

const priorities = [
  "LOW",
  "MEDIUM",
  "HIGH"
];

export function generateProcess() {

  return {

  id: crypto.randomUUID(),

  pid: nextPID++,

  memory:
    (Math.floor(Math.random() * 5) + 1)
    * 1024,

  priority:
    priorities[
      Math.floor(
        Math.random() * priorities.length
      )
    ],

  timeout:
    Math.floor(Math.random() * 15) + 10,

  duration:
    Math.floor(Math.random() * 20) + 10,

  status: "WAITING",
};
}