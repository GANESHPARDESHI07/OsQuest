import Player from "./Player";
import Room from "./Room";

import {
rooms
}
from "../data/memoryMap";

import useMemoryNavigation
from "../hooks/useMemoryNavigation";

function MemoryHub({

onEnter

}){

const{

player,
room:nearRoom

}=useMemoryNavigation(
onEnter
);

return(

<div

className="
relative
h-[700px]
rounded-3xl
overflow-hidden
border
border-zinc-700
bg-gradient-to-br
from-zinc-900
via-zinc-800
to-zinc-900
"

style={{

backgroundImage:
"url('/office-floor.png')",

backgroundRepeat:"repeat",

backgroundSize:"120px 120px"

}}

>


{/* HALLWAYS */}

<div className="
absolute
left-[48.7%]
top-[10%]
w-8
h-[35%]
bg-zinc-600
rounded-full
"/>

<div className="
absolute
left-[12%]
top-[48.7%]
w-[35%]
h-8
bg-zinc-600
rounded-full
"/>

<div className="
absolute
left-[48.7%]
top-[55%]
w-8
h-[32%]
bg-zinc-600
rounded-full
"/>

<div className="
absolute
left-[50%]
top-[48.7%]
w-[25%]
h-8
bg-zinc-600
rounded-full
"/>

<div className="
absolute
left-[72%]
top-[48.7%]
w-[20%]
h-8
bg-zinc-600
rounded-full
"/>

<div
className="
absolute
w-[380px]
h-8
bg-zinc-600
rounded-full
"

style={{

left:"25%",
top:"30%",

transform:"rotate(39deg)"

}}

/>

<div
className="
absolute
w-[380px]
h-8
bg-zinc-600
rounded-full
"

style={{

left:"25%",
top:"63%",

transform:"rotate(-35deg)"

}}

/>

<div className="
absolute

w-[28%]
h-8
bg-zinc-600
rounded-full


"

style={{

left:"45%",
top:"60%",

transform:"rotate(30deg)"

}}

/>




{/* RECEPTION */}

<div

className="
absolute
left-1/2
top-1/2
-translate-x-1/2
-translate-y-1/2
w-56
h-28
bg-zinc-700
rounded-3xl
border-4
border-zinc-500
shadow-xl
flex
flex-col
justify-center
items-center
"

>

<p className="
font-bold
text-xl
">

RECEPTION

</p>

<p className="
text-sm
text-zinc-300
">

Memory Department

</p>

</div>



{/* ROOMS */}

{

rooms.map(

singleRoom=>(

<Room

key={singleRoom.id}

room={singleRoom}

active={
nearRoom?.id===
singleRoom.id
}

/>

)

)

}



<Player

x={player.x}
y={player.y}

/>



{

nearRoom && (

<div className="
absolute
bottom-5
left-1/2
-translate-x-1/2
bg-purple-700
px-6
py-3
rounded-xl
animate-pulse
">

Press ENTER

</div>

)

}

</div>

);

}

export default MemoryHub;