import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync(new URL('../othello.html',import.meta.url),'utf8'),core=html.match(/<script id="othello-engine">([\s\S]*?)<\/script>/)[1],ctx=vm.createContext({});vm.runInContext(core+';globalThis.Othello=Othello;globalThis.ochoose=ochoose;',ctx);const {Othello,ochoose}=ctx;
let seed=92177;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;};const positions=[];while(positions.length<4){const g=new Othello();for(let i=0;i<40&&!g.isGameOver();i++){const moves=g.moves();g.move(moves[rng()%moves.length]);}if(!g.isGameOver())positions.push(g.fen());}
const results={};for(const [a,b,pairs]of [[4,1,4],[4,3,4],[3,2,4],[2,1,4]]){let wins=0,draws=0,losses=0;for(let i=0;i<pairs;i++)for(const swap of [false,true]){const g=new Othello(positions[i]);const aColor=swap?'b':'w';while(!g.isGameOver()){const level=g.turn()===aColor?a:b;const m=ochoose(g,level);g.move({to:m.to});}const r=g.result();if(r.winner==='draw')draws++;else if(r.winner===aColor)wins++;else losses++;}results[a+'vs'+b]={wins,draws,losses,score:(wins+draws*.5)/(wins+draws+losses)};console.log(JSON.stringify({pair:a+'vs'+b,...results[a+'vs'+b]}));}
console.log('RESULT',JSON.stringify(results));

for(const [pair,r] of Object.entries(results))if(r.score<=.5)throw Error('Difficulty ordering regression: '+pair);
