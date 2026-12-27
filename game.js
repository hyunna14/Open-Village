const $=id=>document.getElementById(id),cv=$('game'),ink='#724434',cream='#fff6dc',red='#cc5845',leaf='#73975c',gold='#f5bb51',blue='#80b6bb',pink='#ef9990';
let g=cv.getContext('2d');g.scale(2,2);g.lineJoin=g.lineCap='round'
function paint(c,b=ink,w=2){if(c){g.fillStyle=c;g.fill()}if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}}
function R(x,y,w,h,c,r=6,b=ink,l=2){g.beginPath();g.roundRect(x,y,w,h,r);paint(c,b,l)}
function E(x,y,w,h,c,b=ink,l=2){g.beginPath();g.ellipse(x,y,w,h,0,0,7);paint(c,b,l)}
function P(d,c,b=ink,l=2){let p=new Path2D(d);if(c){g.fillStyle=c;g.fill(p)}if(b){g.strokeStyle=b;g.lineWidth=l;g.stroke(p)}}
function T(t,x,y,z=18,c=ink){g.fillStyle=c;g.font='bold '+z+'px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)}
function at(x,y,k,f){g.save();g.translate(x,y);g.scale(k,k);f();g.restore()}
const names=['옷가게','카페','문구점','꽃가게','향수가게'],items=[['니트','원피스','모자'],['라테','딸기 케이크','푸딩'],['일기장','색연필','편지지'],['튤립','해바라기','장미'],['장미','시트러스','숲']],colors=[pink,leaf,blue,red,'#be93bc']
function flower(x,y,k=1){at(x,y,k,()=>{for(let j=0;j<5;j++)E(7*Math.sin(j*1.257),7*Math.cos(j*1.257),5,5,cream,null);E(0,0,4,4,gold,null)})}
function art(n,x,y,k=1){at(x,y,k,()=>{
if(n<2){P('M-9 -20 L-23 -13 -18 0 -13 -3 '+(n?' -22 19 22 19':'-13 17 13 17')+' 13 -3 18 0 23 -13 9 -20 Q0 -8 -9 -20Z',n?blue:pink);flower(0,0,.65)}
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
let data={stores:[],index:0,cash:0},type=1,s,mode='home',clock=0,me,staff,people,entrance,line,seats,remaining,arrival,orders,adCount,cool,msg='',ttl=0,stats,keys={},nextId=0
try{data=JSON.parse(localStorage.pogeun2)||data}catch{}
function save(){try{localStorage.pogeun2=JSON.stringify(data)}catch{}}
function select(n){type=n;[...$('choices').children].forEach((b,i)=>b.className=[0,3,4,1][i]===n?'on':'');$('preview').textContent=items[n].join('  ·  ')}
;[0,3,4,1].forEach(n=>{let a=names[n];let b=btn($('choices'),a,()=>select(n)),el=document.createElement('canvas');el.width=el.height=120;b.prepend(el);let old=g;g=el.getContext('2d');art(n*3+(n===0?1:0),60,60,2);g=old});select(0)
function setup(){$('front').hidden=true;mode='home';g.clearRect(0,0,1080,540);$('popup').hidden=true;$('home').hidden=false;$('shop').value='';$('back').replaceChildren();if(data.stores.length)btn($('back'),'돌아가기',()=>front(data.index),'wide green')}
$('start').onclick=()=>{let name=$('shop').value.trim();if(!name){$('shop').focus();$('shop').placeholder='먼저 이름을 지어 주세요';return}
if(data.stores.length){if(s.rep<100||data.cash<500||s.built)return;s.built=true;data.cash-=500}
s={name,type,day:1,rep:0,workers:[false,false,false],decor:0};data.index=data.stores.push(s)-1;save();front(data.index)}
function modal(html){$('home').hidden=true;$('popup').hidden=false;$('panel').innerHTML=html;return $('panel')}
function manage(){$('front').hidden=true;mode='manage';save();let panel=modal('<small id="label"></small><h1>가게 관리　'+data.cash+' G</h1><div id="jobs" class="flex"></div><div id="style" class="flex"></div><div id="branches" class="flex"></div>');$('label').textContent=s.name+'　평판 '+s.rep+'/100　'+(s.result||'첫 영업 준비')
;['서빙','계산',ad()].forEach((j,i)=>{let cost=[160,180,110][i];btn($('jobs'),j+' 알바 · '+(s.workers[i]?'고용됨':cost+' G'),()=>{data.cash-=cost;s.workers[i]=true;manage()},'',s.workers[i]||data.cash<cost)})
;['우드','정원','로즈'].forEach((a,i)=>{let cost=s['has'+i]?0:i*130;btn($('style'),a+' 인테리어'+(cost?' '+cost+' G':''),()=>{data.cash-=cost;s.decor=i;s['has'+i]=true;manage()},i===s.decor?'on':'',data.cash<cost)})
data.stores.forEach((v,i)=>btn($('branches'),v.name,()=>{data.index=i;s=v;manage()},v===s?'on':''));if(!s.built&&data.stores.length<4)btn(panel,'새 건물 구매 · 평판 100 / 500 G',setup,'',s.rep<100||data.cash<500);btn(panel,'홈으로',()=>front(data.index),'wide')}
const ad=()=>s.type===4?'시향지':'전단지',consult=()=>[2,4].includes(s.type),X=i=>175+235*i,Y=360,stock=i=>({x:X(i),y:200,kind:'stock',i}),cashier={x:806,y:208,kind:'pay'},street={x:825,y:507,kind:'ad'}
function say(t,d=2){msg=t;ttl=d}
function actor(x,y){return {x,y,bag:[],tasks:[],id:++nextId}}
function begin(){checkpoint=JSON.stringify(data);$('front').hidden=true;mode='play';$('popup').hidden=$('home').hidden=true;me=actor(292,291);staff=actor(88,211);people=[];seats=[null,null,null];entrance=[];line=[];remaining=60;arrival=6;orders=adCount=cool=0;stats={earned:0,lost:0};keys={};spawn();say(consult()?'설명 말풍선을 눌러 상품을 소개하세요':'주문 그림과 같은 상품을 차례로 눌러 담으세요',4)}
function spawn(){let p=actor(-40,494);p.want=[0,1,2].sort(()=>Math.random()-.5).slice(0,1+Math.floor(Math.random()*3));p.count=p.want.length;p.state='outside';people.push(p);entrance.push(p)}
function assign(){while(entrance.length&&seats.includes(null)&&people.filter(q=>!['outside','leave'].includes(q.state)).length<12){let p=entrance.shift(),i=seats.indexOf(null);seats[i]=p;p.slot=i;p.state='enter';p.route=[{x:451,y:490},{x:451,y:405},{x:X(i),y:Y}]}}
function move(a,t,v,dt){let x=t.x-a.x,y=t.y-a.y,d=Math.hypot(x,y);a.walk=d>2;if(d<=v*dt){a.x=t.x;a.y=t.y;return true}a.x+=x*v*dt/d;a.y+=y*v*dt/d}
function leave(p,paid){if(seats[p.slot]===p)seats[p.slot]=null;if(line.includes(p))line.splice(line.indexOf(p),1);p.state='leave';p.route=[{x:450,y:418},{x:450,y:496},{x:1120,y:501}];s.rep=Math.min(100,s.rep+(paid?4:8));if(!paid){stats.lost++;say('손님이 기다리다 떠났어요 · 평판 +8')}}
function pay(){let p=line[0];if(!p||!p.ready)return false;let amount=25+15*p.count+s.decor*5;data.cash+=amount;stats.earned+=amount;leave(p,true);tone(940);say('결제 완료  +'+amount+' G');return true}
function visit(p){return {kind:'visit',p,x:X(p.slot)-69,y:365}}
function act(a,t){let user=a===me,p=t.p
if(t.kind==='stock'){if(a.bag.length<2){a.bag.push(t.i);if(user)tone(500+t.i*80)}else if(user)say('가방 속 상품을 누르면 내려놓아요')}
if(t.kind==='visit'){
if(p.state==='explain'){p.state='talk';p.talk=1.4;say(['','','종이의 두께와 필기감을 안내하고 있어요','','향과 잔향을 설명하고 있어요'][s.type],1.4)}
else if(p.state==='order'){let n=p.want.length;p.want=p.want.filter(i=>{let j=a.bag.indexOf(i);if(j<0)return true;a.bag.splice(j,1);return false});if(!p.want.length){p.state='toPay';seats[p.slot]=null;p.wait=p.max=16;p.ready=false}
else if(user)say(n===p.want.length?'주문 그림에 맞는 상품을 담아 주세요':'남은 상품 '+p.want.length+'개')}
}
if(t.kind==='pay'&&!pay()&&user)say('손님이 계산대에 도착하면 눌러 주세요')
if(t.kind==='ad'&&cool<=0){orders++;cool=1.2;say(ad()+' 배포 · 추가 방문 +1')}}
function work(a,dt){a.walk=false;let t=a.tasks[0];if(!t)return;if(t.p&&!['explain','order'].includes(t.p.state)){a.tasks.shift();return}
let crossing=(a.y>442)!==(t.y>442)
if(crossing&&(Math.abs(a.x-450)>52)){move(a,{x:450,y:a.y>442?490:401},390,dt);return}
if(crossing){move(a,{x:450,y:a.y>442?403:487},390,dt);return}
if(move(a,t,a===me?430:225,dt)){a.tasks.shift();act(a,t)}}
function tick(dt){remaining-=dt;ttl-=dt;cool-=dt;arrival-=dt;adCount+=dt
if(remaining<=0){s.result='매출 '+stats.earned+' G · 이탈 '+stats.lost+'명';s.day++;manage();return}
if(arrival<=0){spawn();arrival=Math.max(3,7-s.rep*.03-s.day*.15)}
if(s.workers[2]&&adCount>=8){orders++;adCount=0}
if(orders){spawn();orders--}
assign()
for(let p of [...people]){p.walk=false;
if(p.state==='outside'){move(p,{x:364-65*entrance.indexOf(p),y:504},165,dt)}
else if(p.state==='enter'||p.state==='leave'){if(move(p,p.route[0],260,dt))p.route.shift();if(!p.route.length){if(p.state==='leave')people.splice(people.indexOf(p),1);else{p.state=consult()?'explain':'order';p.max=p.wait=35+4*p.count}}}
else if(p.state==='toPay'){if(move(p,{x:958,y:247},238,dt)){line.push(p);p.state='queue';p.ready=false}}
else if(p.state==='queue'){let i=line.indexOf(p);p.ready=move(p,{x:958-(Math.floor(i/4)%2?3-i%4:i%4)*54,y:247+Math.floor(i/4)*70},240,dt);if(!i&&p.ready){p.wait-=dt;if(p.wait<=0)leave(p,false);else if(s.workers[1]&&p.wait<14.5)pay()}}
else if(p.state==='talk'){p.talk-=dt;if(p.talk<0)p.state='order'}
else if((p.wait-=dt)<=0)leave(p,false)}
if(s.workers[0]){if(!staff.tasks.length){staff.bag=[];let p=seats.find(p=>p&&['order','explain'].includes(p.state));if(p)staff.tasks=[...(p.state==='order'?p.want.slice(0,2).map(stock):[]),visit(p)]}work(staff,dt)}
let dx=+!!keys.ArrowRight-+!!keys.ArrowLeft,dy=+!!keys.ArrowDown-+!!keys.ArrowUp
if(dx||dy){me.tasks=[];me.walk=true;let x=Math.max(30,Math.min(1050,me.x+dx*370*dt)),y=Math.max(196,Math.min(515,me.y+dy*370*dt));if(y<416||y>462||Math.abs(x-450)<59){me.x=x;me.y=y}else if(me.y<416||me.y>462)me.x=x}
else work(me,dt)}
function person(p,k=1,role=0){at(p.x,p.y,k,()=>{let id=p.id%5,h=['#593932','#ad603f','#543e43','#da9253','#7c4836'][id],skin=['#ffdfb9','#ffd6a9','#edb285','#ffdfb9','#ffd6ad'][id],c=role?role===1?red:leaf:colors[id],b=p.walk?Math.sin(clock*16):0
E(0,0,26,7,'#7d493333',null);for(let j of [-1,1])R(j*9-6,-13+j*b*4,12,13,'#835339')
g.translate(0,-Math.abs(b)*3);if(id%2)E(0,-47,29,25,h)
R(-18,-44,36,34,c,12);for(let j of [-1,1])E(j*18,-23+j*b*4,6,8,skin)
if(role){R(-12,-38,24,25,cream,5);flower(0,-23,.54)}
E(0,-56,29,27,h);if(id===1||role)for(let j of [-1,1])E(j*25,-65,10,12,h)
E(0,-52,26,21,skin);P('M-26 -57 Q-26 -85 0 -81 Q26 -82 27 -55 Q10 -57 6 -69 Q3 -59 -11 -58 L-9 -65 Q-17 -56 -26 -57',h)
for(let j of [-1,1]){E(j*10,-51,2.6,4,'#422d2b',null);E(j*16,-44,5,2.7,'#ef957e',null)}
P('M-4 -44 Q0 -39 4 -44',null)
if(id===2&&!role){E(-11,-51,9,8,null);E(11,-51,9,8,null)}
if(role){E(0,-79,30,12,c);E(-4,-91,5,3,c);flower(15,-80,.72)}
if(role===1)P('M-9 -110 H9 L0 -99 Z',gold)
if(p.bag.length){R(-34,-27,68,24,cream);p.bag.forEach((i,j)=>art(s.type*3+i,-21+21*j,-16,.4))}
})}
function pot(x,y,k=1){at(x,y,k,()=>{E(0,0,26,6,'#68452b33',null);P('M-21 -32L-16 -4Q0 4 16 -4L21 -32Z','#d8835f');R(-25,-35,50,10,'#f1aa74');for(let j=-2;j<=2;j++){g.save();g.translate(j*7,-34);g.rotate(j*.55);E(0,-14,9,22,j%2?leaf:'#99b459');g.restore()}flower(-12,-47,.8);flower(10,-53)})}
function meter(x,y,w,n){R(x-w/2,y,w,9,'#815546',5);R(x-w/2+1,y+1,(w-2)*Math.max(.01,n),7,n<.3?red:'#9fc962',5,null)}
function table(i,p){let x=X(i),y=Y,accent=['#efbd78','#b7cf91','#e99a98'][s.decor]
E(x,y+21,79,20,'#995b3521',null)
if(!consult()){R(x-29,y-56,58,59,'#ad7050',18);R(x-22,y-52,44,46,accent,15)}
if(p){person(p,.88);if(p.state==='order'||p.state==='explain'||p.state==='talk'){
let w=p.state==='order'?Math.max(66,p.want.length*47+12):114
R(x-w/2,220,w,52,'#fffdf2',17,ink,3);P('M-7 0',null);g.save();g.translate(x,271);P('M-8 -1L0 8 8 -1','#fffdf2');g.restore()
if(p.state==='order')p.want.forEach((a,j)=>art(s.type*3+a,x+(j-(p.want.length-1)/2)*46,245,.83))
else T(p.state==='talk'?'설명 중…':'?  설명',x,246,22,red)
meter(x,279,78,p.wait/p.max)}}
if(!consult()){for(let j of [-1,1])R(x+j*38-6,y+2,12,31,'#956040');E(x,y,65,25,'#a9714e');E(x,y-8,65,24,accent);E(x,y-8,55,18,cream);if(!p)flower(x,y-8,.9);else if(p.want.length<p.count)T('전달 '+(p.count-p.want.length)+' / '+p.count,x,y-9,16)}
else if(!p){E(x,y,56,14,'#edc581',ink,1);T('상담 '+(i+1),x,y,16)}}
function draw(){let a=['#d48a57','#77985f','#d07976'][s.decor],f=['#f5dfb9','#eee7c6','#f8ddc9'][s.decor]
R(0,0,1080,540,f,0,null)
for(let i=-5;i<20;i++)for(let j=0;j<6;j++){let x=i*93+j%2*46,y=154+j*51;R(x,y,92,51,(i+j)%2?'#fff1c944':'#dfb67d22',6,'#be915c44',1);E(x,y,5,4,'#c49c6855',null)}
R(0,0,1080,159,'#f8d59c',0);for(let i=0;i<27;i++)R(i*41,0,41,156,i%2?'#ffedbe':'#f8dfac',0,null)
R(0,147,1080,18,'#ac7351',1)
for(let x of [62,286,524,734,1018]){R(x-34,53,68,86,'#b78254');R(x-28,58,56,75,'#b8dcce');R(x-3,57,6,77,cream,0);R(x-28,88,56,5,cream,0);R(x-37,131,74,9,'#d8975a')}
for(let i=0;i<30;i++){let x=i*36,c=i%2?cream:a;R(x,48,36,25,c,0,null);E(x+18,72,18,9,c,null)}
for(let i=0;i<3;i++){let x=X(i);R(x-86,106,172,82,'#a66b44',9);R(x-80,111,160,72,'#dc9962');R(x-90,101,180,54,'#ffe2ab',12);for(let j=-1;j<=1;j++)art(s.type*3+i,x+j*49,125,j?.73:1.04);R(x-65,156,130,32,cream,9);T(items[s.type][i],x,173,19)}
for(let x of [42,752,1041])pot(x,201,.95)
if(s.decor)for(let x of [46,289,529,734])pot(x,389,1.12)
R(789,111,200,78,'#a66845');R(782,105,214,39,'#f1be80');R(851,83,74,45,'#755144');R(857,88,62,29,'#bad6b0');T('G',888,102,20);R(830,150,120,33,cream);T('계산 '+line.length+'명',890,167,20)
R(758,206,252,206,'#db9a7440',25,'#c89462');T('계산 대기',884,390,18,'#956243')
R(0,427,1080,113,'#c0cd81',0,null)
for(let i=0;i<13;i++)R(i*86,463,85,77,'#ead3ae',7,'#d3b18d')
for(let x of [0,535]){let w=x?545:365;R(x,419,w,33,'#ad704a');R(x,415,w,11,'#e1a76f');for(let i=0;i<w-30;i+=45){E(x+19+i,445,24,13,leaf,null);flower(x+15+i,442,.68)}}
R(369,420,162,36,a);T('입구  '+entrance.length+'명',450,438,19,cream)
R(777,463,278,70,cool>0?'#d2ba96':'#9dccac',3,'#456a50',3)
g.setLineDash([7,5]);R(783,469,266,58,null,1,cream);g.setLineDash([])
for(let j=4;j>=0;j--){R(871+j,478+j*3,43,31,cream,2,ink,1.5)}
if(s.type===4){for(let j=-1;j<=1;j++)at(893,504,1,()=>{g.rotate(j*.45);R(-3,-29,6,29,'#fffdfa',1,ink,1)})}else{R(877,483,30,6,red,1,null);R(877,494,23,3,leaf,1,null)}
T(ad()+' 나눠주기',982,499,14)
for(let i=0;i<3;i++)table(i,seats[i]?.state==='enter'?null:seats[i])
for(let p of people)if(['enter','outside','leave','toPay','queue'].includes(p.state)){person(p,.69);if(p.state==='queue'&&line.indexOf(p)<12)meter(p.x,p.y+3,57,p.wait/p.max)}
if(s.workers[0])person(staff,.77,2)
if(s.workers[1])person({x:1010,y:213,id:4,bag:[]},.7,2)
if(s.workers[2])person({x:744,y:525,id:2,bag:[],walk:true},.73,2)
person(me,.88,1)
R(0,0,1080,56,'#865037',0);R(9,6,234,43,cream,13);T(s.name,126,28,20);T(s.day+'일차',292,29,20,cream);T(Math.ceil(remaining)+'초',374,29,22,'#ffe3a8');T(data.cash+' G',486,29,22,'#ffda76');T('평판 '+s.rep,614,28,18,cream);meter(725,23,112,s.rep/100)
for(let j=0;j<2;j++){R(798+j*55,6,50,44,cream);if(me.bag[j]!=null)art(s.type*3+me.bag[j],823+j*55,28,.79)}
R(917,5,66,46,cream);T('Ⅱ',950,29,23);R(992,5,76,46,cream);P('M1012 27L1030 12 1048 27H1043V43H1034V32H1026V43H1017V27Z',red)
if(ttl>0){let w=Math.max(260,msg.length*18+24);R(430-w/2,389,w,34,'#624130ed',15,null);T(msg,430,406,17,cream)}}
function pause(){if(mode!=='play')return;mode='pause';keys={};let p=modal('<h1>잠깐 쉬어가기</h1><p>'+(consult()?'설명 말풍선을 눌러 상담 후 주문을 확인하세요.':'테이블 위 말풍선에서 주문을 확인하세요.')+'<br>진열대 상품을 최대 2개까지 누른 뒤 손님을 누르세요.<br>잘못 담은 상품은 위쪽 가방에서 빼세요.<br>모두 받은 손님이 계산대로 오면 계산대를 누르세요.<br>입구 밖에서 '+ad()+'를 나눠 추가 손님을 불러보세요.<br>결제 시 평판 +4, 대기 시간 초과 시 +8입니다.</p>');btn(p,sound?'효과음 끄기':'효과음 켜기',e=>{sound=!sound;e.target.textContent=sound?'효과음 끄기':'효과음 켜기';tone(620)});btn(p,'계속하기',resume,'wide')}
function resume(){mode='play';$('popup').hidden=true}
function tap(x,y){if(mode!=='play')return
if(y<63){if(x>=988)confirmExit();else if(x>909)pause();else if(x>=798)me.bag.splice(Math.floor((x-798)/55),1);return}
let t={x,y:Math.min(521,Math.max(200,y)),kind:'walk'}
if(y<207&&x<728)t=stock(Math.max(0,Math.min(2,Math.round((x-175)/235))))
else if(x>760&&y<405)t=cashier
else if(y>454&&x>774)t=street
else if(y>=208&&y<395){let p=seats.find(p=>p&&Math.abs(X(p.slot)-x)<102);if(p)t=visit(p)}
if(t.kind==='walk')me.tasks=[]
if(me.tasks.length<10)me.tasks.push(t)}
cv.onpointerdown=e=>{let r=cv.getBoundingClientRect();tap((e.clientX-r.left)*1080/r.width,(e.clientY-r.top)*540/r.height)}
addEventListener('keydown',e=>{if(e.key==='Escape'){if(mode==='pause')resume();else pause()}if(mode!=='play')return;keys[({w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight'})[e.key]||e.key]=true;if(e.code==='Space'&&!e.repeat){let targets=[stock(0),stock(1),stock(2),street,cashier,...seats.filter(Boolean).map(visit)],d=t=>Math.hypot(me.x-t.x,me.y-t.y);let t=targets.sort((a,b)=>d(a)-d(b))[0];if(d(t)<110)act(me,t)}})
addEventListener('keyup',e=>keys[({w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight'})[e.key]||e.key]=false);document.onvisibilitychange=()=>{if(document.hidden)pause()}
var checkpoint,slot;let last=performance.now();function frame(now){let dt=Math.min(.1,(now-last)/1000);last=now;if(mode==='play'){clock+=dt;tick(dt);draw()}requestAnimationFrame(frame)}
if(data.stores.length){s=data.stores[data.index];front(data.index)}requestAnimationFrame(frame)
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
slot=(i+4)%4;mode='front';keys={};g.clearRect(0,0,1080,540)
$('home').hidden=$('popup').hidden=true;$('front').hidden=false
let shop=data.stores[slot],prev=data.stores[slot-1],unlocked=prev&&prev.rep>=100&&!prev.built
$('front').className=shop?'':'locked'
$('info').textContent=shop?names[shop.type]+'　·　'+shop.day+'일차　　평판 '+shop.rep+'/100':'빈 건물　'+(slot+1)
$('sign').textContent=shop?shop.name:'잠금'
$('balance').textContent=data.cash+' G'
$('manage').hidden=!shop
$('lock').hidden=!!shop
$('lock').textContent=unlocked?'새 건물을 구매할 수 있어요.':(!data.stores[0]||data.stores[0].rep<100?'첫번째 가게 평판을 달성하면 해제됩니다.':(['첫번째','두번째','세번째'][slot-1]+' 가게 평판을 달성하면 해제됩니다.'))
$('open').hidden=!shop&&!unlocked
$('open').textContent=shop?'오픈하기':'건물 구입 · 500 G'
$('open').disabled=!shop&&data.cash<500
$('dots').textContent=[0,1,2,3].map(j=>j===slot?'●':'○').join('  ')
if(shop){data.index=slot;s=shop;save()}
$('prev').onclick=()=>front(slot-1);$('next').onclick=()=>front(slot+1)
$('open').onclick=()=>{if(shop)begin();else if(unlocked){s=prev;data.index=slot-1;setup()}}
$('manage').onclick=manage
}
