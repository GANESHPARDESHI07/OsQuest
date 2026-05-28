
import useDiskSimulation from "../disk/hooks/useDiskSimulation";

import DiskVisualizer from "../disk/components/DiskVisualizer";
import RequestQueue from "../disk/components/RequestQueue";
import MetricsPanel from "../disk/components/MetricsPanel";
import Timeline from "../disk/components/Timeline";
import LevelPanel from "../disk/components/LevelPanel";
import AchievementPanel from "../disk/components/AchievementPanel";
import AlgorithmBattle from "../disk/components/AlgorithmBattle";

function DiskLab() {

const {

queue,
head,
algorithm,
setAlgorithm,
seekTime,
stepSimulation,
path,
starvingRequests,
direction,
isRunning,
setIsRunning,

score,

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

} = useDiskSimulation();


return (

<div className="
min-h-screen
bg-zinc-900
text-white
p-4
lg:p-6
">

{/* Header */}

<h1 className="
text-3xl
font-bold
mb-6
">

Disk Scheduling Lab

</h1>
{/* Top Control Bar */}

<div className="
flex
flex-wrap
items-center
gap-3
mb-6
bg-zinc-950
p-4
rounded-xl
">

{/* Algorithms */}

<button
onClick={()=>{
setAlgorithm("FCFS");
resetSimulation();
}}
className="
bg-blue-600
px-4
py-2
rounded-lg
"
>
FCFS
</button>

<button
onClick={()=>{
setAlgorithm("SSTF");
resetSimulation();
}}
className="
bg-green-600
px-4
py-2
rounded-lg
"
>
SSTF
</button>

<button

disabled={
!getUnlockedAlgorithms()
.includes("SCAN")
}

onClick={()=>{
setAlgorithm("SCAN");
resetSimulation();
}}

className={`
px-4
py-2
rounded-lg

${
getUnlockedAlgorithms()
.includes("SCAN")

?

"bg-yellow-500"

:

"bg-zinc-700"
}

`}
>

SCAN

</button>


<button
onClick={()=>{
setAlgorithm("LOOK");
resetSimulation();
}}
className="
bg-pink-600
px-4
py-2
rounded-lg
"
>
LOOK
</button>


<button
onClick={()=>{
setAlgorithm("C-SCAN");
resetSimulation();
}}
className="
bg-cyan-700
px-4
py-2
rounded-lg
"
>
C-SCAN
</button>


{/* separator */}

<div className="
hidden
lg:block
h-8
w-[1px]
bg-zinc-700
mx-2
"/>


{/* Prediction */}

<select

value={prediction}

onChange={(e)=>{

setPrediction(
e.target.value
)

}}

className="
bg-zinc-800
rounded-lg
px-3
py-2
"
>

<option value="">
Predict
</option>

<option value="FCFS">
FCFS
</option>

<option value="SSTF">
SSTF
</option>

<option value="SCAN">
SCAN
</option>

</select>


<button

onClick={
evaluatePrediction
}

className="
bg-purple-700
px-4
py-2
rounded-lg
"

>

Submit

</button>


<div className="
hidden
lg:block
h-8
w-[1px]
bg-zinc-700
mx-2
"/>


{/* Controls */}

<button

onClick={()=>

setIsRunning(
!isRunning
)

}

className={`

px-4
py-2
rounded-lg

${

isRunning

?

"bg-red-600"

:

"bg-green-600"

}

`}
>

{

isRunning

?

"Pause"

:

"Start"

}

</button>


<button

onClick={
stepSimulation
}

className="
bg-purple-600
px-4
py-2
rounded-lg
"

>

Step

</button>


<button

onClick={
resetSimulation
}

className="
bg-orange-600
px-4
py-2
rounded-lg
"

>

Reset

</button>


<button

onClick={runComparison}

className="
bg-cyan-600
px-4
py-2
rounded-lg
"

>

Compare

</button>

</div>




{/* Main Dashboard */}

<div className="
grid
grid-cols-1
lg:grid-cols-12
gap-4
">


{/* LEFT PANEL */}

<div className="
lg:col-span-2
space-y-4
">

<div className="
bg-zinc-950
p-4
rounded-xl
">

<h2 className="
font-bold
mb-2
">

Current Challenge

</h2>

<p>

{activeChallenge.title}

</p>

<p className="
text-sm
text-zinc-400
">

{activeChallenge.description}

</p>

<p className={`

mt-3
font-bold

${
checkChallenge()

?

"text-green-500"

:

"text-red-500"
}

`}>

{

checkChallenge()

?

"Completed"

:

"In Progress"

}

</p>

</div>


<RequestQueue
queue={queue}
/>

</div>



{/* CENTER */}

<div className="
lg:col-span-5
space-y-4
">

<DiskVisualizer

head={head}
queue={queue}
path={path}

/>

<Timeline

path={path}

/>

</div>



{/* RIGHT */}

<div className="
lg:col-span-3
space-y-4
">

<div className="
bg-zinc-950
rounded-xl
p-4
">

<h2 className="
font-bold
mb-3
">

Current Status

</h2>

<p>
Algorithm:
<span className="
ml-2
text-cyan-400
">
{algorithm}
</span>
</p>

<p>
Direction:
<span className="
ml-2
text-purple-400
">
{direction}
</span>
</p>

<p>
Seek Time:
{seekTime}
</p>

<p className="
text-red-500
">
Starving:
{starvingRequests}
</p>

<p className="
text-green-500
">
Score:
{score}
</p>

</div>


<MetricsPanel

seekTime={seekTime}
queue={queue}
starvingRequests={starvingRequests}
score={score}
algorithm={algorithm}

/>

<AlgorithmBattle

comparison={comparison}

/>

</div>



{/* FAR RIGHT */}

<div className="
lg:col-span-2
space-y-4
">

<LevelPanel

level={level}

algorithms={
getUnlockedAlgorithms()
}

/>

<AchievementPanel

achievements={
unlockedAchievements
}

/>

</div>

</div>

</div>

);

}

export default DiskLab;

