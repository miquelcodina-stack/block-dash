/* Generación procedural por patrones ponderados */
window.BlockGenerator = class BlockGenerator {
  constructor(){this.reset()}
  reset(){this.queue=[];this.nextX=620;this.lastId="";this.count=0}
  choose(){
    let pool=window.BLOCK_STRUCTURES;
    // Evita repetir el mismo patrón demasiadas veces seguidas
    if(this.lastId && Math.random()<.72) pool=pool.filter(p=>p.id!==this.lastId);
    const total=pool.reduce((s,p)=>s+p.weight,0);let r=Math.random()*total;
    for(const p of pool){r-=p.weight;if(r<=0){this.lastId=p.id;return p}}
    return pool[0];
  }
  fill(distance,speed){
    while(this.nextX<1100){
      const pattern=this.choose(),unit=48;
      const base=this.nextX;
      for(const item of pattern.items){
        if(item.type==="gap") this.queue.push({type:"gap",x:base+item.x*unit,w:item.w*unit});
        else this.queue.push({...item,x:base+item.x*unit,pattern:pattern.id});
      }
      const width=Math.max(...pattern.items.map(i=>(i.x+(i.w||1))*unit));
      const spacing=Math.max(100,190-speed*4)+Math.random()*90;
      this.nextX=base+width+spacing;
      this.count++;
    }
  }
};
