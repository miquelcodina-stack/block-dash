/* Récords y estadísticas locales */
window.BlockSave = {
  read(){try{return JSON.parse(localStorage.getItem("blockDashSave"))||{best:0,attempts:0}}catch{return {best:0,attempts:0}}},
  write(data){try{localStorage.setItem("blockDashSave",JSON.stringify(data))}catch{}},
  get(){return this.read()},
  attempt(){const d=this.read();d.attempts++;this.write(d);return d},
  finish(distance){const d=this.read();if(distance>d.best)d.best=Math.floor(distance);this.write(d);return d}
};
