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
const translations={"language": ["안내 언어", "Γλώσσα διεπαφής"], "title": ["그리스 단어<br>받아쓰기", "Υπαγόρευση ελληνικών λέξεων"], "intro": ["하루 한 단어, 그리스어에 한 걸음 더.<br>150개의 일상 단어에 도전해 보세요!", "Μία λέξη την ημέρα, ένα βήμα πιο κοντά στα ελληνικά.<br>Δοκιμάστε τις γνώσεις σας σε 150 καθημερινές λέξεις!"], "start": ["시작하기", "Έναρξη"], "learn": ["단어 학습하기", "Μελέτη λέξεων"], "mode": ["게임 방식 선택", "Επιλογή τρόπου παιχνιδιού"], "choose": ["어떤 언어로 답할까요?", "Σε ποια γλώσσα θέλετε να απαντήσετε;"], "koEl": ["한국어 제시-그리스어 받아쓰기", "Κορεατικά → Ελληνικά"], "elKo": ["그리스어 제시-한국어 받아쓰기", "Ελληνικά → Κορεατικά"], "back": ["돌아가기", "Επιστροφή"], "studyCount": ["ΕΛΛΗΝΙΚΑ · 150 단어", "ΕΛΛΗΝΙΚΑ · 150 ΛΕΞΕΙΣ"], "studyIntro": ["그리스어 또는 한국어 단어를 각각 클릭하면 해당 언어의 발음을 들을 수 있습니다.", "Πατήστε μια ελληνική ή κορεατική λέξη για να ακούσετε την προφορά της."], "score": ["정답", "Σωστές απαντήσεις"], "lives": ["남은 기회", "Προσπάθειες που απομένουν"], "submit": ["확인", "Έλεγχος"], "restart": ["처음부터", "Από την αρχή"], "answer": ["정답 입력", "Εισαγωγή απάντησης"], "placeholder": ["정답을 입력하세요", "Γράψτε την απάντηση"], "timer": ["남은 시간", "Χρόνος που απομένει"], "keyboard": ["화면 키보드", "Πληκτρολόγιο οθόνης"], "wordList": ["150개 단어 학습 목록", "Λίστα 150 λέξεων"], "correct": ["정답입니다!", "Σωστά!"], "wrong": ["오답입니다.", "Λάθος."], "timeout": ["시간 초과!", "Ο χρόνος τελείωσε!"], "solution": ["정답:", "Σωστή απάντηση:"], "win": ["축하합니다 전부 맞추셨습니다", "Συγχαρητήρια! Απαντήσατε σωστά σε όλες τις λέξεις!"], "lose": ["오답 횟수를 모두 소진하셨습니다.", "Εξαντλήσατε όλες τις προσπάθειές σας."], "winDetail": ["150개의 단어를 모두 완성했습니다!", "Ολοκληρώσατε και τις 150 λέξεις!"], "loseDetail": ["다시 도전하여 더 많은 단어를 맞혀 보세요.", "Δοκιμάστε ξανά για περισσότερες σωστές απαντήσεις."], "hintEl": ["화면 키보드 또는 실제 그리스어 키보드를 사용하세요. 악센트와 대소문자는 구분하지 않습니다.", "Χρησιμοποιήστε το ελληνικό πληκτρολόγιο. Οι τόνοι και τα κεφαλαία δεν επηρεάζουν την αξιολόγηση."], "hintKo": ["화면 두벌식 자판 또는 실제 한글 키보드를 사용하세요. Enter로 제출할 수 있습니다.", "Χρησιμοποιήστε το κορεατικό πληκτρολόγιο. Πατήστε Enter για υποβολή."], "voiceYes": ["그리스어 발음 재생 가능", "Η ελληνική προφορά είναι διαθέσιμη."], "voiceNo": ["그리스어 음성이 없거나 아직 로딩 중입니다. 기기의 그리스어 음성 설정을 확인해 주세요.", "Η ελληνική φωνή δεν είναι διαθέσιμη ή φορτώνεται. Ελέγξτε τις ρυθμίσεις φωνής της συσκευής."], "voiceError": ["발음 재생 실패: 브라우저 또는 기기 음성 설정을 확인해 주세요.", "Αποτυχία αναπαραγωγής. Ελέγξτε τις ρυθμίσεις φωνής."], "playing": ["재생 중: ", "Αναπαραγωγή: "], "listen": ["발음 듣기", "Ακούστε την προφορά"], "delete": ["지우기", "Διαγραφή"], "shift": ["Shift 전환", "Εναλλαγή Shift"], "accent": ["악센트", "Τόνος"], "space": ["띄어쓰기", "Διάστημα"], "음식": ["음식", "Φαγητό"], "음료와 식재료": ["음료와 식재료", "Ποτά και υλικά"], "생활용품": ["생활용품", "Αντικείμενα καθημερινής χρήσης"], "옷과 신체": ["옷과 신체", "Ρούχα και σώμα"], "전공과 학문": ["전공과 학문", "Σπουδές και επιστήμες"], "나라": ["나라", "Χώρες"], "장소와 교통": ["장소와 교통", "Μέρη και μεταφορές"], "자연과 날씨": ["자연과 날씨", "Φύση και καιρός"], "사람과 동물": ["사람과 동물", "Άνθρωποι και ζώα"], "시간과 일상": ["시간과 일상", "Χρόνος και καθημερινότητα"]};
Object.assign(translations, {
 voiceBoth:['그리스어 및 한국어 발음 재생 가능','Η ελληνική και η κορεατική προφορά είναι διαθέσιμες.'],
 voiceOnlyEl:['그리스어 재생 가능 · 한국어 음성 미지원 또는 로딩 중','Ελληνική φωνή διαθέσιμη · Κορεατική φωνή μη διαθέσιμη ή υπό φόρτωση.'],
 voiceOnlyKo:['한국어 재생 가능 · 그리스어 음성 미지원 또는 로딩 중','Κορεατική φωνή διαθέσιμη · Ελληνική φωνή μη διαθέσιμη ή υπό φόρτωση.'],
 voiceNeither:['지원되는 음성이 없거나 로딩 중입니다. 기기의 음성 설정을 확인해 주세요.','Δεν υπάρχουν διαθέσιμες φωνές ή φορτώνονται. Ελέγξτε τις ρυθμίσεις φωνής.'],
 missingEl:['그리스어 음성을 사용할 수 없습니다. 기기의 음성 설정을 확인해 주세요.','Η ελληνική φωνή δεν είναι διαθέσιμη. Ελέγξτε τις ρυθμίσεις φωνής.'],
 missingKo:['한국어 음성을 사용할 수 없습니다. 기기의 음성 설정을 확인해 주세요.','Η κορεατική φωνή δεν είναι διαθέσιμη. Ελέγξτε τις ρυθμίσεις φωνής.'],
 listenEl:['그리스어 발음 듣기','Ακούστε την ελληνική προφορά'],
 listenKo:['한국어 발음 듣기','Ακούστε την κορεατική προφορά']
});
let uiLang="ko", feedbackState=null, endWin=false, voiceState="", voiceWord="";
const tr=k=>translations[k]?.[uiLang==="el"?1:0]??k;
const screens=['home','mode','game','end','study'];
let mode='', queue=[], score=0, lives=5, current=null, timerId=null, nextId=null, remaining=30000, deadline=0, active=false, locked=false, composing=false, shifted=false, tense=false;
function show(id){if(id!=='study'&&'speechSynthesis' in window){++speechRun;window.speechSynthesis.cancel();}screens.forEach(s=>$(s).hidden=s!==id);}
function clearClock(){if(timerId!==null)clearInterval(timerId);timerId=null;}
function stopAll(){clearClock();if(nextId!==null)clearTimeout(nextId);nextId=null;active=false;}
function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function reset(){stopAll();score=0;lives=5;queue=[];current=null;locked=false;composing=false;show('home');}
function hud(){ $('score').textContent=`${score}/${words.length}`;$('hearts').innerHTML=Array.from({length:5},(_,i)=>`<span class="heart ${i>=lives?'lost':''}">♥</span>`).join('');$('hearts').setAttribute('aria-label',`${tr("lives")}: ${lives}`);}
function start(m){stopAll();mode=m;score=0;lives=5;queue=shuffle(words);shifted=false;tense=false;show('game');hud();renderKeyboard();updateModeUI();nextQuestion();}
function nextQuestion(){nextId=null;clearClock();if(score===words.length){finish(true);return;}if(!queue.length){finish(false);return;}current=queue.shift();locked=false;composing=false;remaining=30000;$('category').textContent=tr(current.category);updatePrompt();feedbackState=null;$('feedback').textContent='';$('answer').value='';$('answer').disabled=false;$('submit').disabled=false;$('timer').hidden=true;$('answer').focus({preventScroll:true});active=true;if(!document.hidden)resumeClock();}
function displayTime(){const s=Math.max(0,Math.ceil(remaining/1000));$('timer').hidden=s>10;$('timer').textContent=uiLang==="el"?`${s} δ.`:`${s}초`;}
function tick(){if(!active||locked||document.hidden)return;remaining=Math.max(0,deadline-performance.now());displayTime();if(remaining<=0)judge(true);}
function resumeClock(){clearClock();if(!active||locked||document.hidden)return;deadline=performance.now()+remaining;displayTime();timerId=setInterval(tick,100);}
document.addEventListener('visibilitychange',()=>{if(!active||locked)return;if(document.hidden){if(timerId!==null)remaining=Math.max(0,deadline-performance.now());clearClock();}else resumeClock();});
function norm(s){return s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ς/g,'σ').replace(/\s+/g,'').normalize('NFC');}
function judge(timeout=false){if(!active||locked||document.hidden||(!timeout&&composing))return;if(!timeout&&deadline<=performance.now())timeout=true;const value=$('answer').value;if(!timeout&&!value.trim())return;locked=true;active=false;clearClock();$('answer').disabled=true;$('submit').disabled=true;const correct=!timeout&&(mode==='ko-el'?norm(value)===norm(current.el):current.ko.some(k=>norm(k)===norm(value)));if(correct){score++;feedbackState={correct:true};renderFeedback();}else{lives--;queue.push(current);feedbackState={correct:false,timeout,answer:mode==='ko-el'?current.el:current.ko[0]};renderFeedback();}hud();if(!correct){const h=$('hearts').children[lives];if(h){h.classList.add('pop');}}nextId=setTimeout(()=>{nextId=null;if(lives<=0)finish(false);else if(score===words.length)finish(true);else nextQuestion();},correct?450:1200);}
function finish(win){stopAll();show('end');$('end-icon').textContent=win?'★':'♡';endWin=win;renderEnd();$('final-score').textContent=`${score}/${words.length}`;}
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
function renderKeyboard(){const greek=['ςερτυθιοπ','ασδφγηξκλ','ζχψωβνμ'];const korean=shifted?['ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ']:['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','ㅋㅌㅊㅍㅠㅜㅡ'];let rows=(mode==='ko-el'?greek:korean).map(r=>[...r].map(c=>mode==='ko-el'&&shifted?c.toUpperCase():c));rows[0].push('⌫');rows[2].unshift('Shift');rows.push(mode==='ko-el'?['악센트','띄어쓰기','확인']:['띄어쓰기','확인']);$('keyboard').replaceChildren(...rows.map(row=>{const div=document.createElement('div');div.className='key-row';row.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='key'+(k==='띄어쓰기'?' space':k.length>1?' wide':'');b.textContent=tr(({ '악센트':'accent','띄어쓰기':'space','확인':'submit'})[k]||k);b.setAttribute('aria-label',k==='⌫'?tr('delete'):k==='Shift'?tr('shift'):b.textContent);if(k==='Shift')b.setAttribute('aria-pressed',String(shifted));if(k==='악센트')b.setAttribute('aria-pressed',String(tense));b.addEventListener('pointerdown',e=>e.preventDefault());b.onclick=()=>keyAction(k);div.append(b);});return div;}));}
function updatePrompt(){if(!current)return;$('question').textContent=mode==='ko-el'?current.ko[0]:current.el;$('question').lang=mode==='ko-el'?'ko':'el';$('answer').lang=mode==='ko-el'?'el':'ko';}
function updateModeUI(){$('hint').textContent=tr(mode==='ko-el'?'hintEl':'hintKo');}
function renderFeedback(){const f=feedbackState;$('feedback').textContent=!f?'':f.correct?tr('correct'):`${tr(f.timeout?'timeout':'wrong')} ${tr('solution')} ${f.answer}`;}
function renderEnd(){$('end-title').textContent=tr(endWin?'win':'lose');$('end-detail').textContent=tr(endWin?'winDetail':'loseDetail');}
function renderVoice(){ $('voice-status').textContent=voiceState==='playing'?tr('playing')+voiceWord:tr(voiceState); }
function setUILanguage(lang){uiLang=lang;document.documentElement.lang=lang;document.title=tr('title').replace(/<br>/g,' ');document.querySelectorAll('[data-i18n]').forEach(e=>e.innerHTML=tr(e.dataset.i18n));$('ui-ko').setAttribute('aria-pressed',String(lang==='ko'));$('ui-el').setAttribute('aria-pressed',String(lang==='el'));$('ui-language').setAttribute('aria-label',tr('language'));for(const [id,key] of Object.entries({answer:'answer',timer:'timer',keyboard:'keyboard','word-list':'wordList'}))$(id).setAttribute('aria-label',tr(key));$('answer').placeholder=tr('placeholder');hud();if(current)$('category').textContent=tr(current.category);renderFeedback();renderEnd();updateModeUI();if(mode)renderKeyboard();if(active){if(timerId!==null)remaining=Math.max(0,deadline-performance.now());displayTime();}const scroll=$('word-list').scrollTop;buildStudy();$('word-list').scrollTop=scroll;renderVoice();}
$('ui-ko').onclick=()=>setUILanguage('ko');$('ui-el').onclick=()=>setUILanguage('el');
const synth='speechSynthesis' in window?window.speechSynthesis:null;
function findVoice(lang){return synth?.getVoices().filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===lang).sort((a,b)=>Number(b.localService)-Number(a.localService))[0];}
function voiceStatus(){if(!$('study').hidden){const el=!!findVoice('el'),ko=!!findVoice('ko');voiceState=el&&ko?'voiceBoth':el?'voiceOnlyEl':ko?'voiceOnlyKo':'voiceNeither';renderVoice();}}
let speechRun=0;
function speak(word,lang){const run=++speechRun;const voice=findVoice(lang);if(synth)synth.cancel();if(!synth||!voice){voiceState=lang==='el'?'missingEl':'missingKo';renderVoice();return;}const u=new SpeechSynthesisUtterance(word);u.voice=voice;u.lang=lang==='el'?'el-GR':'ko-KR';u.rate=.85;voiceState='playing';voiceWord=word;renderVoice();u.onend=()=>{if(run===speechRun)voiceStatus();};u.onerror=()=>{if(run===speechRun&&!$('study').hidden){voiceState='voiceError';renderVoice();}};synth.speak(u);}
function buildStudy(){const list=$('word-list');list.replaceChildren();let previous='';words.forEach((w,i)=>{if(w.category!==previous){const h=document.createElement('h3');h.textContent=tr(w.category);list.append(h);previous=w.category;}const row=document.createElement('div');row.className='word-row';const n=document.createElement('span');n.className='word-number';n.textContent=i+1;row.append(n);for(const [lang,word,spoken] of [['el',w.el,w.el],['ko',w.ko.join(' / '),w.ko.join(', ')]]){const b=document.createElement('button');b.type='button';b.className='word-audio '+lang;b.lang=lang;const label=document.createElement(lang==='el'?'strong':'span');label.textContent=word;const audio=document.createElement('span');audio.textContent='🔊';audio.className='audio-symbol';audio.setAttribute('aria-hidden','true');b.append(label,audio);b.setAttribute('aria-label',tr(lang==='el'?'listenEl':'listenKo')+': '+word);b.title=tr(lang==='el'?'listenEl':'listenKo');b.onclick=()=>speak(spoken,lang);row.append(b);}list.append(row);});}
buildStudy();if(synth)synth.addEventListener('voiceschanged',voiceStatus);$('learn').onclick=()=>{show('study');$('word-list').scrollTop=0;voiceStatus();};$('study-back').onclick=reset;
reset();
setUILanguage("ko");
