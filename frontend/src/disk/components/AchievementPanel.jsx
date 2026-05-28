
function AchievementPanel({

achievements

}){

return(

<div className="
bg-zinc-950
rounded-xl
p-4
w-full
text-white
">

<h2 className="
text-lg
font-bold
mb-4
">

Achievements

</h2>

<div className="
space-y-2
max-h-[250px]
overflow-y-auto
">

{

achievements.map(

badge=>(

<div

key={badge}

className="
bg-yellow-500
text-black
p-2
rounded-lg
text-sm
"

>

🏆 {badge}

</div>

)

)

}

</div>

</div>

);

}

export default AchievementPanel;

