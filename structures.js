/* Catálogo de patrones. Los pesos se normalizan automáticamente. */
window.BLOCK_STRUCTURES = [
  {id:"single",name:"pincho",weight:25,items:[{type:"spike",x:0}]},
  {id:"double",name:"doble pincho",weight:20,items:[{type:"spike",x:0},{type:"spike",x:1}]},
  {id:"triple",name:"triple pincho",weight:10,items:[{type:"spike",x:0},{type:"spike",x:1},{type:"spike",x:2}]},
  {id:"block",name:"bloque",weight:13,items:[{type:"block",x:0,h:48}]},
  {id:"block-spike",name:"bloque y pincho",weight:10,items:[{type:"block",x:0,h:42},{type:"spike",x:2}]},
  {id:"wide",name:"pinchos separados",weight:10,items:[{type:"spike",x:0},{type:"spike",x:2}]},
  {id:"stairs",name:"escalones",weight:7,items:[{type:"block",x:0,h:35},{type:"block",x:1,h:65}]},
  {id:"combo",name:"combinación",weight:5,items:[{type:"spike",x:0},{type:"block",x:2,h:42},{type:"spike",x:4}]}
];
