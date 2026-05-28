
import {useState,useEffect} from "react";

import {rooms} from "../data/memoryMap";

function useMemoryNavigation(onEnter){

const[
player,
setPlayer
]=useState({

x:85,
y:50

});


const[
nearRoom,
setNearRoom
]=useState(
null
);


useEffect(()=>{

function handleKey(e){

const speed=2;

setPlayer(prev=>{

let x=prev.x;
let y=prev.y;

if(
e.key==="ArrowLeft"
||
e.key==="a"
){

x-=speed;

}

if(
e.key==="ArrowRight"
||
e.key==="d"
){

x+=speed;

}

if(
e.key==="ArrowUp"
||
e.key==="w"
){

y-=speed;

}

if(
e.key==="ArrowDown"
||
e.key==="s"
){

y+=speed;

}


x=Math.max(
5,
Math.min(
95,
x
)
);

y=Math.max(
5,
Math.min(
95,
y
)
);

return{
x,
y
};

});

}

window.addEventListener(
"keydown",
handleKey
);

return()=>{

window.removeEventListener(
"keydown",
handleKey
);

};

},[]);



useEffect(()=>{

const found=

rooms.find(room=>{

const distance=

Math.sqrt(

Math.pow(
player.x-room.x,
2
)

+

Math.pow(
player.y-room.y,
2
)

);

return distance<8;

});

setNearRoom(
found||null
);

},[
player
]);



useEffect(()=>{

function enter(e){

if(
e.key==="Enter"
&& nearRoom
){

onEnter(
nearRoom.id
);

}

}

window.addEventListener(
"keydown",
enter
);

return()=>{

window.removeEventListener(
"keydown",
enter
);

};

},[
nearRoom,
onEnter
]);



return{

player,
room:
nearRoom

};

}

export default useMemoryNavigation;

