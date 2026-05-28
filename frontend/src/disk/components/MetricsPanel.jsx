
function MetricsPanel({

seekTime,
queue,
starvingRequests,
score,
algorithm

}) {

return (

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

Metrics

</h2>

<div className="
flex
flex-col
gap-3
">

<div>

<p className="
text-zinc-400
text-sm
">

Algorithm

</p>

<p>

{algorithm}

</p>

</div>

<div>

<p className="
text-zinc-400
text-sm
">

Total Seek

</p>

<p>

{seekTime}

</p>

</div>

<div>

<p className="
text-zinc-400
text-sm
">

Queue Size

</p>

<p>

{queue.length}

</p>

</div>

<div>

<p className="
text-zinc-400
text-sm
">

Starving Requests

</p>

<p className="
text-red-500
">

{starvingRequests}

</p>

</div>

<div>

<p className="
text-zinc-400
text-sm
">

Score

</p>

<p className="
text-green-400
">

{score}

</p>

</div>

</div>

</div>

);

}

export default MetricsPanel;

