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


function simulate(

  algorithm,
  queue

){

  let head = 53;

  let seek = 0;

  let workingQueue =
  [...queue];

  let direction =
  "right";


  while(
    workingQueue.length
  ){

    let next;

    switch(
      algorithm
    ){

      case "FCFS":

        next=
        FCFS(
          workingQueue
        );

      break;


      case "SSTF":

        next=
        SSTF(
          head,
          workingQueue
        );

      break;


      case "SCAN":

        next=
        SCAN(
          head,
          workingQueue,
          direction
        );

      break;


      case "LOOK":

        next=
        LOOK(
          head,
          workingQueue,
          direction
        );

      break;


      case "C-SCAN":

        next=
        CSCAN(
          head,
          workingQueue
        );

      break;


      default:

        next=
        FCFS(
          workingQueue
        );

    }


    if(!next)
      break;


    seek +=
    Math.abs(
      next.track-head
    );

    head =
    next.track;


    workingQueue=

    workingQueue.filter(

      req=>

      req.id!==next.id

    );

  }

  return seek;

}


export function compareAlgorithms(
queue
){

const results={

  FCFS:
  simulate(
    "FCFS",
    queue
  ),

  SSTF:
  simulate(
    "SSTF",
    queue
  ),

  SCAN:
  simulate(
    "SCAN",
    queue
  ),

  LOOK:
  simulate(
    "LOOK",
    queue
  ),

  "C-SCAN":
  simulate(
    "C-SCAN",
    queue
  )

};


const best=

Object.keys(
results
)

.reduce(

(a,b)=>

results[a]
<
results[b]

?a:b

);


return{

results,
best

};

}