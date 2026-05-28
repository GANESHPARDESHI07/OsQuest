
import { useState } from "react";

import OverviewMode from "../memory/modes/OverviewMode";
import FIFOMode from "../memory/modes/fifo/FIFOMode";
import LRUMode from "../memory/modes/lru/LRUMode";
import ComparisonMode from "../memory/modes/comparison/ComparisonMode";
import OptimalMode from "../memory/modes/optimal/OptimalMode";
import BeladyMode from "../memory/modes/belady/BeladyMode";

import MemoryHub from "../memory/components/MemoryHub";

function MemoryLab() {

const[
selectedMode,
setSelectedMode
]=useState(null);



if(
selectedMode==="OVERVIEW"
){

return(

<OverviewMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



if(
selectedMode==="FIFO"
){

return(

<FIFOMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



if(
selectedMode==="LRU"
){

return(

<LRUMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



if(
selectedMode==="COMPARISON"
){

return(

<ComparisonMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



if(
selectedMode==="OPTIMAL"
){

return(

<OptimalMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



if(
selectedMode==="BELADY"
){

return(

<BeladyMode
goBack={()=>
setSelectedMode(null)
}
/>

);

}



/* HOME SCREEN */

return(

<div className="
min-h-screen
bg-black
text-white
p-8
">

<h1 className="
text-5xl
font-bold
text-cyan-400
mb-6
">

MEMORY DEPARTMENT

</h1>

<p className="
text-zinc-400
mb-6
">

Use WASD or Arrow Keys to walk.
Press ENTER near a room.

</p>

<MemoryHub
onEnter={
setSelectedMode
}
/>

</div>

);

}

export default MemoryLab;

