
function RequestQueue({

queue

}) {

return (

<div className="
bg-zinc-950
p-4
rounded-xl
w-full
">

<h2 className="
text-lg
font-bold
mb-4
text-white
">

Request Queue

</h2>

<div className="
flex
flex-col
gap-2
max-h-[300px]
overflow-y-auto
">

{queue.map(request=>(

<div

key={request.id}

className="
bg-zinc-900
p-2
rounded-lg
flex
justify-between
items-center
text-white
border
border-zinc-800
"

>

<span className="
text-sm
">

Track:
{request.track}

</span>

<span className={`

px-2
py-1
rounded
text-xs

${
request.priority==="urgent"

? "bg-red-500"

: request.priority==="premium"

? "bg-yellow-500"

: "bg-cyan-500"
}

`}>

{request.priority}

</span>

</div>

))}

</div>

</div>

);

}

export default RequestQueue;

