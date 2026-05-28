export const fifoLevels = [

  {
    level: 1,

    frameCount: 3,

    sequence: [
      7,0,1,2,0,3,0,4
    ],

    description:
      "Learn basic FIFO replacement.",

    targetScore: 30,
  },

  {
    level: 2,

    frameCount: 4,

    sequence: [
      1,2,3,4,1,2,5,1,2,3,4,5
    ],

    description:
      "More frames, longer sequence.",

    targetScore: 60,
  },

  {
    level: 3,

    frameCount: 3,

    sequence: [
      1,2,3,4,1,2,5,1,2,3,4,5
    ],

    description:
      "Belady anomaly setup begins.",

    targetScore: 80,
  },
];