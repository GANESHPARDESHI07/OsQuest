
export const rooms = [

{
id:"OVERVIEW",
x:25,
y:20,
color:"bg-cyan-500"
},

{
id:"COMPARISON",
x:50,
y:10,
color:"bg-yellow-500"
},

{
id:"BELADY",
x:10,
y:50,
color:"bg-red-500"
},

{
id:"OPTIMAL",
x:25,
y:75,
color:"bg-green-500"
},

{
id:"FIFO",
x:50,
y:93,
color:"bg-blue-500"
},

{
id:"LRU",
x:75,
y:75,
color:"bg-purple-500"
}

];



export const graph={

ENTRANCE:{
x:85,
y:50,
left:"HALL"
},

HALL:{
x:65,
y:50,
left:"HUB",
right:"ENTRANCE"
},

HUB:{
x:50,
y:50,

up:"COMPARISON",
left:"BELADY",
down:"FIFO",
right:"LRU"

},

COMPARISON:{
x:50,
y:15,
down:"HUB",
room:"COMPARISON"
},

BELADY:{
x:20,
y:50,
right:"HUB",
room:"BELADY"
},

OPTIMAL:{
x:35,
y:75,
up:"HUB",
room:"OPTIMAL"
},

FIFO:{
x:50,
y:80,
up:"HUB",
room:"FIFO"
},

LRU:{
x:70,
y:75,
left:"HUB",
room:"LRU"
}

};

