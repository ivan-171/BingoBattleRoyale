/* Bingo Battle Royale — rules entirely deterministic given seed. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.BingoBR=api})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const ROUNDS=Object.freeze([{name:'Clasificatoria',draw:15,keep:50},{name:'Segundo corte',draw:25,keep:20},{name:'Zona final',draw:35,keep:8},{name:'Semifinal',draw:45,keep:3},{name:'Gran final',draw:55,keep:1}]);
const LEVELS=Object.freeze([{xp:0,marks:0,name:'Debutante'},{xp:12,marks:1,name:'Amuleto I'},{xp:36,marks:2,name:'Amuleto II'},{xp:72,marks:3,name:'Amuleto III'},{xp:120,marks:4,name:'Amuleto IV'}]);
const LINES=[];for(let i=0;i<5;i++){LINES.push(Array.from({length:5},(_,j)=>i*5+j));LINES.push(Array.from({length:5},(_,j)=>i+j*5))}LINES.push([0,6,12,18,24],[4,8,12,16,20]);const MASKS=LINES.map(a=>a.reduce((m,i)=>m|(1<<i),0));
function rng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function shuffle(a,r){const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function card(r){let a=[];for(let c=0;c<5;c++){let s=shuffle(Array.from({length:15},(_,i)=>c*15+i+1),r).slice(0,5);for(let row=0;row<5;row++)a[row*5+c]=s[row]}a[12]=0;return a}
function popcount(n){let x=n>>>0,c=0;while(x){x&=x-1;c++}return c}
function score(mask){let lines=0;for(const m of MASKS)if((mask&m)===m)lines++;return{lines,marks:popcount(mask)-1}}
function levelFor(xp){return LEVELS.reduce((last,l)=>xp>=l.xp?l:last,LEVELS[0])}
function create(seed,bonus=0){if(!Number.isInteger(bonus)||bonus<0||bonus>4)throw Error('Invalid bonus');const r=rng(seed),draws=shuffle(Array.from({length:75},(_,i)=>i+1),r),players=Array.from({length:100},(_,id)=>({id,card:card(r),mask:1<<12,bonusMask:0,rank:null,active:true,ties:Array.from({length:ROUNDS.length},()=>r())}));const wild=shuffle(Array.from({length:25},(_,i)=>i).filter(i=>i!==12),r).slice(0,bonus);for(const i of wild)players[0].bonusMask|=1<<i;players[0].mask|=players[0].bonusMask;return{seed:seed>>>0,bonus,draws,players,drawn:[],round:0,phase:'draw',lastCut:null,rank:null,complete:false,cutHistory:[]}}
function standings(game){return game.players.filter(p=>p.active).map(p=>({id:p.id,...score(p.mask),tie:p.ties[Math.min(game.round,ROUNDS.length-1)]})).sort((a,b)=>b.lines-a.lines||b.marks-a.marks||a.tie-b.tie||a.id-b.id)}
function draw(game){if(game.phase!=='draw'||game.complete)return null;const n=game.draws[game.drawn.length];game.drawn.push(n);for(const p of game.players){if(!p.active)continue;const i=p.card.indexOf(n);if(i>=0)p.mask|=1<<i}if(game.drawn.length===ROUNDS[game.round].draw){const ranked=standings(game),r=ROUNDS[game.round],cut={round:game.round,name:r.name,previous:ranked.length,keep:r.keep,rank:ranked.findIndex(p=>p.id===0)+1,threshold:ranked[r.keep-1],player:ranked.find(p=>p.id===0)||null,eliminated:ranked.slice(r.keep).map(p=>p.id)};for(let i=r.keep;i<ranked.length;i++){const p=game.players[ranked[i].id];p.active=false;p.rank=i+1}if(cut.rank>r.keep||r.keep===1){game.rank=cut.rank;game.complete=true;game.phase='result';if(r.keep===1&&cut.rank===1)game.players[0].rank=1}else{game.phase='cut'}game.lastCut=cut;game.cutHistory.push(cut)}return n}
function next(game){if(game.phase!=='cut'||game.complete)return false;game.round++;game.phase='draw';return true}
function reward(rank){if(!Number.isInteger(rank)||rank<1||rank>100)return 0;return rank===1?16:rank<=3?10:rank<=8?7:rank<=20?5:rank<=50?3:2}
function simulate(seed,bonus=0){const game=create(seed,bonus);while(!game.complete){if(game.phase==='cut')next(game);else draw(game)}return{rank:game.rank,drawn:game.drawn.length,rounds:game.cutHistory.length,xp:reward(game.rank)}}
return{ROUNDS,LEVELS,LINES,MASKS,rng,shuffle,card,score,levelFor,create,standings,draw,next,reward,simulate};
});
