const E=require('./engine.js'), N=12000, results=[];
for(let b=1;b<=4;b++){
  const rows=['classic','reserve'].map(strategy=>({strategy,marks:b,win:0,top3:0,top8:0,top20:0,top50:0}));
  for(let i=0;i<N;i++){const seed=Math.imul(i+1,2654435761)>>>0;for(const r of rows){const rank=E.simulate(seed,b,r.strategy).rank;for(const key of ['win','top3','top8','top20','top50'])r[key]+=rank<=(key==='win'?1:+key.slice(3));}}
  for(const r of rows){for(const key of ['win','top3','top8','top20','top50'])r[key]/=N;r.winGivenTop50=r.win/r.top50;}results.push(...rows);
}
console.log(JSON.stringify({N,results},null,2));
