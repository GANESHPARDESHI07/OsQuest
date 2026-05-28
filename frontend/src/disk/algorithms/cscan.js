export function CSCAN(

head,
queue

){

if(!queue.length)
return null;

const sorted=

[...queue]

.sort(

(a,b)=>

a.track-b.track

);

const right=

sorted.filter(

req=>

req.track>=head

);

if(
right.length
){

return right[0];

}

return sorted[0];

}