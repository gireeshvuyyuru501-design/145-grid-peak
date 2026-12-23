// Grid Peak — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==2 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  s.h=[...(s.h||[]),a].slice(-4);
  let m=s.h.reduce((x,y)=>x+y)/s.h.length;
  s.p=Math.max(s.p||0,m);
  return [m,s.p,Math.max(0,m-b)]
}
if(typeof module!=='undefined')module.exports=score
