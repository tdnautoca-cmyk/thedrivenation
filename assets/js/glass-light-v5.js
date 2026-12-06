"use strict";
if(matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&!matchMedia("(prefers-reduced-transparency:reduce)").matches){
const selector=".optical-hero,.navrow,.quick-search,.filters,.card,.budget-grid a,.steps article,.panel,.cta,.btn";
let active=null,frame=0,x=50,y=0;
document.addEventListener("pointermove",e=>{const node=e.target instanceof Element?e.target.closest(selector):null;if(node!==active){if(active){active.style.removeProperty("--light-x");active.style.removeProperty("--light-y")}active=node}if(!node)return;const r=node.getBoundingClientRect();x=Math.max(0,Math.min(100,(e.clientX-r.left)/Math.max(1,r.width)*100));y=Math.max(0,Math.min(100,(e.clientY-r.top)/Math.max(1,r.height)*100));if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(active){active.style.setProperty("--light-x",x.toFixed(1)+"%");active.style.setProperty("--light-y",y.toFixed(1)+"%")}})},{passive:true});
document.documentElement.addEventListener("pointerleave",()=>{if(active){active.style.removeProperty("--light-x");active.style.removeProperty("--light-y")}active=null});
}