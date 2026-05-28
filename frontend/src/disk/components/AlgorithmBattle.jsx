
function AlgorithmBattle({

comparison

}){

if(!comparison)
return null;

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
mb-4
">

Algorithm Battle

</h2>

<div className="
grid
grid-cols-2
md:grid-cols-3
lg:grid-cols-5
gap-3
">

{

Object.entries(

comparison.results

)

.map(

([algo,seek])=>(

<div

key={algo}

className={`

p-3
rounded-lg

${

comparison.best===algo

?

"bg-green-700"

:

"bg-zinc-800"

}

`}

>

<h3 className="
font-bold
text-sm
mb-2
">

{algo}

</h3>

<p className="
text-sm
">

Seek:
{seek}

</p>

</div>

)

)

}

</div>

</div>

);

}

export default AlgorithmBattle;

