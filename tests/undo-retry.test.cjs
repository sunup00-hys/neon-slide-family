const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
for(const name of ['chess','othello'])test(name+': lost final undo response can be retried after reload at zero remaining',async()=>{
 const html=fs.readFileSync(name+'.html','utf8'),code=html.match(/<script id="board-undo-limits">([\s\S]*?)<\/script>/)[1],elements=new Map();let requests=0;
 class Game{constructor(){this.list=[];}history(){return this.list;}move(m){this.list.push(m);}}
 const game=new Game();game.list=[{from:'e2',to:'e4'}];
 const c=vm.createContext({config:{mode:'local'},net:{},$:id=>{if(!elements.has(id))elements.set(id,{value:'local',textContent:'',disabled:false});return elements.get(id);},game,run:{id:'saved',undoCount:3},active:true,thinking:false,practice:false,boardGameSettings:{chessUndoLimit:3,othelloUndoLimit:3},undoPending:{operationId:'saved-operation'},practiceUndoCount:0,profile:{id:'user'},Chess:Game,controls(){},netControls(){},netLobby(){},save(){},render(){},ai(){},window:{addEventListener(){}},setInterval(){},request:async body=>{requests++;assert.equal(body.operationId,'saved-operation');return{run:{id:'saved',undoCount:3},moves:[]};}});
 vm.runInContext(code,c);assert.equal(elements.get('undo').disabled,false);await vm.runInContext('limitedUndo()',c);assert.equal(requests,1);assert.equal(c.undoPending,null);assert.equal(c.game.history().length,0);
});
