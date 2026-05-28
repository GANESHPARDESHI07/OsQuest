function Room({

room,
active

}){

return(

<div

className={`

absolute
w-40
h-28
rounded-2xl
flex
flex-col
justify-center
items-center
text-white
font-bold
border-4
border-zinc-700
shadow-xl
transition-all
duration-300

${room.color}

${
active
?

"ring-4 ring-cyan-400 scale-110"

:

""
}

`}

style={{

left:`${room.x}%`,
top:`${room.y}%`,
transform:"translate(-50%,-50%)"

}}

>

<div className="
text-2xl
">

🚪

</div>

<p>

{room.id}

</p>

<p className="
text-xs
opacity-70
">

Department

</p>

</div>

);

}

export default Room;