export const optimalLevels = [

  {
    level: 1,

    frameCount: 3,

    sequence: [
      7,0,1,2,0,3,0,4
    ],

    description:
      "Learn future-based replacement.",

    targetScore: 30,
  },

  {
    level: 2,

    frameCount: 4,

    sequence: [
      1,2,3,2,4,1,5,2,1
    ],

    description:
      "Predict future page usage carefully.",

    targetScore: 60,
  },

  {
    level: 3,

    frameCount: 3,

    sequence: [
      1,2,3,4,1,2,5,1,2,3,4,5
    ],

    description:
      "Classic optimal replacement challenge.",

    targetScore: 100,
  },
];