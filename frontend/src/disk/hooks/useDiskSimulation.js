import {
  useState,
  useEffect
}
from "react";

import { getNextRequest }
from "../engine/diskEngine";


import {

compareAlgorithms

}

from "../utils/compareAlgorithms";

import {

challenges

}

from "../data/challenges";

import {

achievements

}

from "../data/achievements";

const initialQueue = [

  {
    id: 1,
    track: 98,
    priority: "urgent",
    waitTime: 0,
  },

  {
    id: 2,
    track: 183,
    priority: "normal",
    waitTime: 0,
  },

  {
    id: 3,
    track: 37,
    priority: "premium",
    waitTime: 0,
  },

  {
    id: 4,
    track: 122,
    priority: "normal",
    waitTime: 0,
  },

  {
    id: 5,
    track: 14,
    priority: "urgent",
    waitTime: 0,
  },

];
export default function useDiskSimulation() {

  const [queue, setQueue]
    = useState(initialQueue);
    const [baseQueue] =
useState(initialQueue);

  const [head, setHead]
    = useState(53);

    const [direction, setDirection]
  = useState("right");

  const [algorithm, setAlgorithm]
    = useState("FCFS");

  const [seekTime, setSeekTime]
    = useState(0);

    const [isRunning, setIsRunning]
= useState(false);


    const [path, setPath]
  = useState([53]);

  const [requestId, setRequestId]
= useState(6);

const [score, setScore]
= useState(0);

const [

prediction,
setPrediction

] = useState("");

const [

comparison,
setComparison

]

=

useState(null);

const [

activeChallenge,
setActiveChallenge

]

=

useState(

challenges[0]

);

const [

level,
setLevel

]

=

useState(1);

const [

unlockedAchievements,

setUnlockedAchievements

]

=

useState([]);


function generateRequest() {

    const priorities = [

        "normal",
        "urgent",
        "premium"

    ];

    const newRequest = {

        id: requestId,

        track:
        Math.floor(
            Math.random()*200
        ),

        priority:

        priorities[
            Math.floor(
                Math.random()*3
            )
        ],

        waitTime:0

    };

    setRequestId(
        prev=>prev+1
    );

   setQueue(prev=>{

    if(prev.length>=12)
        return prev;

    return [

        ...prev,
        newRequest

    ];

});

}

  function stepSimulation() {

    if (!queue.length) return;

    const nextRequest =
      getNextRequest(
        algorithm,
        head,
        queue,
        direction
      );

    if (!nextRequest) return;

    const distance =
      Math.abs(
        nextRequest.track - head
      );

    setSeekTime(prev =>
      prev + distance
    );

    setHead(nextRequest.track);

    if (algorithm === "SCAN") {

  if (
    direction === "right"
    &&
    nextRequest.track >= 180
  ) {

    setDirection("left");
  }

  else if (

    direction === "left"
    &&
    nextRequest.track <= 20

  ) {

    setDirection("right");
  }
}

    setPath(prev => [
  ...prev,
  nextRequest.track
]);

    setQueue(prev =>
      prev.filter(
      req =>
      req.id !== nextRequest.id
    )

    .map(req => ({

      ...req,

      waitTime:
        req.waitTime + 1,

    }))
    );
  }
  const starvingRequests =
  queue.filter(
    req => req.waitTime >= 3
  ).length;

  function rewardPlayer(
prediction
){

if(
prediction===algorithm
){

setScore(
prev=>prev+100
);

}
else{

setScore(
prev=>Math.max(
0,
prev-50
)
);

}

}

function evaluatePrediction(){

if(
prediction===algorithm
){

setScore(
prev=>

prev+100

);

}
else{

setScore(
prev=>

Math.max(
0,
prev-50
)

);

}

}

function runComparison(){

const result=

compareAlgorithms(
queue
);

setComparison(
result
);

}

  useEffect(()=>{

    if(!isRunning)
        return;

    const requestInterval=

    setInterval(()=>{

        generateRequest();

    },4000);

    return ()=>{

        clearInterval(
            requestInterval
        );

    };

},[
    isRunning,
    requestId
]);

useEffect(()=>{

checkAchievements();

},[
seekTime,
starvingRequests,
prediction,
algorithm
]);

useEffect(() => {

    if (
        score >= 300 &&
        level < 2
    ) {

        setLevel(2);

    }

    else if (

        score >= 700 &&
        level < 3

    ) {

        setLevel(3);

    }

    else if (

        score >= 1200 &&
        level < 4

    ) {

        setLevel(4);

    }

},[
    score
]);

  useEffect(() => {

    if (!isRunning)
        return;

    const interval = setInterval(() => {

        setQueue(currentQueue => {

            if (!currentQueue.length) {

                setIsRunning(false);

                return currentQueue;
            }

            const nextRequest =
            getNextRequest(
                algorithm,
                head,
                currentQueue,
                direction
            );

            if (!nextRequest)
                return currentQueue;

            const distance =
            Math.abs(
                nextRequest.track - head
            );

            setSeekTime(prev =>
                prev + distance
            );

            setHead(
                nextRequest.track
            );

            setPath(prev => [

                ...prev,
                nextRequest.track

            ]);

            return currentQueue

            .filter(
                req =>
                req.id !== nextRequest.id
            )

            .map(req => ({

                ...req,

                waitTime:
                req.waitTime + 1

            }));

        });

    },1000);

    return () =>
        clearInterval(interval);

},[
    isRunning,
    algorithm,
    head,
    direction
]);

function resetSimulation(){

    setQueue(baseQueue);

    setHead(53);

    setSeekTime(0);

    setPath([53]);

    setDirection("right");

    setIsRunning(false);

}

function checkChallenge(){

switch(
activeChallenge.type
){

case "seek":

return (

seekTime
<
activeChallenge.goal

);

case "starvation":

return (

starvingRequests
<
activeChallenge.goal

);

case "score":

return (

score
>=
activeChallenge.goal

);

default:

return false;

}

}

function getUnlockedAlgorithms(){

switch(level){

case 1:

return [

"FCFS",
"SSTF"

];

case 2:

return [

"FCFS",
"SSTF",
"SCAN"

];

case 3:

return [

"FCFS",
"SSTF",
"SCAN",
"LOOK"

];

default:

return [

"FCFS",
"SSTF",
"SCAN",
"LOOK",
"C-SCAN"

];

}

}

function checkAchievements(){

let unlocked=[];

if(
seekTime<150
){

unlocked.push(
"Efficient Seeker"
);

}

if(
starvingRequests===0
){

unlocked.push(
"Starvation Slayer"
);

}

if(
prediction===algorithm
){

unlocked.push(
"Prediction Wizard"
);

}

if(
algorithm==="SCAN"
){

unlocked.push(
"SCAN Master"
);

}

setUnlockedAchievements(

[

...new Set(

[

...unlockedAchievements,
...unlocked

]

)

]

);

}

  return {

      queue,
  head,
  algorithm,
  setAlgorithm,
  seekTime,
  stepSimulation,
  path,
  starvingRequests,

  direction,
setDirection,
isRunning,
setIsRunning,

score,
setScore,
rewardPlayer,
resetSimulation,

prediction,
setPrediction,

evaluatePrediction,

comparison,
runComparison,

activeChallenge,
checkChallenge,

level,
getUnlockedAlgorithms,

unlockedAchievements


  };
}