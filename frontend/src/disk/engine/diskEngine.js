import { FCFS }
from "../algorithms/fcfs";

import { SSTF }
from "../algorithms/sstf";

import { SCAN }
from "../algorithms/scan";

import { LOOK }
from "../algorithms/look";

import { CSCAN }
from "../algorithms/cscan";

export function getNextRequest(

  algorithm,
  head,
  queue,
  direction,

) {

  switch (algorithm) {

    case "FCFS":

      return FCFS(queue);

    case "SSTF":

      return SSTF(
        head,
        queue
      );

    case "SCAN":

      return SCAN(
        head,
        queue,
        direction
      );

    case "LOOK":

return LOOK(

head,
queue,
direction

);

case "C-SCAN":

return CSCAN(

head,
queue

);

    default:

      return FCFS(queue);
  }
}