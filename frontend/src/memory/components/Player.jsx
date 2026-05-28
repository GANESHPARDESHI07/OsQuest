function Player({

x,
y

}){

return(

<img

src="/player.png"

alt="player"

className="
absolute
w-20
h-30
object-contain
z-50
transition-all
duration-100
drop-shadow-[0_0_8px_cyan]
"

style={{

left:`${x}%`,
top:`${y}%`,

transform:
"translate(-50%,-50%)"

}}

/>

);

}

export default Player;