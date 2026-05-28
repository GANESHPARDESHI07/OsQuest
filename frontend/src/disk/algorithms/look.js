export function LOOK(

head,
queue,
direction

){

if(!queue.length)
return null;

const sorted=

[...queue]

.sort(

(a,b)=>

a.track-b.track

);

if(
direction==="right"
){

const right=

sorted.filter(

req=>

req.track>=head

);

if(
right.length
)
return right[0];

return sorted[
sorted.length-1
];

}

const left=

sorted.filter(

req=>

req.track<=head

);

if(
left.length
)

return left[
left.length-1
];

return sorted[0];

}