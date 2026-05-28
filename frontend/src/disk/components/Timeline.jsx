
function Timeline({

path

}){

return(

<div className="
bg-zinc-950
p-4
rounded-xl
w-full
text-white
">

<h2 className="
text-lg
font-bold
mb-4
">

Seek Timeline

</h2>

<div className="
flex
flex-wrap
gap-2
max-h-[140px]
overflow-y-auto
">

{

path.map(

(track,index)=>(

<div

key={index}

className="
bg-purple-700
px-3
py-1
rounded-lg
text-sm
"

>

{track}

</div>

)

)

}

</div>

</div>

);

}

export default Timeline;

