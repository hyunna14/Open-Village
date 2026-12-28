const $=id=>document.getElementById(id),cv=$('game'),ink='#704832',cream='#fff6dc',red='#cc5845',leaf='#73975c',gold='#f5bb51',blue='#80b6bb',pink='#ef9990';
let g=cv.getContext('2d');g.scale(2,2);g.lineJoin=g.lineCap='round'
function paint(c,b=ink,w=1.35){if(c){g.fillStyle=c;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}}
function R(x,y,w,h,c,r=6,b=ink,l=1.35){g.beginPath();g.roundRect(x,y,w,h,r);paint(c,b,l)}
function E(x,y,w,h,c,b=ink,l=1.35){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(c,b,l)}
function P(d,c,b=ink,l=1.35){let p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(b){g.strokeStyle=b;g.lineWidth=l;g.stroke(p)}}
function T(t,x,y,z=18,c=ink){g.fillStyle=c;g.font='bold '+z+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function at(x,y,k,f){g.save();g.translate(x,y);g.scale(k,k);f();g.restore()}
const names=['옷가게','카페','문구점','꽃가게','향수가게'],items=[['니트','원피스','모자'],['라테','딸기 케이크','푸딩'],['일기장','색연필','편지지'],['튤립','해바라기','장미'],['장미','시트러스','숲']],colors=[pink,leaf,blue,red,'#be93bc']
function flower(x,y,k=1){at(x,y,k,()=>{for(let j=0;j<5;j++)E(7*Math.sin(j*1.257),7*Math.cos(j*1.257),5,5,cream,null);E(0,0,4,4,gold,null)})}
function asset(name){let a=new Image();a.src=name+'.webp';return a}
const room=asset('room7'),faces=asset('faces'),wares=asset('goods'),animals=asset('sprites7')
function sprite(img,cols,rows,i,x,y,w,h){
let sw=img.naturalWidth/cols,sh=img.naturalHeight/rows
g.drawImage(img,i%cols*sw,Math.floor(i/cols)*sh,sw,sh,x-w/2,y-h/2,w,h)
}
function art(n,x,y,k=1){
let index=[0,1,2,6,7,8,-1,-1,-1,3,4,5,9,10,11][n]
if(index>=0&&wares.naturalWidth)return sprite(wares,4,3,index,x,y,51*k,51*k)
at(x,y,k,()=>{
if(n<2){P('M-8 -14 Q-20 -16 -25 -2 L-16 4 -14 1 '+(n?' -22 13 Q0 19 22 13':'-15 12 15 12')+' 14 1 16 4 25 -2 Q20 -16 8 -14 Q0 -5 -8 -14Z',n?blue:pink);flower(0,0,.65)}
if(n==2){E(0,7,25,9,gold);P('M-16 5 Q-16 -25 0 -18 Q16 -20 16 5Z',gold);R(-16,-2,32,8,red)}
if(n===3){E(0,14,24,6,cream);E(16,-2,9,8,null,ink,4);P('M-18 -11 Q-18 18 0 15 Q18 16 18 -11Z',cream);E(0,-11,18,7,'#b96f40');P('M0 -7 Q-15 -16 0 -12 Q15 -16 0 -7',cream,null)}
if(n===4){R(-20,-8,40,26,'#ecae62',4);R(-20,2,40,8,cream,1);P('M-20 -10 L7 -19 20 -9 20 0 Q16 6 10 -1 Q4 -6 0 0 Q-7 6 -10 -1 L-20 0Z',cream);E(1,-15,8,8,red);E(0,-23,5,2,leaf)}
if(n===5){E(0,14,24,7,cream);P('M-19 11L-12 -12H12L19 11Q0 21 -19 11',gold);E(0,-12,13,5,'#b56034');E(0,-19,6,6,red)}
if(n===6){R(-17,-21,34,43,cream);R(-17,-22,34,39,blue);R(-10,-13,20,12,cream,2);P('M-12 -20V16',null)}
if(n===7)for(let j=-1;j<=1;j++)at(j*13,0,1,()=>{R(-5,-13,10,34,[red,gold,leaf][j+1],2);P('M-5 -13L0 -23 5 -13Z',cream)})
if(n===8){R(-23,-15,46,32,cream);P('M-22 -14L0 3 22 -14',null);E(0,3,6,6,red)}
if(n>=9&&n<12){
P('M0 22V-7 M0 16Q-14 16 -16 4Q-3 4 0 16 M0 20Q14 18 17 7Q3 6 0 20',leaf,ink,2)
if(n===9)P('M-15 -20 L-6 -14 0 -23 7 -14 15 -20 Q16 2 0 3 Q-16 3 -15 -20',pink)
else {for(let j=0;j<10;j++)E(12*Math.cos(j*.628),-9+11*Math.sin(j*.628),6,6,n===10?gold:red,ink,1);E(0,-9,10,10,n===10?'#935133':'#f57c73');if(n===11)P('M-6 -9Q0 -18 5 -10Q6 -4 -1 -6L-2 -10',null)}}
if(n>=12){R(-6,-17,12,10,gold);R(-10,-23,20,9,'#c28c50',2);R(-18,-10,36,31,[pink,gold,leaf][n-12],n==13?15:7);flower(0,5,.8);E(-12,-3,2,4,'white',null)}
})}
function btn(parent,label,fn,cls='',disabled=false){let b=document.createElement('button');b.textContent=label;b.onclick=fn;b.className=cls;b.disabled=disabled;parent.append(b);return b}
let data={stores:[],index:0,cash:150},type=1,s,mode='home',clock=0,me,staff,people,entrance,line,seats,remaining,arrival,orders,adCount,cool,msg='',ttl=0,stats,keys={},nextId=0
try{data=JSON.parse(localStorage.pogeun2)||data}catch{}
function save(){try{localStorage.pogeun2=JSON.stringify(data)}catch{}}
const petals=asset('blooms'),fixtures=asset('objects'),studio=asset('interior'),outside=asset('florist')
const flowers=['안개꽃','데이지','빨간 장미','분홍 튤립','해바라기','라벤더'],prices=[2,3,5,4,6,7]
const florist=()=>s?.type===3
function initShop(){
if(!florist())return
if(!s.stock&&data.cash===0)data.cash=150
s.stock??=Array(6).fill(0);s.kinds??=3;s.extra??=false;s.owned??={}
}
function flowerPic(i){return '<i class="bloom" style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%"></i>'}
function prepare(){
initShop()
mode='buy';$('front').hidden=true;if(studio.naturalWidth)g.drawImage(studio,0,0,1080,540)
if(data.cash<2&&!s.stock.some(Boolean)){s.stock[0]=1;save()}
let q=s.stock.map((v,i)=>i<s.kinds?Math.max(0,3-v):0)
let cost=()=>q.reduce((v,n,i)=>v+n*prices[i],0)
if(cost()>data.cash)q.fill(0)
let p=modal('<div class="row"><small>'+s.day+'일차 · 개점 준비</small><b>소지금 '+data.cash+' G</b></div><h1>오늘은 꽃을 얼마나 살까요?</h1><div id="cart"></div><div id="bill"></div><div class="flex" id="actions"></div>')
function refresh(){
let total=cost(),n=q.reduce((a,b)=>a+b),count=n+s.stock.reduce((a,b)=>a+b)
$('bill').innerHTML='<strong>총 매입액　'+total+' G</strong><span>'+(total>data.cash?'소지금이 부족해요':count?'구매 후 잔액　'+(data.cash-total)+' G':'꽃을 한 송이 이상 준비해 주세요')+'</span>'
ok.disabled=total>data.cash||!count
q.slice(0,s.kinds).forEach((v,i)=>{$('num'+i).textContent=v;$('minus'+i).disabled=!v;$('plus'+i).disabled=v+s.stock[i]>=99})
}
for(let i=0;i<s.kinds;i++){
let r=document.createElement('div')
r.innerHTML=flowerPic(i)+'<div>'+flowers[i]+'<small>'+prices[i]+' G / 송이 · 재고 '+s.stock[i]+'</small></div>'
let m=btn(r,'−',()=>{q[i]--;refresh()});m.id='minus'+i;m.setAttribute('aria-label',flowers[i]+' 줄이기')
let v=document.createElement('b');v.id='num'+i;r.append(v)
let plus=btn(r,'+',()=>{q[i]++;refresh()},'on');plus.id='plus'+i;plus.setAttribute('aria-label',flowers[i]+' 늘리기')
$('cart').append(r)
}
btn($('actions'),'돌아가기',()=>front(data.index))
let ok=btn($('actions'),'확인 · 영업 시작',()=>{
if(mode!=='buy'||cost()>data.cash)return
let before=JSON.stringify(data)
data.cash-=cost();q.forEach((v,i)=>s.stock[i]+=v)
begin();checkpoint=before
},'on')
refresh()
}
function market(tab=0){
initShop();mode='manage';$('front').hidden=true
if(studio.naturalWidth){g.drawImage(studio,0,0,1080,540);floorDecor()}
let p=modal('<div class="row"><h1>꽃집 상점</h1><b>소지금 '+data.cash+' G</b></div><div id="tabs" class="flex"></div><div id="shelf"></div><p id="tip">구매하면 바로 가게에 적용돼요.</p><div class="flex" id="actions"></div>')
;['가구','확장','꽃 종류','알바'].forEach((v,i)=>btn($('tabs'),v,()=>market(i),tab===i?'on':''))
function item(name,price,pic,got,buy,blocked=false){
let b=btn($('shelf'),'',()=>{if(got||blocked||price>data.cash)return;buy();data.cash-=price;save();market(tab);$('tip').textContent=name+' 구매 완료'},'',got||blocked||price>data.cash)
b.innerHTML=pic+'<b>'+name+'</b><small>'+(got?'구매 완료':blocked?flowers[s.kinds]+' 구매 후':price+' G')+'</small>'
}
if(!tab)['화분','복숭아 소파','원목 책장','꽃무늬 러그'].forEach((v,i)=>item(v,[35,85,65,45][i],i===3?'<i class="rug"></i>':'<i class="furn" style="background-position:'+50*i+'% 100%"></i>',s.owned[i],()=>s.owned[i]=true))
if(tab===1){
item('매장 확장 · 대기 +1',180,'<i class="space"></i>',s.extra,()=>s.extra=true)
$('tip').textContent='계산대 대기 공간을 넓혀 손님을 세 명까지 받아요.'
}
if(tab===2)for(let i=3;i<6;i++)item(flowers[i],[0,0,0,45,80,160][i],flowerPic(i),s.kinds>i,()=>s.kinds++,s.kinds<i)
if(tab===3)['재료 운반','계산','전단지'].forEach((v,i)=>item(v+' 알바',[160,180,110][i],'<i class="pet" style="background-position:'+(100*i/3)+'% 0%"></i>',s.workers[i],()=>s.workers[i]=true))
btn($('actions'),'홈으로',()=>front(data.index));btn($('actions'),s.day+'일차',prepare,'on')
}
function receipt(){
let p=modal('<div class="receipt"><small>OPEN VILLAGE　 /　 '+(s.day-1)+'일차</small><h1>영업 영수증</h1><div class="row">손님 수<b>'+stats.visits+'명</b></div><div class="row">결제 손님<b>'+stats.paid+'명</b></div><div class="row">판매 개수<b>'+stats.units+'송이</b></div><div class="sum">오늘의 총매출<strong>'+stats.earned+' G</strong></div><small>소지금 '+data.cash+' G　·　남은 꽃 '+s.stock.reduce((a,b)=>a+b)+'송이</small></div>')
btn(p,'확인',()=>market(),'wide')
}
const points=[[148,309],[286,281],[404,257],[148,206],[286,183],[404,162]]
function stand(i){return {kind:'stock',i,x:points[i][0]+44,y:452-points[i][0]*.24}}
const waste={x:98,y:440,kind:'bin'},promo={x:1005,y:389,kind:'ad'}
const shades=['#eb827f','#8bb299','#90b8e4'],hues=['분홍','초록','하늘'],styles=['둥근형','부채형']
const bench={x:480,y:410,kind:'bench'}
let tray=[],finished=false
function ribbon(i,x,y,k=1){
at(x,y,k,()=>{
let c=shades[i]
P('M0 -1L-15 17L-7 16L-4 21L1 3L8 21L11 15L18 16Z',c)
P('M0 -2Q-24 -24 -20 -2Q-22 13 0 3Q22 13 20 -2Q24 -24 0 -2Z',c)
E(0,0,5,5,c)
})
}
function material(i,x,y,w){
if(i<6)bloom(i,x,y,w)
else if(i<9)ribbon(i-6,x,y,w/50)
else at(x,y,w/50,()=>{P('M-19 -13L11 -22L21 13L-9 22Z',shades[i-9]);P('M-16 -9L8 -16M-13 -4L10 -11',null,cream,2)})
}
function bouquet(p,x,y,k){
if(!p)return
at(x,y,k,()=>{
let fan=p.shape,c=shades[p.paper]
P(fan?'M-51 -13L-25 -30L0 -22L26 -30L51 -13L8 33H-8Z':'M-38 -16Q0 -43 38 -16L9 34H-9Z',c)
P('M-8 30L-14 51H14L8 30Z',c)
for(let j of [-1,1])at(0,0,1,()=>{g.scale(j,1);P('M0 15Q-31 10 -32 -17Q-9 -12 0 15','#91ad6c',ink,1);P('M-4 11L-26 -10',null,'#56744a',1)})
p.want.forEach((v,i)=>{
let j=i-(p.count-1)/2
at(j*(fan?28:19),-16+(fan?5:12)*Math.abs(j),1,()=>{g.rotate(j*(fan?.62:.25));bloom(v,0,-7,53)})
})
P('M-35 0L10 31L-8 36Z',c);P('M34 0L-10 32L9 36Z',c);P('M-28 5L2 29M27 7L3 27',null,'#ffffff88',2)
ribbon(p.bow,0,32,.93)
})
}
function recipe(p){return [...p.want,6+p.bow,9+p.paper]}
function missing(p,includeHands=false){
let list=recipe(p)
for(let i of [...tray,...(includeHands?[...me.bag,...staff.bag]:[])]){
let j=list.indexOf(i);if(j>=0)list.splice(j,1)
}
return list
}
function materialStop(i){return {kind:'supply',i,x:612+(i%3)*110,y:327+(i%3)*27}}
function returnParts(){
for(let i of [...tray,...me.bag,...staff.bag])if(i<6)s.stock[i]++
tray=[];finished=false;me.bag=[];staff.bag=[];staff.tasks=[];me.tasks=[]
}
function floristAct(a,t){
let p=line[0],user=a===me
function hint(txt){if(user)say(txt,1.55)}
if(t.kind==='walk')return
if(t.kind==='ad'){if(cool<=0){orders++;cool=1.2;hint('전단지 배포 · 추가 방문 +1')}return}
if(t.kind==='bin'){
if(finished&&user){returnParts();hint('포장을 풀고 꽃을 제자리에 뒀어요');return}
for(let i of a.bag)if(i<6)s.stock[i]++
a.bag=[];hint('양손을 비웠어요');return
}
if(!p){hint('다음 손님을 기다려 주세요');return}
if(t.kind==='pay'){
if(!p.ready){hint('손님이 도착하면 다시 눌러 주세요');return}
if(p.given){me.tasks=[];pay();return}
if(!finished){hint('제작대에서 꽃다발을 완성해 주세요');return}
p.given=true;finished=false;tray=[];p.delay=0
say('꽃다발 전달 완료 · 계산대를 눌러 주세요');tone(730);return
}
if(p.given||finished){hint(p.given?'계산대를 눌러 주세요':'손님에게 꽃다발을 전해 주세요');return}
if(t.kind==='stock'||t.kind==='supply'){
if(a.bag.length>=2){hint('양손이 찼어요 · 제작대에 재료를 놓으세요');return}
if(!missing(p,true).includes(t.i)){hint('주문을 확인해 주세요 · 필요한 재료만 담을 수 있어요');return}
if(t.i<6){if(!s.stock[t.i])return;s.stock[t.i]--}
a.bag.push(t.i);tone(510);return
}
if(t.kind==='bench'){
tray.push(...a.bag);a.bag=[]
let left=missing(p).length
if(left){hint('재료를 더 가져오세요 · 남은 재료 '+left+'개');return}
if(t.shape===undefined){say('제작대에서 주문한 모양을 골라 주세요');return}
if(t.shape!==p.shape){hint('주문한 모양은 '+styles[p.shape]+'이에요');return}
if(!p.ready){hint('손님이 도착하면 다시 눌러 주세요');return}
p.given=true;tray=[];me.tasks=[];staff.tasks=[];finished=false;pay()
}
}
function floristTick(dt){
while(entrance.length&&line.length<(s.extra?3:2)){
let p=entrance.shift();line.push(p);p.state='queue';p.wait=p.max=45;p.ready=false
}
for(let p of [...people]){
if(p.state==='leave'){if(move(p,{x:1100,y:387},280,dt))people.splice(people.indexOf(p),1);continue}
if(p.state==='outside'){let i=entrance.indexOf(p);move(p,{x:1006+i%2*49,y:464+40*Math.floor(i/2)},170,dt);continue}
let j=line.indexOf(p)
p.ready=move(p,{x:718+j*105,y:481-j*37},230,dt)
if(j||!p.ready)continue
if(s.workers[1]&&!missing(p).length){p.auto=(p.auto||0)+dt;if(p.auto>.7){floristAct(me,{...bench,shape:p.shape});continue}}
if(p.given){p.delay+=dt;p.wait-=dt;if(s.workers[1]&&p.delay>.6)pay();else if(p.wait<=0){returnParts();leave(p,false)}}
else if((p.wait-=dt)<=0){returnParts();leave(p,false)}
}
let p=line[0]
if(s.workers[0]&&p&&!p.given&&!finished){
if(!staff.tasks.length){
let parts=missing(p,true).slice(0,2-staff.bag.length)
if(parts.length)staff.tasks.push(...parts.map(i=>i<6?stand(i):materialStop(i)))
if(parts.length||staff.bag.length)staff.tasks.push(bench)
}
work(staff,dt)
}
let dx=+!!keys.ArrowRight-+!!keys.ArrowLeft,dy=+!!keys.ArrowDown-+!!keys.ArrowUp
if(dx||dy){me.tasks=[];me.walk=true;me.x=Math.max(30,Math.min(1050,me.x+dx*370*dt));me.y=Math.max(190+Math.abs(me.x-540)*.45,Math.min(515,me.y+dy*370*dt))}
else work(me,dt)
}
function orderView(p){
if(!p)return
at(p.x-14,p.y-133,.75,()=>{
R(-65,-110,130,109,'#fff9ed',22,ink,2)
P('M-11 -3L0 8L11 -3','#fff9ed',ink,2)
bouquet(p,0,-66,.76)
T(styles[p.shape],0,-15,14)
})
let used=tray.slice()
let w=recipe(p).length*46+22
R(16,456,w,72,'#fff8e9fa',16)
T(hues[p.bow]+' 리본 · '+hues[p.paper]+' 포장지',16+w/2,513,14)
recipe(p).forEach((v,j)=>{
let x=49+j*46;material(v,x,480,40)
let i=used.indexOf(v)
if(i>=0||p.given){if(i>=0)used.splice(i,1);E(x+14,492,9,9,'#597c47',cream);at(x+14,492,1,()=>P('M-4 0L-1 3L5 -4',null,cream,2))}
})
}
function rails(){
for(let row=0;row<2;row++){
at(593,66+row*86,1,()=>{
g.transform(1,.166,0,1,0,0)
for(let x of [0,347]){E(x,1,9,10,'#9a633b');E(x,0,5,6,gold)}
R(0,-4,347,9,'#b07c47',4);R(2,-3,340,2,'#f6cf87',1,null)
for(let j=0;j<3;j++){
let x=62+111*j,c=shades[j],v=6+row*3+j
at(x,0,1,()=>{
for(let k of [-1,1])P('M'+(k*29)+' 2v19',null,ink,3)
if(!row){
P('M-24 22H23V69L11 60L1 68L-11 60L-24 69Z',c)
P('M-18 27V58M18 28V59',null,'#fff8d7',2)
R(-32,12,64,23,c,8);E(-29,23,6,12,c);E(-29,23,2,5,ink)
P('M-19 17H24',null,'#fff9ddaa',3);ribbon(j,1,42,1.12)
}else{
P('M-35 22H34V67H-35Z',c)
for(let n=-2;n<=2;n++)for(let l=0;l<2;l++)E(n*13,39+13*l,1.6,1.6,'#fff8de',null)
P('M16 67L34 49V67Z',cream)
R(-40,11,80,19,c,7);E(-37,20,5,10,cream);E(-37,20,2,5,ink)
P('M-30 16H31',null,'#fff9ddaa',3)
}
})
}
})
}
}
function counter(){
E(491,452,180,37,'#4d251936',null)
P('M329 392L439 441V517L329 463Z','#98603c')
P('M439 441L642 377V451L439 517Z','#b77345')
P('M339 409L428 450V500L339 457ZM451 451L628 395V443L451 499Z','#cd8a53')
P('M325 387L534 323L647 373V386L436 454L325 402Z','#8d5539')
P('M325 387L534 323L647 373L436 441Z','#e6ae72')
P('M336 387L532 328L635 373L436 435Z',null,'#ffe0a6',2)
P('M416 378L534 342L610 375L492 413Z','#91ae82')
P('M427 378L533 347L599 375L492 407Z',null,'#f0e5b7',1)
at(393,386,1,()=>{
P('M-33 -6L8 -18L36 -5V9L-5 21L-33 7Z','#935637')
P('M-33 -6L8 -18L36 -5L-5 7Z','#e3ac60')
P('M-24 -9L-20 -44L14 -53L30 -16V-6L-3 4Z','#b58242')
P('M-20 -44L14 -53L30 -16L-5 -7Z','#f2c875')
R(-19,-57,34,18,'#885528',5);R(-15,-54,26,12,'#f6daa1',2);T('G',-2,-48,11)
for(let i=0;i<3;i++)for(let j=0;j<4;j++)E(-11+j*7+i*4,-36+i*9-j*2,2.6,2,cream)
})
tray.forEach((v,i)=>material(v,462+i*25,381-i*4,39))
let p=line[0],ready=p&&!missing(p).length
if(ready)styles.forEach((v,i)=>label(v,467+i*103,464,98,'#53724e',cream))
else label(p?'제작 · 계산   '+tray.length+'/'+recipe(p).length:'제작 · 계산',515,462,147,'#74462e',cream)
}
function chooseOrder(){
let free=s.stock.slice()
for(let p of people)if(!p.given&&['queue','outside'].includes(p.state))for(let i of p.want)free[i]--
for(let i of [...tray,...me.bag,...staff.bag])if(i<6)free[i]++
let pool=[]
free.forEach((v,i)=>{for(let k=0;k<v;k++)pool.push(i)})
let list=[]
for(let k=1+Math.floor(Math.random()*3);k&&pool.length;k--)list.push(pool.splice(Math.floor(Math.random()*pool.length),1)[0])
return list
}
function fixSheet(img,cols,rows){
if(!img.naturalWidth)return
if(img.sheet)return img.sheet
let c=document.createElement('canvas');c.width=cols*220;c.height=rows*220
let ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height)
let pixels=ctx.getImageData(0,0,c.width,c.height),a=pixels.data
for(let i=0;i<a.length;i+=4)if(a[i+3]<195||Math.min(a[i],a[i+1],a[i+2])>233&&Math.abs(a[i]-a[i+2])<10)a[i+3]=0
ctx.putImageData(pixels,0,0);img.sheet=c;return c
}
function obj(i,x,y,w){
let c=fixSheet(fixtures,3,2);if(!c)return
g.drawImage(c,220*(i%3)+5,Math.floor(i/3)*220+5,210,210,x-w/2,y-w/2,w,w)
}
function bloom(i,x,y,w){
let c=fixSheet(petals,4,2);if(c)g.drawImage(c,220*(i%4)+2,Math.floor(i/4)*220+2,216,216,x-w/2,y-w/2,w,w)
}
function floorDecor(){
if(s.owned[3]){E(475,436,235,83,'#c48272',cream,5);E(475,436,217,74,null,cream);for(let i=-3;i<4;i++)flower(475+i*41,490-i*i*2,.6)}
if(s.owned[0])obj(3,110,403,99)
if(s.owned[1])obj(4,265,426,128)
if(s.owned[2])obj(5,544,272,94)
}
function label(t,x,y,w,c=cream,color=ink){R(x-w/2,y-13,w,26,c,12,ink,1.2);T(t,x,y,15,color)}
function renderFlorist(){
if(studio.naturalWidth)g.drawImage(studio,0,0,1080,540)
floorDecor();rails()
for(let i=0;i<s.kinds;i++){
let [x,y]=points[i]
at(x,y,1,()=>{
E(0,26,41,8,'#59382242',null)
P('M-25 -6H25L20 26Q0 34 -20 26Z','#9ab7a0')
E(0,-6,25,8,'#6b8b7d')
if(s.stock[i]){
bloom(i,-17,-22,49);bloom(i,17,-22,49);bloom(i,0,-32,61)
}
P('M-50 -21L-24 -55H-15L-42 -21Z','#fffff636',null)
label(flowers[i]+' '+s.stock[i],0,19,104,s.stock[i]?cream:'#ddd0be')
})
}
obj(2,50,411,80)
if(s.workers[0])person(staff,1.03,2)
if(s.workers[1])person({x:355,y:394,bag:[]},1,2)
if(s.workers[2])person({x:992,y:391,bag:[]},.92,2)
person(me,1.38,1)
counter()
if(s.extra)E(821,466,160,43,'#93ae7966',null)
for(let p of [...people].sort((a,b)=>a.y-b.y)){
person(p,1.15)
if(p.given)bouquet(p,p.x-27,p.y-51,.55)
}
let first=line[0]
if(first?.ready){meter(first.x,first.y+5,80,first.wait/first.max);orderView(first)}
R(946,254,125,84,'#709664eb',13,ink)
g.setLineDash([5,4]);R(951,259,115,74,null,10,cream);g.setLineDash([])
for(let j=3;j>=0;j--)R(990+j,270+j*3,34,20,cream,2)
R(997,274,22,5,red,1,null);T('전단지 나눠주기',1008,316,14,cream)
if(entrance.length)label('대기 '+entrance.length+'명',1015,367,101)
if(remaining<15)R(0,0,1080,540,'rgba(113,54,82,'+(.26*(1-remaining/15))+')',0,null)
daybar()
R(917,9,66,42,cream,16);T('Ⅱ',950,29,23);R(992,9,76,42,cream,16);P('M1012 27L1030 12 1048 27H1043V43H1034V32H1026V43H1017V27Z',red)
if(ttl>0){let w=msg.length*16+28;R(526-w/2,498,w,33,'#513627ee',15,null);T(msg,526,515,15,cream)}
}
function floristTap(x,y){
let t
if(x>938&&y<350)t=promo
else if(x<95&&y>374)t=waste
else if(x>=320&&x<665&&y>=332&&y<=527){
t={...bench}
if(y>=432&&line[0]&&!missing(line[0]).length)t.shape=x>517?1:0
}else if(x>=582&&x<948&&y<325){
let j=Math.max(0,Math.min(2,Math.round((x-655)/111)))
let yy=y-66-(x-593)*.166
if(yy>-12&&yy<166)t=materialStop(6+(yy>=80?3:0)+j)
}else{
let i=points.findIndex(([a,b],j)=>j<s.kinds&&Math.abs(x-a)<64&&y>=b-64&&y<=b+38)
if(i>=0)t=stand(i)
}
if(!t){me.tasks=[];t={x:Math.min(930,x),y:Math.max(317+Math.abs(x-540)*.23,Math.min(y,401)),kind:'walk'}}
if(me.tasks.length<10)me.tasks.push(t)
}
function naming(){
$('home').classList.add('naming');$('home').querySelector('h1').textContent='가게 이름을 지어 주세요'
$('home').querySelector('small').textContent='OPEN VILLAGE　 /　 02'
}
function categories(){
$('home').classList.remove('naming');$('home').querySelector('h1').textContent='어떤 가게를 열까요?'
$('home').querySelector('small').textContent='OPEN VILLAGE　 /　 01'
let locked=!data.stores.length||restarting
Array.from($('choices').children).forEach((b,i)=>{b.disabled=locked&&i!==0;b.classList.toggle('unavailable',b.disabled)})
}
function select(n){type=n;[...$('choices').children].forEach((b,i)=>b.className=[3,0,4,1][i]===n?'on':'');$('preview').textContent=(n===3?flowers.slice(0,3):items[n]).join('  ·  ')}
function choices(){
$('choices').replaceChildren()
;[3,0,4,1].forEach(n=>{let b=btn($('choices'),names[n],()=>{select(n);naming()}),el=document.createElement('canvas');el.width=el.height=160;b.prepend(el);let old=g;g=el.getContext('2d');art(n*3+(n===0?1:0),80,80,2.65);g=old})
select(3);categories()
}
choices()
$('changeType').onclick=categories;let pending=null
function setup(){$('title').hidden=true;$('start').textContent='캐릭터 꾸미기';cv.className='';$('front').hidden=true;mode='home';g.clearRect(0,0,1080,540);$('popup').hidden=true;$('home').hidden=false;$('shop').value='';$('back').replaceChildren();categories();if(data.stores.length)btn($('back'),'돌아가기',()=>front(data.index),'wide green')}
$('start').onclick=()=>{let name=$('shop').value.trim();if(!name){$('shop').focus();$('shop').placeholder='먼저 이름을 지어 주세요';return}
pending={name,type};makeAvatar()}
function commitShop(){
let {name,type}=pending;pending=null
if(restarting){data={avatar:data.avatar,cash:150,index:0,stores:[]};restarting=false}else if(data.stores.length){if(s.rep<100||data.cash<500||s.built)return;s.built=true;data.cash-=500}
s={name,type,day:1,rep:0,workers:[false,false,false],decor:0};data.index=data.stores.push(s)-1;save();front(data.index)}
function modal(html){$('home').hidden=true;$('popup').hidden=false;$('panel').innerHTML=html;return $('panel')}
function manage(){if(florist())return market();$('front').hidden=true;mode='manage';save();let panel=modal('<small id="label"></small><h1>가게 관리　'+data.cash+' G</h1><div id="jobs" class="flex"></div><div id="style" class="flex"></div><div id="branches" class="flex"></div>');$('label').textContent=s.name+'　평판 '+s.rep+'/100　'+(s.result||'첫 영업 준비')
;['서빙','계산',ad()].forEach((j,i)=>{let cost=[160,180,110][i];btn($('jobs'),j+' 알바 · '+(s.workers[i]?'고용됨':cost+' G'),()=>{data.cash-=cost;s.workers[i]=true;manage()},'',s.workers[i]||data.cash<cost)})
;['우드','정원','로즈'].forEach((a,i)=>{let cost=s['has'+i]?0:i*130;btn($('style'),a+' 인테리어'+(cost?' '+cost+' G':''),()=>{data.cash-=cost;s.decor=i;s['has'+i]=true;manage()},i===s.decor?'on':'',data.cash<cost)})
furnish();data.stores.forEach((v,i)=>btn($('branches'),v.name,()=>{data.index=i;s=v;manage()},v===s?'on':''));if(!s.built&&data.stores.length<4)btn(panel,'새 건물 구매 · 평판 100 / 500 G',setup,'',s.rep<100||data.cash<500);btn(panel,'홈으로',()=>front(data.index),'wide')}
const trash={x:81,y:327,kind:'bin'},ad=()=>s.type===4?'시향지':'전단지',consult=()=>[2,4].includes(s.type),X=i=>175+235*i,Y=360,stock=i=>({x:X(i),y:200,kind:'stock',i}),cashier={x:806,y:208,kind:'pay'},street={x:825,y:507,kind:'ad'}
function say(t,d=2){msg=t;ttl=d}
function actor(x,y){return {x,y,bag:[],tasks:[],id:++nextId}}
function begin(){tray=[];finished=false;cv.className='';checkpoint=JSON.stringify(data);$('front').hidden=true;mode='play';$('popup').hidden=$('home').hidden=true;me=florist()?actor(491,412):actor(292,291);staff=florist()?actor(250,414):actor(88,211);people=[];seats=Array(florist()&&!s.extra?2:3).fill(null);entrance=[];line=[];remaining=60;arrival=6;orders=adCount=cool=0;stats={earned:0,lost:0,paid:0,visits:0,units:0};keys={};spawn();if(florist()){say('재료를 두 개씩 담아 가운데 매대에 놓으세요',3);return}say(consult()?'설명 말풍선을 눌러 상품을 소개하세요':'주문 그림과 같은 상품을 차례로 눌러 담으세요',4)}
function spawn(){let p=florist()?actor(1090,386):actor(-40,494);p.want=florist()?chooseOrder():[0,1,2].sort(()=>Math.random()-.5).slice(0,1+Math.floor(Math.random()*3));if(!p.want.length)return;if(florist()){p.bow=Math.floor(Math.random()*3);p.paper=Math.floor(Math.random()*3);p.shape=Math.floor(Math.random()*2)}if(florist())p.price=p.want.reduce((v,i)=>v+prices[i]*3+4,0);p.look=guestLook();stats.visits++;p.count=p.want.length;p.state='outside';people.push(p);entrance.push(p)}
function assign(){while(entrance.length&&seats.includes(null)&&people.filter(q=>!['outside','leave'].includes(q.state)).length<12){let p=entrance.shift(),i=seats.indexOf(null);seats[i]=p;p.slot=i;p.state='enter';p.route=florist()?[{x:943,y:390},{x:718,y:481}]:[{x:300,y:490},{x:300,y:405},{x:X(i),y:Y}]}}
function move(a,t,v,dt){let x=t.x-a.x,y=t.y-a.y,d=Math.hypot(x,y);a.walk=d>2;if(d<=v*dt){a.x=t.x;a.y=t.y;return true}a.x+=x*v*dt/d;a.y+=y*v*dt/d}
function leave(p,paid){if(seats[p.slot]===p)seats[p.slot]=null;if(line.includes(p))line.splice(line.indexOf(p),1);p.state='leave';p.route=florist()?[{x:955,y:390},{x:1100,y:375}]:[{x:300,y:418},{x:300,y:496},{x:1120,y:501}];s.rep=Math.min(100,s.rep+(paid?4:8));if(!paid){stats.lost++;say('손님이 기다리다 떠났어요 · 평판 +8')}}
function pay(){let p=line[0];if(!p||!p.ready)return false;stats.paid++;stats.units+=p.count;let amount=florist()?p.price:25+15*p.count+s.decor*5;data.cash+=amount;stats.earned+=amount;leave(p,true);tone(940);say('결제 완료  +'+amount+' G');return true}
function visit(p){if(florist()){return bench}return {kind:'visit',p,x:X(p.slot)+69,y:365}}
function act(a,t){if(florist())return floristAct(a,t);let user=a===me,p=t.p
if(t.kind==='bin'){a.bag=[];say('양손을 비웠어요')}
if(t.kind==='stock'){if(a.bag.length<2){if(florist()){if(!s.stock[t.i]){if(user)say('재고가 없어요');return}s.stock[t.i]--}a.bag.push(t.i);if(user)tone(500+t.i*80)}else if(user)say('양손이 찼어요 · 잘못 든 상품은 왼쪽 휴지통으로')}
if(t.kind==='visit'){
if(p.state==='explain'){p.state='talk';p.talk=1.4;say(['','','종이의 두께와 필기감을 안내하고 있어요','','향과 잔향을 설명하고 있어요'][s.type],1.4)}
else if(p.state==='order'){let n=p.want.length;p.want=p.want.filter(i=>{let j=a.bag.indexOf(i);if(j<0)return true;a.bag.splice(j,1);return false});if(!p.want.length){p.state='toPay';seats[p.slot]=null;p.wait=p.max=16;p.ready=false}
else if(user)say(n===p.want.length?'주문 그림에 맞는 상품을 담아 주세요':'남은 상품 '+p.want.length+'개')}
}
if(t.kind==='pay'&&!pay()&&user)say('손님이 계산대에 도착하면 눌러 주세요')
if(t.kind==='ad'&&cool<=0){orders++;cool=1.2;say(ad()+' 배포 · 추가 방문 +1')}}
function work(a,dt){a.walk=false;let t=a.tasks[0];if(!t)return;if(t.p&&!['explain','order'].includes(t.p.state)){a.tasks.shift();return}
let crossing=(a.y>442)!==(t.y>442)
if(!florist()&&crossing&&(Math.abs(a.x-300)>52)){move(a,{x:300,y:a.y>442?490:401},390,dt);return}
if(!florist()&&crossing){move(a,{x:300,y:a.y>442?403:487},390,dt);return}
if(move(a,t,a===me?430:225,dt)){a.tasks.shift();act(a,t)}}
function tick(dt){remaining-=dt;ttl-=dt;cool-=dt;arrival-=dt;adCount+=dt
if(remaining<=0){s.result='매출 '+stats.earned+' G · 이탈 '+stats.lost+'명';s.day++;closing();return}
if(arrival<=0){spawn();arrival=Math.max(3,7-s.rep*.03-s.day*.15)}
if(s.workers[2]&&adCount>=8){orders++;adCount=0}
if(orders){let n=people.length;spawn();if(!florist()||people.length>n)orders--}
if(florist()){if(!line.length&&!entrance.length&&!s.stock.some(Boolean)&&!stats.soldOut){stats.soldOut=true;say('오늘 준비한 꽃을 모두 판매했어요',4)}return floristTick(dt)}

assign()
for(let p of [...people]){p.walk=false;
if(p.state==='outside'){move(p,florist()?{x:992+38*(entrance.indexOf(p)%2),y:464+48*Math.floor(entrance.indexOf(p)/2)}:{x:228-58*entrance.indexOf(p),y:504},165,dt)}
else if(p.state==='enter'||p.state==='leave'){if(move(p,p.route[0],260,dt))p.route.shift();if(!p.route.length){if(p.state==='leave')people.splice(people.indexOf(p),1);else{p.state=consult()?'explain':'order';p.max=p.wait=35+4*p.count}}}
else if(p.state==='toPay'){if(move(p,florist()?{x:865,y:410}:{x:958,y:247},238,dt)){line.push(p);p.state='queue';p.ready=false}}
else if(p.state==='queue'){let i=line.indexOf(p);p.ready=move(p,florist()?{x:866+Math.floor(i/3)*42,y:417+45*(i%3)}:{x:958-(Math.floor(i/4)%2?3-i%4:i%4)*54,y:247+Math.floor(i/4)*70},240,dt);if(!i&&p.ready){p.wait-=dt;if(p.wait<=0)leave(p,false);else if(s.workers[1]&&p.wait<14.5)pay()}}
else if(p.state==='talk'){p.talk-=dt;if(p.talk<0)p.state='order'}
else if((p.wait-=dt)<=0)leave(p,false)}
if(s.workers[0]){if(!staff.tasks.length){if(florist())staff.bag.forEach(i=>s.stock[i]++);staff.bag=[];let p=seats.find(p=>p&&['order','explain'].includes(p.state));if(p)staff.tasks=[...(p.state==='order'?p.want.slice(0,2).map(florist()?stand:stock):[]),visit(p)]}work(staff,dt)}
let dx=+!!keys.ArrowRight-+!!keys.ArrowLeft,dy=+!!keys.ArrowDown-+!!keys.ArrowUp
if(dx||dy){me.tasks=[];me.walk=true;let x=Math.max(30,Math.min(1050,me.x+dx*370*dt)),y=Math.max(196,Math.min(515,me.y+dy*370*dt));if(florist()){me.x=x;me.y=Math.max(y,190+Math.abs(x-540)*.45)}else if(y<416||y>462||Math.abs(x-300)<59){me.x=x;me.y=y}else if(me.y<416||me.y>462)me.x=x}
else work(me,dt)}
const sets=[[2,1],[2,0],[0,0],[1,0],[3,2],[4,3],[5,4],[6,5]]
const fabrics=new Map()
function wash(color){
if(fabrics.has(color))return fabrics.get(color)
let tile=document.createElement('canvas');tile.width=tile.height=256
let c=tile.getContext('2d')
c.fillStyle=color;c.fillRect(0,0,256,256)
let shade=c.createLinearGradient(0,0,256,0)
;['#74452c41','#fff7dd24','#fff5d546','#a56d5230','#fff9da18','#70452444'].forEach((v,i)=>shade.addColorStop(i/5,v))
c.fillStyle=shade;c.fillRect(0,0,256,256)
let a=c.getImageData(0,0,256,256)
for(let i=0;i<a.data.length;i+=4){let n=Math.random()*28-14;for(let j=0;j<3;j++)a.data[i+j]+=n}
c.putImageData(a,0,0)
let pat=g.createPattern(tile,'repeat');pat.setTransform(new DOMMatrix().translate(-24,-96).scale(.2))
fabrics.set(color,pat);return pat
}
function hairBack(h,c){
if(h===0||h===4){
P(h===0?'M-30 -123Q-32 -96 -24 -96Q-10 -92 0 -97Q20 -91 29 -99Q34 -106 30 -130Z':'M-30 -130Q-31 -97 -35 -79Q-25 -72 0 -77Q20 -71 35 -79Q30 -111 30 -130Z',c)
for(let j of [-1,1])at(0,0,1,()=>{g.scale(j,1);P(h===0?'M28 -116Q29 -104 24 -101':'M27 -116Q26 -96 30 -82',null,'#edbd9066',1.5)})
}
if(h===2)E(2,-153,16,13,c)
if(h===6)for(let j of [-1,1])E(j*23,-146,13,13,c)
if(h===3)for(let j of [-1,1]){
for(let n=0;n<4;n++)E(j*(22+n),-109+n*6,7-n*.7,6,c)
E(25*j,-87,4,3,pink)
}
if(h===5)P('M18 -141C47 -152 39 -119 45 -111Q30 -95 22 -116Z',c)
if(h===7)for(let j=-4;j<=4;j++)E(Math.sin(j*.47)*24,-125-Math.cos(j*.47)*22,10,10,c)
}
function portrait(h,c,skin){
E(-25,-113,5,6,skin);E(25,-113,5,6,skin)
P('M-26 -121C-26 -156 26 -156 26 -121L25 -112C22 -90 -22 -90 -25 -112Z',skin)
let fringe=[
'M-27 -114C-42 -160 31 -171 30 -124L27 -113Q15 -119 9 -139Q2 -119 -27 -114Z',
'M-26 -116L-32 -132L-27 -131Q-28 -150 -6 -151L-11 -156Q32 -156 27 -116Q21 -120 15 -135L5 -124L6 -131Q-4 -120 -16 -121L-11 -127Z',
'M-26 -114C-39 -163 38 -163 26 -114Q5 -121 0 -144Q-5 -123 -26 -114Z',
'M-26 -116C-36 -162 35 -163 26 -116Q14 -120 10 -133L9 -123Q-1 -124 -5 -133L-4 -123Q-17 -122 -26 -116Z',
'M-26 -113C-38 -164 37 -163 26 -113Q13 -118 2 -140Q-5 -122 -26 -113Z',
'M-27 -115C-37 -161 38 -166 26 -115L12 -136Q4 -118 -19 -120L-13 -125Z',
'M-26 -116C-37 -162 38 -162 26 -116L14 -128Q9 -123 5 -131Q0 -122 -10 -125L-10 -131Z',
'M-26 -116Q-35 -133 -25 -142Q-8 -155 19 -146Q32 -140 26 -116Q16 -116 15 -126Q4 -119 0 -128Q-11 -119 -15 -125Z']
P(fringe[h],c)
P('M-21 -136Q-16 -144 -7 -145M-20 -131L-16 -136M13 -144L18 -140',null,'#ffdfaf66',2.3)
for(let j of [-1,1]){
E(j*11,-114,2.1,3.1,'#4b3027',null);E(j*11-.5,-115,.7,.8,cream,null)
E(j*17,-108,5,3,'#f49676a1',null)
}
P('M-3 -109Q0 -105 3 -109',null,ink,1.2)
}

function hero(p,k,role){
let [acc,h,d,top=0,bt=0]=p.look|| (role===1?(draft||data.avatar||[0,0,0]):[3,1,1]),skin='#ffdfc4',hair=['#ae6941','#5b3b30','#995632','#734530','#563b39','#d58a56','#855349','#413537'][h],cloth=['#b8bc83','#7896aa','#e68568','#e9b354'][d],step=p.walk?Math.sin(clock*14):0
if(d>=0)[top,bt]=sets[d]
let separates=d!==0&&d!==1
if(separates)cloth=['#e68568','#efbe5d','#fff8df','#b5a3d2','#94c9ba','#e8959e','#6e96b7','#bada88'][top]
if(k>1){cloth=wash(cloth);skin=wash(skin);hair=wash(hair)}
at(p.x,p.y,k*.68,()=>{
g.lineCap=g.lineJoin='round'

if(!p.tile){E(0,0,34,6,'#5d392331',null)
for(let j of [-1,1])at(j*11,step*j*5,1,()=>{
R(-6,-43,12,36,skin,6);R(-6,-26,12,20,'#fffbeb',3);R(-8,-17,16,16,'#9f603d',5);E(0,-5,9,5,'#b87c51');P('M-4 -13L4 -10M4 -13L-4 -10',null,ink,1.2)})
g.translate(0,-Math.abs(step)*2);hairBack(h,hair)
}
if(p.tile!==4){
for(let j of [-1,1]){g.save();g.scale(j,1)
if(!p.tile)P('M14 -80Q23 -78 24 -65L29 -51Q34 -43 28 -42Q23 -40 21 -48L14 -63Z',skin)
P('M8 -94Q21 -96 24 -84Q29 -77 25 -71L15 -68L8 -77Z',separates?cloth:wash('#fff8df'))
P('M15 -73L26 -77L27 -72L16 -68Z',separates?cloth:cream,ink,.9)
g.restore()}
P('M-12 -94Q0 -99 12 -94L17 -62H-17Z','#fff8e6')
if(!p.tile)R(-5,-104,10,14,skin,3)
P('M0 -90Q-13 -102 -11 -89Q-6 -83 0 -90Q11 -81 11 -92Q10 -98 0 -90','#fff9e9')
}
if(!separates){
P('M-13 -91V-66M13 -91V-66',null,ink,5)
P('M-13 -91V-66M13 -91V-66',null,cloth,2)
P(d?'M-15 -78H15L20 -35H2L0 -49L-2 -35H-20Z':'M-14 -78H14L23 -36Q0 -31 -23 -36Z',cloth)
if(!d){
P('M-20 -36L-21 -31Q0 -26 21 -31L20 -36Q0 -31 -20 -36Z',cream,ink,.9)
P('M-15 -68H15M-15 -66H15',null,ink,.8)
P('M0 -67Q-11 -73 -8 -65Q-5 -62 0 -67Q10 -61 8 -68Q6 -71 0 -67M0 -67L-3 -61M0 -67L3 -61',cloth,ink,.9)
}
P('M-10 -58H10V-49Q0 -45 -10 -49Z',cloth,ink,1)
P('M-9 -56H9',null,'#fff6d9',.65)
}else{
if(p.tile!==3){
let lower=['#7596b2','#b69172','#806b9f','#f7e7c9','#b55952','#576583','#91af85','#d6a262'][bt]
if(k>1)lower=wash(lower)
if([1,2,4,6].includes(bt))P(bt===6?'M-15 -60H15L24 -23Q0 -18 -24 -23Z':'M-15 -60H15L24 -36Q0 -30 -24 -36Z',lower)
else if(bt===3||bt===5)P('M-16 -60H16L19 -20H3L0 -44L-3 -20H-19Z',lower)
else P('M-17 -61H17L20 -36H2L0 -48L-2 -36H-20Z',lower)
if(bt===2||bt===5)P(bt===2?'M-9 -53L-13 -35M9 -53L13 -35':'M-12 -52L-13 -23M12 -52L13 -23',null,cream,1.6)
}
if(p.tile===4)return
P('M-13 -92Q0 -81 13 -92L19 -56H-19Z',cloth)
if(top===0){for(let y of [-79,-70,-61])R(-14,y,28,4,'#fff6de',1,null)}
if([1,2,6].includes(top)){P('M-11 -93L-8 -82L0 -88L8 -82L11 -93','#fff4d7');for(let y of [-79,-71,-63])E(0,y,1,1,ink,null)}
if(top===3||top===7)flower(0,-72,.7)
if(top===4){P('M-13 -91Q0 -71 13 -91L9 -80Q0 -74 -9 -80Z',cream);R(-9,-68,18,8,cloth,3)}
if(top===5)P('M0 -66C-23 -82 -4 -85 0 -78C5 -86 21 -81 0 -66',cream,null)
}
if(p.tile)return
portrait(h,hair,skin)
if(acc===0)flower(20,-133,.57)
if(acc===2){E(-11,-115,9,8,null);E(11,-115,9,8,null);P('M-2 -115H2',null)}
if(acc===3){E(-4,-148,28,11,role===2?leaf:red);E(-3,-160,4,3,red)}
if(acc===4){P('M10 -145L31 -133V-145L10 -133Z',pink);E(20,-139,3,3,red)}
if(acc===5){P('M-25 -132Q0 -169 25 -132',null,'#ffe3a2',5);flower(-21,-140,.55)}
if(acc===6){E(0,-147,26,14,blue);R(-28,-144,56,9,'#b7dfd7',4);E(0,-163,6,6,cream)}
if(acc===7)P('M0 -152Q-15 -151 -15 -162Q-2 -163 0 -152Q2 -168 16 -165Q17 -153 0 -152',leaf)
p.bag.forEach((i,j)=>{let x=j?32:-32;if(florist())material(i,x,-60,41);else art(s.type*3+i,x,-71,.93)})
})}
function guestLook(){
let [,hair,d,top,bottom]=data.avatar||[0,0,0]
if(d>=0)[top,bottom]=sets[d]
let used=people.filter(p=>p.look&&p.state!=='leave').map(p=>p.look)
function pick(block,idx){
let options=Array.from({length:8},(_,i)=>i).filter(i=>!block.includes(i))
let fresh=options.filter(i=>!used.some(a=>a[idx]===i))
let pool=fresh.length?fresh:options.filter(i=>!used.slice(-3).some(a=>a[idx]===i))
return pool[Math.floor(Math.random()*pool.length)]
}
return [pick([data.avatar?.[0],3],0),pick([hair],1),-1,pick([top],3),pick([bottom],4)]
}
function person(p,k=1,role=0){
if(!role&&!p.look)p.look=guestLook()
hero(p,k,role)
}
function pot(x,y,k=1){at(x,y,k,()=>{E(0,0,26,6,'#68452b33',null);P('M-21 -32L-16 -4Q0 4 16 -4L21 -32Z','#d8835f');R(-25,-35,50,10,'#f1aa74');for(let j=-2;j<=2;j++){g.save();g.translate(j*7,-34);g.rotate(j*.55);E(0,-14,9,22,j%2?leaf:'#99b459');g.restore()}flower(-12,-47,.8);flower(10,-53)})}
function meter(x,y,w,n){R(x-w/2,y,w,9,'#815546',5);R(x-w/2+1,y+1,(w-2)*Math.max(.01,n),7,n<.3?red:'#9fc962',5,null)}
function table(i,p){let x=X(i),y=Y,accent=['#efbd78','#b7cf91','#e99a98'][s.decor]
E(x,y+21,79,20,'#995b3521',null)
if(!consult()){
R(x-28,y-57,56,59,'#c28e61',18)
R(x-23,y-52,46,49,'#fff1d3',14)
for(let i=-1;i<2;i++)R(x+i*11-2,y-51,5,43,'#cc996e',3,ink,.9)
}
if(p){person(p,.88);if(p.state==='order'||p.state==='explain'||p.state==='talk'){
let w=p.state==='order'?Math.max(66,p.want.length*47+12):114
R(x-w/2,220,w,52,'#fffdf2',17,ink,3);P('M-7 0',null);g.save();g.translate(x,271);P('M-8 -1L0 8 8 -1','#fffdf2');g.restore()
if(p.state==='order')p.want.forEach((a,j)=>art(s.type*3+a,x+(j-(p.want.length-1)/2)*46,245,.83))
else T(p.state==='talk'?'설명 중…':'?  설명',x,246,22,red)
meter(x,279,78,p.wait/p.max)}}
if(!consult()){
g.save()
if(s.furniture)g.filter=s.furniture===1?'hue-rotate(120deg)':'hue-rotate(-30deg) saturate(1.5)'
if(animals.naturalWidth)sprite(animals,3,2,5,x,y+4,148,98)
else E(x,y,60,23,cream)
g.restore()
if(!p)flower(x,y-10,.8)
else if(p.want.length<p.count){R(x-35,y-22,70,24,cream,9);T('전달 '+(p.count-p.want.length)+' / '+p.count,x,y-10,13)}
}
else if(!p){E(x,y,56,14,'#edc581',ink,1);T('상담 '+(i+1),x,y,16)}}
function draw(){if(florist())return renderFlorist();let a=['#d48a57','#77985f','#d07976'][s.decor],f=['#f5dfb9','#eee7c6','#f8ddc9'][s.decor]
if(room.naturalWidth){
if(!room.layer){let layer=document.createElement('canvas');layer.width=2160;layer.height=1080;layer.getContext('2d').drawImage(room,0,0,2160,1080);room.layer=layer}
g.drawImage(room.layer,0,0,1080,540)
}
else R(0,0,1080,540,f,0,null)
if(s.decor){R(96,262,635,138,s.decor===1?'#aabb85bb':'#e4a499bb',45,cream);R(104,270,619,122,null,41,cream)}
for(let i=0;i<3;i++){
let x=X(i)
E(x,181,82,14,'#78462855',null)
E(x,177,82,13,['#c38a55','#8ab7a1','#c17e77'][s.furniture||0])
E(x,173,80,12,'#fff0cc')
for(let j of [-1,1,0])art(s.type*3+i,x+j*46,j?155:146,j?.94:1.35)
R(x-58,192,116,27,'#ffefd5',8);T(items[s.type][i],x,206,16)
}
R(847,198,124,28,'#66754f',9);T('계산  '+line.length+'명',909,212,17,cream)
g.setLineDash([6,6]);R(783,246,220,149,'#fffbef33',24,'#a4734c',1.3);g.setLineDash([])
T('계산 대기',896,380,16,'#845236')
R(219,421,162,33,'#8c5e40',10);T('입구  '+entrance.length+'명',300,438,17,cream)
R(777,466,278,64,cool>0?'#d2ba96':'#92ad88',9,'#526c49',1.5)
g.setLineDash([7,5]);R(783,472,266,52,null,6,cream);g.setLineDash([])
for(let j=4;j>=0;j--){R(823+j,478+j*3,43,31,cream,2,ink,1.5)}
if(s.type===4){for(let j=-1;j<=1;j++)at(845,504,1,()=>{g.rotate(j*.45);R(-3,-29,6,29,'#fffdfa',1,ink,1)})}else{R(829,483,30,6,red,1,null);R(829,494,23,3,leaf,1,null)}
T(ad()+' 나눠주기',954,499,16)
bin();for(let i=0;i<3;i++)table(i,seats[i]?.state==='enter'?null:seats[i])
for(let p of people)if(['enter','outside','leave','toPay','queue'].includes(p.state)){person(p,.69);if(p.state==='queue'&&line.indexOf(p)<12)meter(p.x,p.y+3,57,p.wait/p.max)}
if(s.workers[0])person(staff,.77,2)
if(s.workers[1])person({x:1010,y:213,id:4,bag:[]},.7,2)
if(s.workers[2])person({x:744,y:525,id:2,bag:[],walk:true},.73,2)
person(me,.88,1)
if(remaining<15)R(0,59,1080,481,'rgba(177,71,34,'+(.19*(1-remaining/15))+')',0,null)
daybar()
R(917,9,66,42,cream,16);T('Ⅱ',950,29,23);R(992,9,76,42,cream,16);P('M1012 27L1030 12 1048 27H1043V43H1034V32H1026V43H1017V27Z',red)
if(ttl>0){let w=Math.max(260,msg.length*18+24);R(430-w/2,389,w,34,'#624130ed',15,null);T(msg,430,406,17,cream)}}
function pause(){if(mode!=='play')return;mode='pause';keys={};let p=modal('<h1>잠깐 쉬어가기</h1><p>'+(florist()?'주문에 맞는 꽃과 리본, 포장지를 두 개씩 담아<br>가운데 매대에 놓고 꽃다발 모양을 선택하세요.<br>모양을 맞추면 바로 전달하고 결제해요.<br>리본과 포장지는 무료예요.':(consult()?'설명 말풍선을 눌러 상담 후 주문을 확인하세요.':'테이블 위 말풍선에서 주문을 확인하세요.')+'<br>진열대 상품을 최대 2개까지 누른 뒤 손님을 누르세요.<br>왼쪽 휴지통을 누르면 양손의 상품을 모두 버려요.<br>모두 받은 손님이 계산대로 오면 계산대를 누르세요.<br>입구 밖에서 '+ad()+'를 나눠 추가 손님을 불러보세요.<br>결제 시 평판 +4, 대기 시간 초과 시 +8입니다.')+'</p>');btn(p,sound?'효과음 끄기':'효과음 켜기',e=>{sound=!sound;e.target.textContent=sound?'효과음 끄기':'효과음 켜기';tone(620)});btn(p,'새로 시작',restart);btn(p,'계속하기',resume,'wide')}
function resume(){mode='play';$('popup').hidden=true}
function tap(x,y){if(mode!=='play')return
if(y<63){if(x>=988)confirmExit();else if(x>909)pause();return}
if(florist())return floristTap(x,y);let t={x,y:Math.min(521,Math.max(200,y)),kind:'walk'}
if(x<94&&y>247&&y<380)t=trash;else if(y<220&&x<728)t=stock(Math.max(0,Math.min(2,Math.round((x-175)/235))))
else if(x>760&&y<405)t=cashier
else if(y>454&&x>774)t=street
else if(y>=208&&y<395){let p=seats.find(p=>p&&Math.abs(X(p.slot)-x)<102);if(p)t=visit(p)}
if(t.kind==='walk')me.tasks=[]
if(me.tasks.length<10)me.tasks.push(t)}
cv.onpointerdown=e=>{let r=cv.getBoundingClientRect();tap((e.clientX-r.left)*1080/r.width,(e.clientY-r.top)*540/r.height)}
addEventListener('keydown',e=>{if(e.key==='Escape'){if(mode==='pause')resume();else pause()}if(mode!=='play')return;keys[({w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight'})[e.key]||e.key]=true;if(e.code==='Space'&&!e.repeat){let targets=florist()?[waste,promo,...points.slice(0,s.kinds).map((_,i)=>stand(i)),...[6,7,8,9,10,11].map(materialStop),bench]:[trash,stock(0),stock(1),stock(2),street,cashier,...seats.filter(Boolean).map(visit)],d=t=>Math.hypot(me.x-t.x,me.y-t.y);let t=targets.sort((a,b)=>d(a)-d(b))[0];if(d(t)<110)act(me,t)}})
addEventListener('keyup',e=>keys[({w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight'})[e.key]||e.key]=false);document.onvisibilitychange=()=>{if(document.hidden)pause()}
var checkpoint,slot;let last=performance.now();function frame(now){let dt=Math.min(.25,(now-last)/1000);last=now;if(mode==='play'){clock+=dt;tick(dt);if(mode==='play')draw()}requestAnimationFrame(frame)}
if(data.stores.length)s=data.stores[data.index];mode='title'
$('go').textContent='오픈하기'
$('go').onclick=()=>{$('title').hidden=true;if(s)front(data.index);else setup()}
$('again').hidden=false
$('again').onclick=()=>{$('title').hidden=true;if(!s)return setup();slot=data.index;restart()}
requestAnimationFrame(frame)
var sound=false,ac
function tone(h){if(!sound)return;try{ac??=new AudioContext();ac.resume();let osc=ac.createOscillator(),v=ac.createGain();osc.frequency.value=h;osc.connect(v);v.connect(ac.destination);v.gain.value=.05;v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.16);osc.start();osc.stop(ac.currentTime+.17)}catch{}}
function confirmExit(){
if(mode!=='play')return
mode='confirm';keys={}
let p=modal('<p>진행 중인 게임이 저장 되지 않습니다. 그래도 나가시겠습니까?</p><div class="flex" id="confirm"></div>')
btn($('confirm'),'취소',resume)
btn($('confirm'),'나가기',()=>{data=JSON.parse(checkpoint);s=data.stores[data.index];front(data.index)},'on')
}
function front(i){
restarting=false;slot=(i+4)%4;mode='front';keys={};g.clearRect(0,0,1080,540)
$('home').hidden=$('popup').hidden=true;$('front').hidden=false
let shop=data.stores[slot],prev=data.stores[slot-1],unlocked=prev&&prev.rep>=100&&!prev.built
$('front').className=shop?'':'locked'
$('info').textContent=shop?names[shop.type]+'　·　'+shop.day+'일차　　평판 '+shop.rep+'/100':'빈 건물　'+(slot+1)
$('sign').textContent=shop?shop.name:'잠금'
$('balance').textContent=data.cash+' G'
$('manage').hidden=!shop
$('lock').hidden=!!shop
$('lock').textContent=unlocked?'새 건물을 구매할 수 있어요.':(!data.stores[0]||data.stores[0].rep<100?'첫번째 가게 평판 달성 시 해제':(['첫번째','두번째','세번째'][slot-1]+' 가게 평판 달성 시 해제'))
$('open').hidden=!shop&&!unlocked
$('open').textContent=shop?'오픈하기':'건물 구입 · 500 G'
$('open').disabled=!shop&&data.cash<500
$('dots').textContent=[0,1,2,3].map(j=>j===slot?'●':'○').join('  ')
if(shop){data.index=slot;s=shop;initShop();save()}
$('prev').onclick=()=>front(slot-1);$('next').onclick=()=>front(slot+1)
$('open').onclick=()=>{if(shop){if(florist())prepare();else begin()}else if(unlocked){s=prev;data.index=slot-1;setup()}}
$('manage').onclick=manage;$('edit').onclick=makeAvatar;cv.className='';streetView(shop);$('restart').onclick=restart
}
var draft
function makeAvatar(){let tab=1;
draft=[...(data.avatar||[0,0,0])];mode='avatar';$('front').hidden=$('home').hidden=$('popup').hidden=true;$('maker').hidden=false
function update(){
let old=g;g=$('model').getContext('2d');g.clearRect(0,0,600,560);g.scale(2,2)
person({x:157,y:257,bag:[],id:2},1.86,1)
g.resetTransform();g=old
$('options').replaceChildren()
let row=document.createElement('div');row.className='flex'
let tabs=[
['액세서리','꽃핀','없음','안경','베레모','리본','머리띠','방울 모자','새싹'],
['헤어','단발','숏컷','올림머리','양갈래','긴 생머리','옆 묶음','양쪽 번','곱슬머리'],
['옷 세트','앞치마','멜빵','마린','햇살','라일락','민트','베리','데님'],
['상의','줄무늬','노랑 셔츠','블라우스','꽃 니트','후드','하트 티','청셔츠','연두 티'],
['하의','청반바지','모카 치마','주름치마','면바지','빨강 치마','청바지','긴 치마','호박 바지']]
function select(j){
if(tab>2&&draft[2]>=0){[draft[3],draft[4]]=sets[draft[2]];draft[2]=-1}
draft[tab]=j
}
function tile(parent,label,active,fn,size){
let b=btn(parent,size===96?'':label,fn,active?'on':'')
b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-pressed',active)
let icon=document.createElement('canvas');icon.width=icon.height=size;b.prepend(icon)
g=icon.getContext('2d');g.lineJoin=g.lineCap='round'
}
for(let i of [1,2,3,4,0]){
tile(row,tabs[i][0],i===tab,()=>{tab=i;update()},96)
at(48,48,1.6,()=>{
if(i===1){P('M-23 13Q-18 8 -19 -4C-17 -30 17 -30 19 -4Q19 10 23 13Q0 22 -23 13Z','#bb784f');P('M-14 0Q-3 -1 3 -11Q6 -2 14 0Q14 16 0 16Q-14 16 -14 0Z','#ffdbbd');flower(13,-9,.5)}
if(i===2)P('M-10 -20Q0 -8 10 -20L14 -6L10 -3L21 18Q0 24 -21 18L-10 -3L-14 -6Z','#f49c94')
if(i===3)art(0,0,0,.94)
if(i===4){P('M-14 -18H14L18 18H3L0 -4L-3 18H-18Z','#8cb0d4');P('M-14 -12H14',null)}
if(i===0){P('M0 0Q-26 -27 -22 1Q-25 23 0 3Q26 23 22 1Q26 -27 0 0Z','#eb897d');E(0,1,6,6,gold)}
});g=old
}
$('options').append(row)
let choices=document.createElement('div');choices.className='tiles'
tabs[tab].slice(1).forEach((v,j)=>{
let active=tab>2&&draft[2]>=0?sets[draft[2]][tab-3]===j:draft[tab]===j
tile(choices,v,active,()=>{select(j);update()},150)
let prev=draft;draft=draft.slice();select(j)
let [y,k]=[[266,2.15],[266,2.15],[202,2.9],[246,3.25],[169,3.45]][tab]
person({x:75,y,bag:[],id:2,tile:tab>=2?tab:0},k,1);g=old;draft=prev
})
$('options').append(choices)
}
update()
$('step').textContent=pending?'FLOWER STUDIO　 /　 03':'OPEN VILLAGE'
$('done').textContent=pending?(restarting?'기록 초기화 후 시작':'가게로 가기'):'저장하기'
$('return').textContent=pending?'이전':'취소'
$('return').onclick=()=>{
$('maker').hidden=true;draft=null
if(pending){pending=null;mode='home';$('home').hidden=false}else front(data.index)
}
$('done').onclick=()=>{data.avatar=draft;draft=null;$('maker').hidden=true;if(pending)commitShop();else{save();front(data.index)}}
faces.onload=()=>{if(mode==='avatar')update()}
}
function daybar(){
R(12,9,255,42,'#fff7e6f5',18);T(s.name,103,30,Math.min(16,149/s.name.length));T(s.day+'일차',222,30,16)
R(282,9,383,42,'#fff7e6f5',18)
let progress=Math.max(0,Math.min(1,1-remaining/60)),sky=g.createLinearGradient(305,0,552,0)
sky.addColorStop(0,'#badcd4');sky.addColorStop(.6,'#ffc489');sky.addColorStop(1,'#8075a1')
R(303,23,244,14,sky,7);R(303,23,Math.max(1,244*progress),14,'#ffeda494',7,null)
E(304+242*progress,30,10,10,'#ffdc7b')
E(544,30,8,8,'#fff2ca',null);E(541,27,7,7,'#8176a0',null)
T((progress<.33?'아침':progress<.75?'낮':'저녁')+' '+Math.max(0,Math.ceil(remaining))+'초',606,30,16)
R(677,9,222,42,'#fff7e6f5',18);T('평판 '+s.rep,729,24,15);meter(729,35,68,s.rep/100);T(data.cash+' G',841,30,20,'#855226')
}
function bin(){
at(42,302,1,()=>{E(0,26,27,7,'#73422233',null);P('M-20 -16L-16 23Q0 29 16 23L20 -16Z','#9fb3aa');for(let j=-1;j<=1;j++)R(j*9-1,-9,2,26,ink,1,null);R(-7,-30,14,7,cream);R(-25,-24,50,9,'#627e77')})
R(4,337,76,29,cream,10);T('휴지통',42,352,16)
}
function closing(){
mode='closed';keys={};if(florist()){
returnParts()
save();return receipt()}save()
let p=modal('<small>'+(s.day-1)+'일차 영업 종료　·　소지금 '+data.cash+' G</small><h1>오늘 번 돈　+'+stats.earned+' G</h1><p>떠난 손님 '+stats.lost+'명　·　평판 '+s.rep+'/100</p><div class="flex" id="endbuttons"></div>')
btn($('endbuttons'),'홈으로',()=>front(data.index));btn($('endbuttons'),'인테리어와 가구',manage,'on')
}
function furnish(){
let row=document.createElement('div');row.className='flex';$('branches').before(row)
;['기본 가구','민트 가구','체리 가구'].forEach((v,i)=>{let cost=s['f'+i]?0:90*i;btn(row,v+(cost?' '+cost+' G':''),()=>{data.cash-=cost;s['f'+i]=true;s.furniture=i;manage()},(s.furniture||0)===i?'on':'',cost>data.cash)})
}
var restarting
function restart(){
let paused=mode==='pause',oldSlot=slot
mode='reset';$('front').hidden=true
modal('<h1>새로 시작할까요?</h1><p>진행 중인 게임은 저장되지 않습니다.<br>새 가게를 만들면 기존 가게와 소지금, 평판이 초기화됩니다.<br>캐릭터를 다시 꾸밀 수 있어요.</p><div id="resetActions" class="flex"></div>')
btn($('resetActions'),'취소',()=>{if(paused){resume();pause()}else front(oldSlot)})
btn($('resetActions'),'업종 다시 고르기',()=>{restarting=true;setup();$('start').textContent='캐릭터 꾸미기';$('back').firstChild.onclick=()=>{restarting=false;$('start').textContent='캐릭터 꾸미기';if(paused){$('home').hidden=true;resume();pause()}else front(oldSlot)}},'on')
}
function streetView(shop){
$('start').textContent='캐릭터 꾸미기'
let i=shop?.type??[1,4,3,0][slot],img=new Image(),atSlot=slot
img.onload=()=>{
if(mode!=='front'||slot!==atSlot)return
g.drawImage(img,0,0,1080,540)
let [x,y,w,h]=({0:[540,141,230,29],1:[741,196,172,24],3:[540,141,230,29],4:[540,141,230,29]})[i]||[540,140,225,30]
if(shop){
if(i===0){R(468,155,144,20,'#f5dfbf',2,null);T('BUTIQUE',540,165,18,'#623f2f')}
R(x-w/2,y-h/2,w,h,i===1?'#eecb9f':'#f5dfbf',3,null)
g.font='bold 24px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#593729';g.fillText(shop.name,x,y,w-6)
}else{
let left=[146,201,177,166][slot],top=[118,78,80,77][slot]
R(left,top,1080-left*2,463-top,'#211d23ed',8,null);R(523,179,34,48,null,17,cream,7);R(509,201,62,47,cream);E(540,224,6,9,ink)
}}
img.src=i===3?'florist.webp':'shop'+(i===0?4:i===2?3:i)+'.webp'
}
