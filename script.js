'use strict';
// 각 분류 15개씩, 총 150개. | 뒤는 허용하는 한국어 동의어입니다.
const groups = {
'음식':`ψωμί:빵
ρύζι:쌀|밥
τυρί:치즈
αυγό:달걀|계란
κρέας:고기
ψάρι:생선|물고기
κοτόπουλο:닭고기
σαλάτα:샐러드
σούπα:수프|스프
πατάτα:감자
ντομάτα:토마토
μήλο:사과
μπανάνα:바나나
πορτοκάλι:오렌지
σταφύλι:포도`,
'음료와 식재료':`νερό:물
γάλα:우유
καφές:커피
τσάι:차
χυμός:주스
κρασί:와인|포도주
μπίρα:맥주
ζάχαρη:설탕
αλάτι:소금
πιπέρι:후추
λάδι:기름
μέλι:꿀
γιαούρτι:요구르트|요거트
βούτυρο:버터
λεμόνι:레몬`,
'생활용품':`τραπέζι:탁자|테이블|식탁
καρέκλα:의자
κρεβάτι:침대
πόρτα:문
παράθυρο:창문
κλειδί:열쇠
τσάντα:가방
βιβλίο:책
μολύβι:연필
στυλό:펜|볼펜
χαρτί:종이
τηλέφωνο:전화기|전화
καθρέφτης:거울
ρολόι:시계
ομπρέλα:우산`,
'옷과 신체':`πουκάμισο:셔츠
παντελόνι:바지
φόρεμα:원피스|드레스
φούστα:치마
παπούτσι:신발
κάλτσα:양말
καπέλο:모자
παλτό:코트
κεφάλι:머리
μάτι:눈
μύτη:코
στόμα:입
αυτί:귀
χέρι:손|팔
πόδι:발|다리`,
'전공과 학문':`ιατρική:의학
νομική:법학
οικονομικά:경제학
ιστορία:역사학|역사
φιλοσοφία:철학
ψυχολογία:심리학
κοινωνιολογία:사회학
βιολογία:생물학
χημεία:화학
φυσική:물리학
μαθηματικά:수학
πληροφορική:컴퓨터과학|정보학|정보과학
αρχιτεκτονική:건축학|건축
γεωγραφία:지리학|지리
γλωσσολογία:언어학`,
'나라':`Ελλάδα:그리스
Κορέα:한국|코리아
Ιαπωνία:일본
Κίνα:중국
Γαλλία:프랑스
Γερμανία:독일
Ιταλία:이탈리아
Ισπανία:스페인
Πορτογαλία:포르투갈
Καναδάς:캐나다
Αυστραλία:호주|오스트레일리아
Αίγυπτος:이집트
Ινδία:인도
Βραζιλία:브라질
Τουρκία:튀르키예|터키`,
'장소와 교통':`σπίτι:집
σχολείο:학교
πανεπιστήμιο:대학교|대학
βιβλιοθήκη:도서관
νοσοκομείο:병원
φαρμακείο:약국
τράπεζα:은행
εστιατόριο:식당|레스토랑
ξενοδοχείο:호텔
αεροδρόμιο:공항
σταθμός:역|정거장
λεωφορείο:버스
τρένο:기차|열차
αυτοκίνητο:자동차|차
ποδήλατο:자전거`,
'자연과 날씨':`ήλιος:태양|해
φεγγάρι:달
αστέρι:별
ουρανός:하늘
θάλασσα:바다
ποτάμι:강
βουνό:산
δέντρο:나무
λουλούδι:꽃
βροχή:비
χιόνι:눈(날씨)|눈
άνεμος:바람
σύννεφο:구름
νησί:섬
δάσος:숲`,
'사람과 동물':`μητέρα:어머니|엄마
πατέρας:아버지|아빠
αδελφός:형제|형|오빠|남동생
αδελφή:자매|언니|누나|여동생
φίλος:남자친구(친구)|친구
παιδί:아이|어린이
δάσκαλος:선생님|교사
γιατρός:의사
φοιτητής:남자 대학생|대학생
σκύλος:개|강아지
γάτα:고양이
πουλί:새
άλογο:말
αγελάδα:소|암소
κουνέλι:토끼`,
'시간과 일상':`σήμερα:오늘
αύριο:내일
χθες:어제
πρωί:아침
μεσημέρι:정오|한낮
βράδυ:저녁|밤
ημέρα:하루|날
εβδομάδα:주|일주일
μήνας:개월|달
χρόνος:시간|해|년
άνοιξη:봄
καλοκαίρι:여름
φθινόπωρο:가을
χειμώνας:겨울
μουσική:음악`};
const words=Object.entries(groups).flatMap(([category,rows])=>rows.split('\n').map(row=>{const [el,ko]=row.split(':');return {category,el,ko:ko.split('|')};}));
const $=id=>document.getElementById(id);
const screens=['home','mode','game','end'];
let mode='', queue=[], score=0, lives=5, current=null, timerId=null, nextId=null, remaining=30000, deadline=0, active=false, locked=false, composing=false, shifted=false, tense=false;
function show(id){screens.forEach(s=>$(s).hidden=s!==id);}
function clearClock(){if(timerId!==null)clearInterval(timerId);timerId=null;}
function stopAll(){clearClock();if(nextId!==null)clearTimeout(nextId);nextId=null;active=false;}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function reset(){stopAll();score=0;lives=5;queue=[];current=null;locked=false;composing=false;show('home');}
function hud(){ $('score').textContent=`${score}/${words.length}`;$('hearts').innerHTML=Array.from({length:5},(_,i)=>`<span class="heart ${i>=lives?'lost':''}">♥</span>`).join('');$('hearts').setAttribute('aria-label',`남은 기회 ${lives}회`);}
function start(m){stopAll();mode=m;score=0;lives=5;queue=shuffle(words);shifted=false;tense=false;show('game');hud();renderKeyboard();$('hint').textContent=m==='ko-el'?'화면 키보드 또는 실제 그리스어 키보드를 사용하세요. 악센트와 대소문자는 구분하지 않습니다.':'화면 두벌식 자판 또는 실제 한글 키보드를 사용하세요. Enter로 제출할 수 있습니다.';nextQuestion();}
function nextQuestion(){nextId=null;clearClock();if(score===words.length){finish(true);return;}if(!queue.length){finish(false);return;}current=queue.shift();locked=false;composing=false;remaining=30000;$('category').textContent=current.category;$('question').textContent=mode==='ko-el'?current.ko[0]:current.el;$('question').lang=mode==='ko-el'?'ko':'el';$('feedback').textContent='';$('answer').value='';$('answer').disabled=false;$('submit').disabled=false;$('timer').hidden=true;$('answer').focus({preventScroll:true});active=true;if(!document.hidden)resumeClock();}
function displayTime(){const s=Math.max(0,Math.ceil(remaining/1000));$('timer').hidden=s>10;$('timer').textContent=`${s}초`;}
function tick(){if(!active||locked||document.hidden)return;remaining=Math.max(0,deadline-performance.now());displayTime();if(remaining<=0)judge(true);}
function resumeClock(){clearClock();if(!active||locked||document.hidden)return;deadline=performance.now()+remaining;displayTime();timerId=setInterval(tick,100);}
document.addEventListener('visibilitychange',()=>{if(!active||locked)return;if(document.hidden){if(timerId!==null)remaining=Math.max(0,deadline-performance.now());clearClock();}else resumeClock();});
function norm(s){return s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ς/g,'σ').replace(/\s+/g,'').normalize('NFC');}
function judge(timeout=false){if(!active||locked||document.hidden||(!timeout&&composing))return;if(!timeout&&deadline<=performance.now())timeout=true;const value=$('answer').value;if(!timeout&&!value.trim())return;locked=true;active=false;clearClock();$('answer').disabled=true;$('submit').disabled=true;const correct=!timeout&&(mode==='ko-el'?norm(value)===norm(current.el):current.ko.some(k=>norm(k)===norm(value)));if(correct){score++;$('feedback').textContent='정답입니다!';}else{lives--;queue.push(current);$('feedback').textContent=`${timeout?'시간 초과!':'오답입니다.'} 정답: ${mode==='ko-el'?current.el:current.ko[0]}`;}hud();if(!correct){const h=$('hearts').children[lives];if(h){h.classList.add('pop');}}nextId=setTimeout(()=>{nextId=null;if(lives<=0)finish(false);else if(score===words.length)finish(true);else nextQuestion();},correct?450:1200);}
function finish(win){stopAll();show('end');$('end-icon').textContent=win?'★':'♡';$('end-title').textContent=win?'축하합니다 전부 맞추셨습니다':'오답 횟수를 모두 소진하셨습니다.';$('end-detail').textContent=win?'150개의 단어를 모두 완성했습니다!':'다시 도전하여 더 많은 단어를 맞혀 보세요.';$('final-score').textContent=`${score}/${words.length}`;}
$('start').onclick=()=>show('mode');$('back').onclick=reset;$('restart').onclick=reset;$('ko-el').onclick=()=>start('ko-el');$('el-ko').onclick=()=>start('el-ko');$('answer-form').addEventListener('submit',e=>{e.preventDefault();judge();});$('answer').addEventListener('compositionstart',()=>composing=true);$('answer').addEventListener('compositionend',()=>composing=false);$('answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.isComposing||e.keyCode===229))e.preventDefault();});
// 두벌식 화면 자판: 입력한 자모를 표준 한글 음절로 조합합니다.
const L=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], V=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], T=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const cv={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ'}, ct={'ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
function splitLast(ch){const n=ch?.charCodeAt(0)-44032;if(n>=0&&n<11172)return [L[Math.floor(n/588)],V[Math.floor(n%588/28)],T[n%28]];return null;}
function syll(l,v,t=''){return String.fromCharCode(44032+(L.indexOf(l)*21+V.indexOf(v))*28+T.indexOf(t));}
function reverse(map,value){return Object.keys(map).find(k=>map[k]===value);}
function hangul(text,c){let last=text.slice(-1),head=text.slice(0,-1),s=splitLast(last);if(V.includes(c)){if(L.includes(last))return head+syll(last,c);if(s){let [l,v,t]=s;if(t){const pair=reverse(ct,t);return head+syll(l,v,pair?pair[0]:'')+syll(pair?pair[1]:t,c);}if(cv[v+c])return head+syll(l,cv[v+c]);}}else if(L.includes(c)&&s){let [l,v,t]=s;if(!t&&T.includes(c))return head+syll(l,v,c);if(ct[t+c])return head+syll(l,v,ct[t+c]);}return text+c;}
function erase(text){const s=splitLast(text.slice(-1));if(mode!=='el-ko'||!s)return text.slice(0,-1);let [l,v,t]=s;const head=text.slice(0,-1);if(t)return head+syll(l,v,reverse(ct,t)?.[0]||'');if(reverse(cv,v))return head+syll(l,reverse(cv,v)[0]);return head+l;}
function keyAction(k){if(locked||!active||document.hidden)return;if(k==='확인'){judge();return;}if(k==='Shift'){shifted=!shifted;renderKeyboard();return;}if(k==='악센트'){tense=!tense;renderKeyboard();return;}const a=$('answer'),i=a.selectionStart??a.value.length,j=a.selectionEnd??i;let left=a.value.slice(0,i),right=a.value.slice(j);if(k==='⌫'){if(i===j)left=erase(left);}else if(k==='띄어쓰기')left+=' ';else if(mode==='el-ko')left=hangul(left,k);else{if(tense&&/[αεηιουωΑΕΗΙΟΥΩ]/.test(k)){k=(k+'\u0301').normalize('NFC');tense=false;renderKeyboard();}left+=k;}a.value=left+right;a.focus({preventScroll:true});a.setSelectionRange(left.length,left.length);if(shifted&&k!=='⌫'){shifted=false;renderKeyboard();}}
function renderKeyboard(){const greek=['ςερτυθιοπ','ασδφγηξκλ','ζχψωβνμ'];const korean=shifted?['ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ']:['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ'];let rows=(mode==='ko-el'?greek:korean).map(r=>[...r].map(c=>mode==='ko-el'&&shifted?c.toUpperCase():c));rows[0].push('⌫');rows[2].unshift('Shift');rows.push(mode==='ko-el'?['악센트','띄어쓰기','확인']:['띄어쓰기','확인']);$('keyboard').replaceChildren(...rows.map(row=>{const div=document.createElement('div');div.className='key-row';row.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='key'+(k==='띄어쓰기'?' space':k.length>1?' wide':'');b.textContent=k;b.setAttribute('aria-label',k==='⌫'?'지우기':k==='Shift'?'Shift 전환':k);if(k==='Shift')b.setAttribute('aria-pressed',String(shifted));if(k==='악센트')b.setAttribute('aria-pressed',String(tense));b.addEventListener('pointerdown',e=>e.preventDefault());b.onclick=()=>keyAction(k);div.append(b);});return div;}));}
reset();
