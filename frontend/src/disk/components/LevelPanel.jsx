
function LevelPanel({

level,
algorithms

}){

return(

<div className="
bg-zinc-950
rounded-xl
p-4
text-white
w-full
">

<h2 className="
text-lg
font-bold
mb-3
">

Level

</h2>

<p className="
text-cyan-400
text-lg
mb-4
">

{level}

</p>

<h3 className="
mb-2
text-sm
text-zinc-400
">

Unlocked Algorithms

</h3>

<div className="
space-y-2
">

{

algorithms.map(

algo=>(

<div

key={algo}

className="
bg-zinc-800
p-2
rounded-lg
text-sm
"

>

{algo}

</div>

)

)

}

</div>

</div>

);

}

export default LevelPanel;
