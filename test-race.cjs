const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]
const app={},window={scrollTo(){}},nodes={},document={getElementById:id=>nodes[id]??={},querySelectorAll:()=>[{},{},{}]}
eval(src+`
function press(pattern){
 const handlers=[...app.innerHTML.matchAll(/onclick="([^"]+)"/g)].map(m=>m[1])
 const handler=handlers.find(h=>pattern.test(h))
 if(!handler)throw Error(stage+' '+pattern+' '+handlers)
 eval(handler)
}
assert(teams.every(t=>t.name)&&teams[0].name!==teams[1].name)
const originalQuery=document.querySelectorAll
assert(nicknames.length>=80)
assert.equal(new Set(nicknames).size,nicknames.length)
assert(nicknames.every(n=>n.length<=24&&!/^(?:(?:el|els|la|les|un|una|uns|unes) |l[’'])/i.test(n)))
const initialTeams=teams.slice()
while(teams.length<8)teams.push(newTeam(teams))
const rows=teams.map(t=>({children:[{},{value:t.name},{},{value:'Anna'}]}))
document.querySelectorAll=()=>rows
rosterRows()
assert(nodes.roster.innerHTML.includes('changeName(0,this)'))
assert(nodes.roster.innerHTML.includes('changeIcon(0,this)'))
for(let n=0;n<100;n++){
 const i=n%8,old=tokens[i],name=teams[i].name
 changeIcon(i,rows[i].children[0])
 changeName(i,{previousElementSibling:rows[i].children[1]})
 assert.notEqual(tokens[i],old)
 assert.notEqual(teams[i].name,name)
 assert.equal(teams[i].members,'Anna')
 assert.equal(new Set(tokens).size,tokenPool.length)
 assert.equal(new Set(teams.map(t=>t.name)).size,8)
}
teams=initialTeams
document.querySelectorAll=originalQuery
switchPlayers(1,-2)
assert.equal(teams.length,2)
for(let page=0;page<3;page++){
 miniMenu(page)
 for(const i of [0,2,8,10])assert(!app.innerHTML.includes('setup('+i+')'))
}
setup(12)
assert(!nodes.roster.innerHTML.includes('Integrants'))
assert(app.innerHTML.includes('resizeTeams'))
document.querySelectorAll=()=>teams.map(t=>({children:[{},{value:t.name}]}))
for(let i=0;i<8;i++)resizeTeams(1)
assert.equal(teams.length,8)
resizeTeams(-1)
assert.equal(teams.length,7)
document.querySelectorAll=originalQuery
assert.deepEqual(playableTopics(),[0,1,2,3,4,5,9])
switchPlayers(0,-2)
assert.equal(teams,initialTeams)
for(const mode of [12,13]){
 setup(mode)
 assert.equal(app.innerHTML.includes('👑 Premium'),mode===12)
 raceSetup()
 if(mode===12)assert(app.innerHTML.includes('name="edition" value="classic" checked'))
 else assert(!app.innerHTML.includes('name="edition"'))
 document.querySelector=s=>({value:s.includes('edition')?'classic':s.includes('difficulty')?1:10})
 press(/raceStart/)
 assert.equal(premium,false)
 assert.equal(app.innerHTML.split('cy="5" r="52"').length-1,finishLine+1)
 while(live){
 assert(!app.innerHTML.includes('finalReady()')&&!app.innerHTML.includes('Quilòmetres i comodins'))
 if(mode===13)press(/screenPlay/)
 else{press(/rollDice/);clearTimeout(partyTimer);landed();assert(!app.innerHTML.includes('newFace()'));press(/racePlay/)}
 if(stage==='ready'){press(/actStart/);press(/actHide/);press(/actChoose/)}
 if(stage==='preview')raceAsk()
 assert(!app.innerHTML.includes('useDouble()'))
 raceAnswer(challenge.options.indexOf(challenge.right))
 press(/raceAdvance/)
 assert(round<=11)
 }
 assert.deepEqual(scores,[10,10])
 assert.equal(app.innerHTML.includes('showAwards()'),mode===12)
 if(mode===12){
 assert(stats.every(s=>s.hits===10&&s.total===10&&s.best===10))
 press(/showAwards/);assert(app.innerHTML.includes('Pòdium i classificació'));press(/showAwards/);
 assert(app.innerHTML.includes('Més encerts')&&app.innerHTML.includes('Imparables'))
 }
}
let seen=new Set()
for(let n=2;n<=8;n++)for(let run=0;run<(n===2?60:30)+6;run++){
 kids=run>=(n===2?60:30)
 individual=kids?run%2===0:run>=30
 teams=Array.from({length:n},()=>({name:'',members:''}))
 setup(12);raceSetup()
 document.querySelector=s=>({value:s.includes('edition')?'premium':s.includes('difficulty')?run%3:s.includes('duration')?10:[10,21,42][run%3]})
 press(/raceStart/)
 assert.equal(app.innerHTML.split('cy="5" r="52"').length-1,finishLine+1)
 while(live){
 if(round>200)throw Error('stuck')
 if(scores[turnTeam]===finishLine-1)press(/finalReady/)
 else{
 press(/rollDice/);clearTimeout(partyTimer);landed()
 if(power[turnTeam].reroll&&round===1){const first=diceFace;press(/newFace/);clearTimeout(partyTimer);landed();assert.notEqual(first,diceFace)}
 if(individual)assert(offered.every(i=>![6,7,8].includes(i)))
 press(/racePlay/)
 if(kids)assert([0,1,4,5,15,16,17,18,19].includes(raceKind))
 if(individual)assert.notEqual(stage,"ready")
 if(stage==='ready'){press(/actStart/);press(/actHide/);press(/actChoose/)}
 if(stage==='preview')raceAsk()
 if(round===1){press(/useHalf/);press(/useDouble/)}
 }
 for(let step=0;step<10;step++){
 if(stage==='finalReady')press(/bonusQuestion/)
 if(stage==='answer'){
 const right=challenge.options.indexOf(challenge.right)
 raceAnswer(rand(5)?right:(right+1)%3)
 }
 if(stage==='result'&&app.innerHTML.includes('eventTile()')){
 seen.add(tiles[scores[turnTeam]]);press(/eventTile/)
 if(stage==='tile'&&app.innerHTML.includes('targetTeam('))press(/targetTeam/)
 if(stage==='tile'&&app.innerHTML.includes('bonusQuestion(')){press(/bonusQuestion/);continue}
 }
 if(stage==='result'&&app.innerHTML.includes('finalReady()')){press(/finalReady/);continue}
 press(/endTurn/);break
 }
 if(individual)assert.notEqual(stage,'groupReady')
 if(stage==='groupReady'){
 press(/groupStart/);press(/groupRecord/)
 const b={parentElement:{querySelectorAll:()=>[]}}
 teams.forEach((t,i)=>cast(i,rand(3),b))
 press(/groupReveal/);press(/groupEnd/)
 }
 assert(scores.every(x=>x>=0&&x<=finishLine))
 assert.equal(stage,'board')
 }
 press(/showAwards/);press(/showAwards/)
 assert(app.innerHTML.includes('Premis de la taula'))
}
kids=false;individual=false;assert.equal(seen.size,7)
for(const edition of [false,true])for(const k of [3,5,14]){
 premium=edition;raceKind=k;turnTeam=0;round=1;newSeason()
 scores=teams.map(()=>0);challenge=makeChallenge(k)
 nodes.raceClue={hidden:false}
 seconds=0;raceAsk()
 assert(extraTime)
 assert.equal(nodes.raceClue.hidden,true)
 assert(app.innerHTML.includes('id="raceClue"'))
 for(let i=0;i<3;i++)assert(app.innerHTML.includes('raceAnswer('+i+')'))
 raceAnswer(challenge.options.indexOf(challenge.right))
 assert.equal(scores[0],1)
}
assert.equal(new Set(slangCards.map(c=>c.prompt)).size,36)
for(const card of slangCards)assert.equal(new Set(card.answers).size,3)
for(const bank of banks){
 assert.equal(bank[14].length,24)
 assert.equal(bank[14].filter(c=>c.filled).length,12)
}
for(const c of gapCards){
 assert.equal(new Set(c.answers).size,3)
 assert(c.filled.includes('<mark>'+c.right+'</mark>'))
}
miniMenu();press(/^setup.14/)
slangSetup()
document.querySelector=()=>({value:15})
for(let replay=0;replay<2;replay++){
 press(/slangStart/)
 const phrases=new Set()
 while(live){
 seconds=0
 nodes.raceClue={hidden:false}
 press(/slangAsk/)
 assert(extraTime)
 assert(app.innerHTML.includes('id="raceClue"'))
 assert.equal(nodes.raceClue.hidden,true)
 for(let i=0;i<3;i++)assert(app.innerHTML.includes('raceAnswer('+i+')'))
 assert.equal(!!challenge.filled,round%2===0)
 assert(!phrases.has(challenge.prompt))
 phrases.add(challenge.prompt)
 raceAnswer(challenge.options.indexOf(challenge.right))
 if(challenge.filled)assert(app.innerHTML.includes(challenge.filled))
 press(/slangNext/)
 }
 assert.equal(phrases.size,32)
 assert(scores.every(v=>v===4))
}
toggleKids(-2)
assert.equal(new Set(trends.flat().map(c=>c.prompt)).size,96)
for(const pack of trends){
 assert.equal(pack.length,32)
 for(const card of pack)assert.equal(new Set(card.answers).size,3)
}
for(let band=0;band<=3;band++)for(let i=15;i<=19;i++){
 const asked=new Set()
 document.querySelector=s=>({value:s.includes('ages')?band:30})
 setup(i)
 document.querySelectorAll=()=>teams.map(t=>({children:[{},{value:t.name},{},{value:''}]}))
 saveTeams();press(/slangStart/)
 while(live){
 press(/slangAsk/)
 if(i===19){
 assert(!asked.has(challenge.prompt))
 asked.add(challenge.prompt)
 assert(trends[childLevel()].some(c=>c.prompt===challenge.prompt))
 }
 assert.equal(new Set(challenge.options).size,3)
 assert(challenge.options.includes(challenge.right))
 raceAnswer(challenge.options.indexOf(challenge.right))
 press(/slangNext/)
 }
 assert(scores.every(v=>v===4))
}
console.log('282 games passed',...seen)
`)
