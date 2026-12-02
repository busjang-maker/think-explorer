/* ============================================================
   생각탐험대 v4 · 새싹(초1·2) 사고력 뱅크 — 60문항
   기본 20 · 탄탄 20 · 도전 20 / 100% 오리지널 창작
   ============================================================ */
(function(){
window.TE_BANKS = window.TE_BANKS || {};
window.TE_BANKS['g12-think'] = {
  key:'g12-think', track:'g12', axis:'think', grade:'초1·2', stage:'새싹',
  title:'새싹 사고력',
  items:[

  /* ================= 기본 10 ================= */
  {
    id:'g12-think-b01', axis:'think', diff:'basic', type:'choice', kind:'까닭 찾기',
    title:'양말이 젖은 까닭은?', scene:'weather',
    story:'비가 그친 뒤 운동장에 물웅덩이가 생겼어요.\n재윤이는 우산을 들고도 물웅덩이를 콩콩 밟으며 걸었어요.\n집에 돌아오니 양말이 흠뻑 젖어 있었어요.\n우산은 계속 펴고 있었어요.',
    prompt:'재윤이의 양말이 젖은 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'우산이 작아서'},
      {t:'물웅덩이를 밟아서'},
      {t:'비가 다시 와서'}
    ],
    answer:1,
    hint:'우산은 계속 펴고 있었어. 그런데 발은 어디를 지났을까?',
    explain:[
      { t:'1단계 · 사실 확인', d:'우산은 펴고 있었고, 물웅덩이를 콩콩 밟았어요.',
        viz:{type:'check', rows:[{t:'우산을 폄 → 머리는 안 젖음', ok:true},{t:'웅덩이를 밟음 → 발이 젖음', ok:true}]} },
      { t:'2단계 · 까닭과 결과', d:'발이 물을 밟으면 양말이 젖어요.',
        viz:{type:'flow', nodes:['웅덩이를 밟음','물이 스며듦','양말이 젖음']} },
      { t:'3단계 · 확인', d:'비가 다시 왔다는 말은 없어요.',
        viz:{type:'check', rows:[{t:'웅덩이를 밟아서', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b02', axis:'think', diff:'basic', type:'choice', kind:'비교하기',
    title:'누가 더 많이 갔을까?', scene:'park',
    story:'가온이는 10분 동안 자전거로 운동장을 2바퀴 돌았어요.\n하람이는 같은 10분 동안 3바퀴를 돌았어요.\n두 사람은 같은 곳에서 출발했어요.',
    prompt:'같은 시간 동안 더 많이 간 사람은?',
    options:[
      {t:'가온이'}, {t:'하람이'}, {t:'두 사람이 같다'}
    ],
    answer:1,
    hint:'10분 동안 몇 바퀴를 돌았는지 비교해 봐.',
    explain:[
      { t:'1단계 · 같은 것과 다른 것', d:'시간은 둘 다 10분으로 같아요. 돈 바퀴 수가 달라요.',
        viz:{type:'bar', cap:3, unit:'바퀴', rows:[{label:'가온', v:2},{label:'하람', v:3}]} },
      { t:'2단계 · 비교하기', d:'3바퀴 > 2바퀴이므로 하람이가 더 많이 갔어요.',
        viz:{type:'check', rows:[{t:'하람 3바퀴 → 더 많음', ok:true}]} },
      { t:'3단계 · 확인', d:'같은 시간에 더 많이 돈 사람이 더 멀리 간 거예요.',
        viz:{type:'flow', nodes:['같은 10분','가온 2바퀴','하람 3바퀴']} }
    ]
  },
  {
    id:'g12-think-b03', axis:'think', diff:'basic', type:'choice', kind:'같은 것끼리',
    title:'같은 것끼리 모아 봐', scene:'market',
    story:'장바구니에 사과, 당근, 배, 오이가 있어요.\n엄마는 “과일은 한 바구니, 채소는 다른 바구니에 담아 줘”라고 했어요.',
    prompt:'과일 바구니에 담아야 하는 것은?',
    options:[
      {t:'사과와 배'},
      {t:'당근과 오이'},
      {t:'사과와 당근'}
    ],
    answer:0,
    hint:'사과와 배는 달콤하고, 당근과 오이는 반찬에 넣어요.',
    explain:[
      { t:'1단계 · 특징 보기', d:'사과와 배는 나무에서 열리는 달콤한 과일이에요.',
        viz:{type:'check', rows:[{t:'사과 → 과일', ok:true},{t:'배 → 과일', ok:true}]} },
      { t:'2단계 · 채소 찾기', d:'당근과 오이는 밭에서 자라며 반찬으로 먹어요.',
        viz:{type:'check', rows:[{t:'당근 → 채소', ok:false},{t:'오이 → 채소', ok:false}]} },
      { t:'3단계 · 확인', d:'과일끼리 모으면 사과와 배예요.',
        viz:{type:'scene', id:'market', caption:'과일과 채소를 나눠 담기' } }
    ]
  },
  {
    id:'g12-think-b04', axis:'think', diff:'basic', type:'choice', kind:'규칙 찾기',
    title:'다음에는 무슨 색?', scene:'shapes',
    sceneParams:{list:[{s:'circle',color:'#B3402F',label:'빨강'},{s:'circle',color:'#4B5FB0',label:'파랑'},{s:'circle',color:'#B3402F',label:'빨강'},{s:'circle',color:'#4B5FB0',label:'파랑'},{s:'circle',color:'#B3402F',label:'빨강'}]},
    story:'구슬을 규칙대로 놓았어요.\n빨강, 파랑, 빨강, 파랑, 빨강, …',
    prompt:'다음에 올 구슬 색은?',
    options:[
      {t:'빨강'}, {t:'파랑'}, {t:'초록'}
    ],
    answer:1,
    hint:'빨강 다음에는 늘 무엇이 오는지 소리 내어 짝지어 봐. 빨강-파랑, 빨강-파랑…',
    explain:[
      { t:'1단계 · 짝 찾기', d:'빨강-파랑이 한 짝으로 계속 반복돼요.',
        viz:{type:'flow', nodes:['빨강','파랑','빨강','파랑','빨강']} },
      { t:'2단계 · 다음 차례', d:'마지막이 빨강이니 다음은 짝의 두 번째인 파랑이에요.',
        viz:{type:'shapes', list:[{s:'circle',color:'#B3402F',label:'빨강'},{s:'circle',color:'#4B5FB0',label:'파랑'},{s:'circle',color:'#B3402F',label:'빨강'},{s:'circle',color:'#4B5FB0',label:'다음?'}]} },
      { t:'3단계 · 확인', d:'규칙을 찾으면 아무리 길어도 다음을 알 수 있어요.',
        viz:{type:'check', rows:[{t:'빨강 다음은 파랑', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b05', axis:'think', diff:'basic', type:'choice', kind:'반대말',
    title:'반대되는 낱말 찾기', scene:'stationery',
    story:'운동장은 아주 넓어요.\n교실 문은 좁아서 한 사람만 지나갈 수 있어요.',
    prompt:'“넓다”의 반대말은?',
    options:[
      {t:'좁다'}, {t:'길다'}, {t:'가볍다'}
    ],
    answer:0,
    hint:'문이 한 사람만 지나갈 수 있을 만큼 작은 모습을 무엇이라고 할까?',
    explain:[
      { t:'1단계 · 뜻 비교', d:'넓다는 가로로 많은 것이 들어가는 모습이에요.',
        viz:{type:'check', rows:[{t:'운동장 → 넓다', ok:true},{t:'문 → 좁다', ok:true}]} },
      { t:'2단계 · 반대말 짝', d:'넓다 ↔ 좁다는 한 쌍이에요.',
        viz:{type:'flow', nodes:['넓다','↔','좁다']} },
      { t:'3단계 · 확인', d:'길다와 가볍다는 다른 뜻의 반대말이에요.',
        viz:{type:'check', rows:[{t:'넓다의 반대 → 좁다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b06', axis:'think', diff:'basic', type:'choice', kind:'필요한 것',
    title:'소풍 가방에 꼭 필요한 것', scene:'park',
    story:'내일 소풍을 가요.\n날씨 예보에 “오후에 비가 올 수 있어요”라고 나왔어요.\n친구는 “우산은 무거우니까 두고 가자”라고 했어요.',
    prompt:'예보를 보고 가방에 꼭 챙겨야 하는 것은?',
    options:[
      {t:'우산'}, {t:'수영복'}, {t:'겨울 장갑'}
    ],
    answer:0,
    hint:'오후에 비가 올 수 있다고 했어. 비를 막아 주는 물건은 무엇일까?',
    explain:[
      { t:'1단계 · 예보 읽기', d:'오후에 비가 올 수 있다는 정보가 있어요.',
        viz:{type:'check', rows:[{t:'비 예보 → 비를 막을 준비', ok:true}]} },
      { t:'2단계 · 물건 고르기', d:'우산은 비를 막아 줘요. 수영복이나 장갑은 오늘 필요하지 않아요.',
        viz:{type:'check', rows:[{t:'우산 → 필요', ok:true},{t:'수영복 → 필요 없음', ok:false}]} },
      { t:'3단계 · 확인', d:'정보를 보고 미리 준비하는 것이 문제해결의 시작이에요.',
        viz:{type:'flow', nodes:['예보 확인','우산 챙김','젖지 않음']} }
    ]
  },
  {
    id:'g12-think-b07', axis:'think', diff:'basic', type:'choice', kind:'수 세기',
    title:'사과는 모두 몇 개?', scene:'kitchen',
    story:'접시가 3개 있어요.\n접시마다 사과가 2개씩 놓여 있어요.',
    prompt:'사과는 모두 몇 개일까?',
    options:[
      {t:'5개'}, {t:'6개'}, {t:'8개'}
    ],
    answer:1,
    hint:'2개씩 3번 더해 봐. 2 + 2 + 2.',
    explain:[
      { t:'1단계 · 접시마다 세기', d:'한 접시에 2개, 또 2개, 또 2개예요.',
        viz:{type:'flow', nodes:['2개','2개','2개']} },
      { t:'2단계 · 더하기', d:'2 + 2 + 2 = 6이에요.',
        viz:{type:'bar', cap:3, unit:'개', rows:[{label:'첫 접시', v:2},{label:'둘째', v:2},{label:'셋째', v:2}]} },
      { t:'3단계 · 확인', d:'2개씩 3접시는 6개예요.',
        viz:{type:'check', rows:[{t:'2 × 3 = 6', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b08', axis:'think', diff:'basic', type:'choice', kind:'무게 비교',
    title:'가장 무거운 것은?', scene:'market',
    story:'가방 안에 깃털, 동화책, 수박이 들어 있어요.\n가방을 들어 보니 아주 무거웠어요.\n수박은 두 손으로 겨우 들 수 있었어요.',
    prompt:'가장 무거운 것은?',
    options:[
      {t:'깃털'}, {t:'동화책'}, {t:'수박'}
    ],
    answer:2,
    hint:'두 손으로 겨우 들 수 있었다는 말을 보고 생각해 봐.',
    explain:[
      { t:'1단계 · 크기와 무게', d:'수박은 크고 물기가 많아 무거워요. 깃털은 아주 가벼워요.',
        viz:{type:'check', rows:[{t:'수박 → 두 손으로 겨우', ok:true},{t:'깃털 → 아주 가벼움', ok:true}]} },
      { t:'2단계 · 순서 매기기', d:'깃털 < 동화책 < 수박 순서로 무거워요.',
        viz:{type:'bar', cap:5, unit:'', rows:[{label:'깃털', v:1},{label:'동화책', v:2},{label:'수박', v:5}]} },
      { t:'3단계 · 확인', d:'가장 무거운 것은 수박이에요.',
        viz:{type:'check', rows:[{t:'수박이 가장 무겁다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b09', axis:'think', diff:'basic', type:'choice', kind:'자라면',
    title:'씨앗을 심으면 어떻게 될까?', scene:'farm',
    story:'작은 씨앗을 화분 흙에 심고 물을 주었어요.\n며칠 뒤 흙 위로 작은 싹이 나왔어요.\n창가에서 햇빛을 받으며 자랐어요.',
    prompt:'이 씨앗이 계속 자라면 무엇이 될까?',
    options:[
      {t:'돌이 된다'}, {t:'식물이 된다'}, {t:'구름이 된다'}
    ],
    answer:1,
    hint:'싹이 나고 햇빛을 받으며 자라는 것은 무엇의 모습일까?',
    explain:[
      { t:'1단계 · 지금까지의 변화', d:'씨앗 → 싹 → 잎이 자라는 중이에요.',
        viz:{type:'flow', nodes:['씨앗','싹','잎','식물']} },
      { t:'2단계 · 필요한 것', d:'흙, 물, 햇빛을 받으며 자라요. 식물이 자라는 모습이에요.',
        viz:{type:'check', rows:[{t:'물과 햇빛 → 식물이 자람', ok:true}]} },
      { t:'3단계 · 확인', d:'돌이나 구름은 씨앗에서 나오지 않아요.',
        viz:{type:'check', rows:[{t:'식물이 된다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b10', axis:'think', diff:'basic', type:'choice', kind:'까닭 찾기',
    title:'그림자는 왜 생길까?', scene:'playground',
    story:'햇빛이 환한 날 운동장에 서 있었어요.\n발밑에 내 그림자가 생겼어요.\n구름이 해를 가리자 그림자가 사라졌어요.',
    prompt:'그림자가 생기는 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'내 몸이 햇빛을 막아서'},
      {t:'바람이 불어서'},
      {t:'땅이 젖어서'}
    ],
    answer:0,
    hint:'구름이 해를 가리자 그림자가 사라졌어. 빛과 그림자의 관계를 생각해 봐.',
    explain:[
      { t:'1단계 · 빛과 그림자', d:'빛이 내 몸에 닿으면 몸 뒤쪽은 빛이 지나가지 못해 어두워져요.',
        viz:{type:'check', rows:[{t:'햇빛이 있음 → 그림자 있음', ok:true},{t:'구름이 해를 가림 → 그림자 사라짐', ok:true}]} },
      { t:'2단계 · 까닭 정리', d:'그림자는 빛을 막는 물체가 있을 때 생겨요.',
        viz:{type:'flow', nodes:['햇빛','내 몸이 막음','그림자']} },
      { t:'3단계 · 확인', d:'바람이나 젖은 땅은 그림자와 상관없어요.',
        viz:{type:'check', rows:[{t:'몸이 빛을 막아서', ok:true}]} }
    ]
  },

  /* ================= 탄탄 10 ================= */
  {
    id:'g12-think-s01', axis:'think', diff:'solid', type:'choice', kind:'까닭 두 가지',
    title:'잎이 시든 까닭은?', scene:'classroom',
    story:'방학 동안 교실 화분을 돌보지 못했어요.\n화분은 창가에서 햇빛을 받았지만 흙이 갈라져 있었어요.\n잎은 노랗게 말라 있었어요.\n물을 준 뒤 며칠 만에 새 잎이 났어요.',
    prompt:'잎이 시든 가장 큰 까닭은?',
    options:[
      {t:'물을 주지 못해서'},
      {t:'햇빛을 너무 많이 받아서'},
      {t:'화분이 너무 커서'},
      {t:'창문이 닫혀 있어서'}
    ],
    answer:0,
    hint:'물을 준 뒤 새 잎이 났다는 마지막 문장이 힌트야.',
    explain:[
      { t:'1단계 · 상태 보기', d:'흙이 갈라져 있었고 잎이 말라 있었어요.',
        viz:{type:'check', rows:[{t:'흙이 갈라짐 → 물 부족', ok:true},{t:'햇빛은 받음 → 빛 부족 아님', ok:false}]} },
      { t:'2단계 · 결과로 확인', d:'물을 준 뒤 새 잎이 났어요. 물이 필요했다는 증거예요.',
        viz:{type:'flow', nodes:['물 부족','잎이 마름','물을 줌','새 잎']} },
      { t:'3단계 · 확인', d:'가장 큰 까닭은 물을 주지 못한 것이에요.',
        viz:{type:'check', rows:[{t:'물 부족 → 잎이 시듦', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s02', axis:'think', diff:'solid', type:'choice', kind:'조건 바꾸기',
    title:'비가 오면 계획을 어떻게 바꿀까?', scene:'weather',
    story:'토요일에 공원에서 보물찾기를 하기로 했어요.\n준비물은 종이쪽지와 간식이에요.\n그런데 아침에 비가 내렸어요.\n공원 바닥은 젖어 있고 바람도 불어요.',
    prompt:'계획을 바꾸는 방법으로 가장 알맞은 것은?',
    options:[
      {t:'공원에서 그대로 한다.'},
      {t:'집 안에서 보물찾기로 바꾼다.'},
      {t:'비가 그칠 때까지 아무것도 하지 않는다.'},
      {t:'간식을 모두 버린다.'}
    ],
    answer:1,
    hint:'하고 싶은 일(보물찾기)은 지키면서 장소만 바꿀 수 있을까?',
    explain:[
      { t:'1단계 · 바뀐 조건', d:'비, 젖은 바닥, 바람 때문에 야외 활동이 어려워요.',
        viz:{type:'check', rows:[{t:'비 → 종이쪽지가 젖음', ok:true},{t:'바람 → 쪽지가 날림', ok:true}]} },
      { t:'2단계 · 지킬 것과 바꿀 것', d:'보물찾기라는 목표는 지키고 장소만 집 안으로 바꿔요.',
        viz:{type:'flow', nodes:['목표 유지','장소 변경','집 안 보물찾기']} },
      { t:'3단계 · 확인', d:'아무것도 하지 않는 것보다 목표를 살리는 방법이 좋아요.',
        viz:{type:'check', rows:[{t:'집 안으로 바꾸기', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s03', axis:'think', diff:'solid', type:'choice', kind:'관점 바꾸기',
    title:'개미의 눈으로 보면?', scene:'forest',
    story:'나는 공원 벤치에 앉아 개미를 보았어요.\n개미에게 풀잎은 나무처럼 커 보였어요.\n작은 돌은 산처럼 보였어요.\n물웅덩이는 바다처럼 넓게 느껴졌어요.',
    prompt:'개미의 입장에서 본 세상으로 가장 알맞은 것은?',
    options:[
      {t:'모든 것이 아주 작게 보인다.'},
      {t:'작은 것도 아주 크게 보인다.'},
      {t:'아무것도 보이지 않는다.'}
    ],
    answer:1,
    hint:'풀잎이 나무처럼, 돌이 산처럼 보인다고 했어.',
    explain:[
      { t:'1단계 · 크기 비교', d:'개미는 몸이 작아서 사물이 상대적으로 크게 보여요.',
        viz:{type:'check', rows:[{t:'풀잎 → 나무처럼', ok:true},{t:'돌 → 산처럼', ok:true}]} },
      { t:'2단계 · 관점 바꾸기', d:'같은 세상도 누가 보느냐에 따라 다르게 보여요.',
        viz:{type:'flow', nodes:['내 눈','개미의 눈','다른 크기']} },
      { t:'3단계 · 확인', d:'개미에게는 작은 것이 크게 보여요.',
        viz:{type:'check', rows:[{t:'작은 것도 크게 보인다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s04', axis:'think', diff:'solid', type:'choice', kind:'규칙 찾기',
    title:'도형이 늘어나는 규칙', scene:'shapes',
    sceneParams:{groups:[[{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}]],glabels:['1칸','2칸','3칸','4칸']},
    story:'첫째 칸에 동그라미 1개, 둘째 칸에 2개, 셋째 칸에 3개를 놓았어요.\n넷째 칸에는 4개를 놓았어요.',
    prompt:'다섯째 칸에는 동그라미를 몇 개 놓아야 할까?',
    options:[
      {t:'4개'}, {t:'5개'}, {t:'6개'}
    ],
    answer:1,
    hint:'칸 번호와 동그라미 수가 어떻게 같은지 봐. 첫째 1개, 둘째 2개…',
    explain:[
      { t:'1단계 · 표로 정리', d:'1칸=1개, 2칸=2개, 3칸=3개, 4칸=4개예요.',
        viz:{type:'table', head:['칸','동그라미'], rows:[['1','1개'],['2','2개'],['3','3개'],['4','4개']], hi:[1,1]} },
      { t:'2단계 · 규칙 말로 하기', d:'칸 번호만큼 동그라미를 놓는 규칙이에요.',
        viz:{type:'flow', nodes:['1칸','2개','3개','4개','?']} },
      { t:'3단계 · 확인', d:'다섯째 칸은 5개예요.',
        viz:{type:'check', rows:[{t:'5칸 = 5개', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s05', axis:'think', diff:'solid', type:'choice', kind:'생활 속 규칙',
    title:'사흘마다 물을 주면?', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[1,4,7,10],caption:'물을 준 날: 1·4·7·10일'},
    story:'화분에 사흘마다 물을 주기로 했어요.\n12월 1일에 물을 주었어요.\n그다음에는 4일, 7일, 10일에 주었어요.',
    prompt:'다음에 물을 주는 날은?',
    options:[
      {t:'12일'}, {t:'13일'}, {t:'14일'}
    ],
    answer:1,
    hint:'1일, 4일, 7일, 10일… 날짜가 몇씩 커지는지 봐.',
    explain:[
      { t:'1단계 · 날짜의 규칙', d:'1 → 4 → 7 → 10은 3씩 커져요.',
        viz:{type:'calendar', month:'12월', marks:[1,4,7,10,13]} },
      { t:'2단계 · 다음 날', d:'10 + 3 = 13이에요.',
        viz:{type:'numberline', min:1, max:13, step:3, marks:[{v:1,label:'1일'},{v:4,label:'4일'},{v:7,label:'7일'},{v:10,label:'10일'},{v:13,label:'13일',color:'#C0662A'}]} },
      { t:'3단계 · 확인', d:'다음에 물을 주는 날은 13일이에요.',
        viz:{type:'check', rows:[{t:'10일 + 3일 = 13일', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s06', axis:'think', diff:'solid', type:'choice', kind:'저울 비교',
    title:'어느 쪽이 무거울까?', scene:'market',
    story:'시장에서 과일을 골랐어요.\n왼쪽 바구니에는 사과 4개를, 오른쪽 바구니에는 사과 2개와 배 1개를 담았어요.\n사과 한 개는 200g, 배 한 개는 500g이에요.',
    prompt:'어느 바구니가 더 무거울까?',
    options:[
      {t:'왼쪽 바구니'}, {t:'오른쪽 바구니'}, {t:'둘이 같다'}
    ],
    answer:1,
    hint:'사과 4개 = 200g × 4, 오른쪽 = 200g × 2 + 500g.',
    explain:[
      { t:'1단계 · 왼쪽 무게', d:'200g × 4 = 800g이에요.',
        viz:{type:'bar', cap:1200, unit:'g', rows:[{label:'왼쪽 사과', v:800}]} },
      { t:'2단계 · 오른쪽 무게', d:'200g × 2 + 500g = 900g이에요.',
        viz:{type:'bar', cap:1200, unit:'g', rows:[{label:'오른쪽 사과', v:400},{label:'배', v:500}]} },
      { t:'3단계 · 비교', d:'900g > 800g이므로 오른쪽이 더 무거워요.',
        viz:{type:'check', rows:[{t:'오른쪽 900g → 더 무거움', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s07', axis:'think', diff:'solid', type:'choice', kind:'분류 기준',
    title:'왜 이렇게 모았을까?', scene:'recycle',
    story:'한 상자에 우유팩, 종이 상자, 신문지를 모았어요.\n다른 상자에는 페트병, 유리병, 캔을 모았어요.\n세 번째 상자에는 못 쓰는 건전지를 따로 넣었어요.',
    prompt:'첫 번째 상자의 분류 기준으로 가장 알맞은 것은?',
    options:[
      {t:'종이류'}, {t:'플라스틱류'}, {t:'위험한 것'}
    ],
    answer:0,
    hint:'우유팩, 종이 상자, 신문지는 무엇으로 만들어졌을까?',
    explain:[
      { t:'1단계 · 재질 보기', d:'우유팩, 상자, 신문지는 모두 종이로 만들어졌어요.',
        viz:{type:'check', rows:[{t:'우유팩 → 종이', ok:true},{t:'신문지 → 종이', ok:true}]} },
      { t:'2단계 · 다른 상자와 비교', d:'페트병은 플라스틱, 병과 캔은 유리·금속이에요.',
        viz:{type:'flow', nodes:['종이류','플라스틱·유리·금속','건전지는 따로']} },
      { t:'3단계 · 확인', d:'첫 상자의 기준은 종이류예요.',
        viz:{type:'scene', id:'recycle', caption:'재질에 따라 나누는 분리배출' } }
    ]
  },
  {
    id:'g12-think-s08', axis:'think', diff:'solid', type:'choice', kind:'틀린 설명',
    title:'틀린 설명을 찾아라', scene:'river',
    story:'우리 동네에는 작은 강이 있어요.\n비가 많이 오면 강물이 늘어나요.\n강가에는 나무와 갈대가 자라요.\n여름에는 물놀이하는 사람도 있어요.',
    prompt:'이 글과 맞지 않는 설명은?',
    options:[
      {t:'비가 오면 강물이 늘어난다.'},
      {t:'강가에는 나무와 갈대가 자란다.'},
      {t:'강은 겨울에만 보인다.'},
      {t:'여름에 물놀이하는 사람이 있다.'}
    ],
    answer:2,
    hint:'“겨울에만”이라는 말이 글에 있는지 확인해 봐.',
    explain:[
      { t:'1단계 · 맞는 설명 확인', d:'비가 오면 늘어나고, 나무와 갈대가 자라고, 여름에 물놀이를 해요.',
        viz:{type:'check', rows:[{t:'비 → 강물이 늘어남', ok:true},{t:'여름 물놀이', ok:true}]} },
      { t:'2단계 · 틀린 설명', d:'강은 겨울에만 보인다는 말은 어디에도 없어요.',
        viz:{type:'check', rows:[{t:'겨울에만 보인다 → 없음', ok:false}]} },
      { t:'3단계 · 확인', d:'“겨울에만”처럼 범위를 좁히는 말은 조심해서 읽어야 해요.',
        viz:{type:'check', rows:[{t:'겨울에만 → 틀림', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s09', axis:'think', diff:'solid', type:'choice', kind:'결과 예상',
    title:'컵을 넘어뜨리면?', scene:'kitchen',
    story:'식탁 가장자리에 물컵이 놓여 있어요.\n동생이 팔을 크게 휘저으며 지나갔어요.\n컵이 흔들렸어요.\n식탁 아래에는 책이 펼쳐져 있어요.',
    prompt:'이때 가장 먼저 일어날 일은?',
    options:[
      {t:'컵이 넘어져 물이 쏟아진다.'},
      {t:'책이 저절로 닫힌다.'},
      {t:'창문이 열린다.'},
      {t:'의자가 커진다.'}
    ],
    answer:0,
    hint:'흔들리는 컵과 바로 아래 펼쳐진 책을 함께 생각해 봐.',
    explain:[
      { t:'1단계 · 원인', d:'팔이 컵에 닿아 컵이 흔들려요. 가장자리에 있어요.',
        viz:{type:'check', rows:[{t:'가장자리 + 흔들림 → 넘어짐', ok:true}]} },
      { t:'2단계 · 이어질 일', d:'컵이 넘어지면 물이 쏟아지고 아래 책이 젖어요.',
        viz:{type:'flow', nodes:['팔이 닿음','컵이 넘어짐','물이 쏟아짐','책이 젖음']} },
      { t:'3단계 · 확인', d:'가장 먼저 일어나는 일은 컵이 넘어지는 것이에요.',
        viz:{type:'check', rows:[{t:'컵이 넘어져 물이 쏟아진다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s10', axis:'think', diff:'solid', type:'open', kind:'질문 만들기',
    title:'궁금한 것을 질문으로', scene:'space',
    prompt:'달에 대해 더 알고 싶은 것을 질문 두 가지로 만들어 봐. “왜”, “어떻게”, “만약”으로 시작해도 좋아.',
    story:'달은 지구 둘레를 돌아요.\n달에는 공기가 없어서 소리가 잘 들리지 않아요.\n달의 표면에는 크고 작은 구덩이가 있어요.\n달은 스스로 빛을 내지 않고 햇빛을 반사해요.',
    guides:['달에는 왜 공기가 없을까?','만약 달에 공기가 있다면 소리는 어떻게 들릴까?'],
    min:10, placeholder:'예: 달에는 왜 공기가 없을까?',
    explain:[
      { t:'1단계 · 궁금한 곳 찾기', d:'글을 읽다가 “왜 그럴까?”, “만약 그렇다면?” 하고 멈춘 곳을 찾아요.',
        viz:{type:'flow', nodes:['읽기','멈춤','질문']} },
      { t:'2단계 · 질문의 모양 갖추기', d:'“왜·어떻게·만약”으로 시작하고, 예/아니오로만 끝나지 않게 만들어요.',
        viz:{type:'check', rows:[{t:'왜 그럴까? → 까닭을 묻는 좋은 질문', ok:true},{t:'그렇지? → 예/아니오로 끝나는 질문', ok:false}]} },
      { t:'3단계 · 더 깊은 질문인지 확인', d:'답이 글에 바로 있으면 확인 질문, 없으면 탐구 질문이에요. 둘 다 좋은 질문이에요.',
        viz:{type:'check', rows:[{t:'글에 답이 없음 → 탐구 질문', ok:true}]} }
    ]
  },

  /* ================= 도전 10 ================= */
  {
    id:'g12-think-c01', axis:'think', diff:'challenge', type:'choice', kind:'반례 찾기',
    title:'“날개가 있으면 다 날 수 있다”?', scene:'forest',
    story:'친구가 말했어요.\n“날개가 있는 동물은 모두 하늘을 날 수 있어.”\n나는 고개를 저었어요.\n“아니야, 날개가 있어도 못 나는 동물이 있어.”',
    prompt:'친구의 말이 틀렸다는 것을 보여 주는 예로 가장 알맞은 것은?',
    options:[
      {t:'참새'}, {t:'펭귄'}, {t:'나비'}, {t:'잠자리'}
    ],
    answer:1,
    hint:'날개는 있지만 하늘을 나는 대신 헤엄치는 동물을 찾아봐.',
    explain:[
      { t:'1단계 · 주장 확인', d:'“날개가 있으면 모두 날 수 있다”는 말은 예외가 하나라도 있으면 틀려요.',
        viz:{type:'check', rows:[{t:'모두 → 예외 없어야 함', ok:true}]} },
      { t:'2단계 · 예외 찾기', d:'펭귄은 날개가 있지만 하늘을 나지 못하고 헤엄쳐요.',
        viz:{type:'check', rows:[{t:'펭귄 → 날개 있음, 못 날음', ok:true}]} },
      { t:'3단계 · 확인', d:'이런 예를 반례라고 해요. 반례 하나로 “모두”라는 말은 틀리게 돼요.',
        viz:{type:'flow', nodes:['“모두” 주장','반례 하나','주장이 틀림']} }
    ]
  },
  {
    id:'g12-think-c02', axis:'think', diff:'challenge', type:'choice', kind:'두 조건',
    title:'빨간 것 중 가장 큰 것', scene:'shapes',
    sceneParams:{list:[{s:'circle',color:'#B3402F',r:22,label:'빨강 큰'},{s:'circle',color:'#B3402F',r:12,label:'빨강 작은'},{s:'circle',color:'#4B5FB0',r:26,label:'파랑 큰'},{s:'circle',color:'#4B5FB0',r:16,label:'파랑'},{s:'circle',color:'#4B5FB0',r:12,label:'파랑'},{s:'circle',color:'#B8882E',r:16,label:'노랑'}]},
    story:'상자에 공이 여러 개 있어요.\n빨간 공 2개, 파란 공 3개, 노란 공 1개가 있어요.\n빨간 공은 큰 것과 작은 것이 하나씩 있어요.\n파란 공 중 가장 큰 공은 빨간 큰 공보다 커요.',
    prompt:'“빨간 공 중에서 가장 큰 공”을 고르면?',
    options:[
      {t:'빨간 큰 공'},
      {t:'파란 큰 공'},
      {t:'노란 공'}
    ],
    answer:0,
    hint:'두 조건을 모두 만족해야 해. ① 빨간색 ② 그중 가장 큼.',
    explain:[
      { t:'1단계 · 조건 나누기', d:'조건은 “빨간색”과 “빨간 것 중 가장 큼”이에요.',
        viz:{type:'check', rows:[{t:'파란 큰 공 → 빨간색 아님', ok:false},{t:'빨간 큰 공 → 두 조건 만족', ok:true}]} },
      { t:'2단계 · 함정 확인', d:'파란 큰 공이 전체에서 가장 커도, 빨간 공 중에서는 아니에요.',
        viz:{type:'flow', nodes:['전체에서 가장 큰 공','빨간 공 중 가장 큰 공','다를 수 있음']} },
      { t:'3단계 · 확인', d:'빨간 공 중 가장 큰 것은 빨간 큰 공이에요.',
        viz:{type:'shapes', list:[{s:'circle',color:'#B3402F',label:'빨간 큰 공'},{s:'circle',color:'#4B5FB0',label:'파란 큰 공'}]} }
    ]
  },
  {
    id:'g12-think-c03', axis:'think', diff:'challenge', type:'choice', kind:'순서 추리',
    title:'줄을 선 순서를 맞혀 봐', scene:'bus',
    story:'버스 정류장에 세 사람이 줄을 섰어요.\n• 지호는 맨 앞이 아니에요.\n• 유나는 지호보다 뒤에 있어요.\n• 맨 뒤는 유나예요.',
    prompt:'맨 앞에 선 사람은?',
    options:[
      {t:'지호'}, {t:'유나'}, {t:'가온'}
    ],
    answer:2,
    hint:'지호도 맨 앞이 아니고, 유나는 맨 뒤야. 그러면 남는 자리는?',
    explain:[
      { t:'1단계 · 확실한 자리 정하기', d:'유나가 맨 뒤예요. 지호는 맨 앞이 아니에요.',
        viz:{type:'table', head:['자리','사람'], rows:[['맨 앞','?'],['가운데','?'],['맨 뒤','유나']], hi:[2,1]} },
      { t:'2단계 · 남은 자리', d:'가운데와 맨 앞이 남았고, 지호는 맨 앞이 아니므로 가운데예요.',
        viz:{type:'flow', nodes:['맨 뒤 유나','지호는 가운데','남은 맨 앞 가온']} },
      { t:'3단계 · 확인', d:'맨 앞은 가온이에요.',
        viz:{type:'check', rows:[{t:'가온 - 지호 - 유나', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c04', axis:'think', diff:'challenge', type:'choice', kind:'진술 추리',
    title:'누가 창문을 열었을까?', scene:'classroom',
    story:'교실 창문이 활짝 열려 있었어요.\n그 시간에 수아는 운동장에 있었어요.\n• 지민: “태오가 열었어.”\n• 태오: “나는 열지 않았어.”\n• 수아: “지민이가 열었어.”\n선생님은 “세 사람 중 한 사람만 참말을 했어”라고 하셨어요.',
    prompt:'창문을 연 사람은 누구일까?',
    options:[
      {t:'지민'}, {t:'태오'}, {t:'수아'}
    ],
    answer:1,
    hint:'수아는 운동장에 있었으니 창문을 열 수 없어. 한 사람만 참말이라는 조건에 세 경우를 넣어 봐.',
    explain:[
      { t:'1단계 · 수아는 범인이 아니다', d:'수아는 그 시간에 운동장에 있었어요. 창문을 열 수 없어요.',
        viz:{type:'check', rows:[{t:'수아 → 운동장', ok:false}]} },
      { t:'2단계 · 지민이가 범인이라면', d:'지민의 말은 거짓, 태오의 말은 참, 수아의 말은 참이에요. 참말이 두 명이라 조건에 어긋나요.',
        viz:{type:'check', rows:[{t:'지민 범인 → 참말 2명', ok:false}]} },
      { t:'3단계 · 태오가 범인이라면', d:'지민의 말은 참, 태오의 말은 거짓, 수아의 말은 거짓이에요. 참말은 지민 한 명뿐이에요.',
        viz:{type:'check', rows:[{t:'태오 범인 → 참말 1명', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c05', axis:'think', diff:'challenge', type:'choice', kind:'원인 사슬',
    title:'강물이 흐려진 까닭을 따라가면', scene:'river',
    story:'동네 강물이 흐려졌어요.\n강 위쪽에 공사장이 생겼어요.\n비가 많이 온 뒤였어요.\n공사장 흙이 빗물과 함께 강으로 흘러들었어요.',
    prompt:'강물이 흐려진 까닭을 차례대로 가장 잘 설명한 것은?',
    options:[
      {t:'비 → 공사장 흙이 쓸려 내려옴 → 강물이 흐려짐'},
      {t:'강물이 흐려짐 → 비 → 공사장 흙'},
      {t:'공사장 → 강물이 흐려짐 → 비가 옴'}
    ],
    answer:0,
    hint:'무엇이 먼저 생겼는지 생각해 봐. 비가 왔고, 흙이 쓸려 내려왔어.',
    explain:[
      { t:'1단계 · 사건 나열', d:'공사장이 생김 → 비가 많이 옴 → 흙이 빗물에 쓸려감 → 강물이 흐려짐.',
        viz:{type:'flow', nodes:['공사장','비','흙이 쓸려감','강물이 흐려짐']} },
      { t:'2단계 · 방향 확인', d:'원인은 앞에, 결과는 뒤에 와요. 강물이 흐려진 것은 결과예요.',
        viz:{type:'check', rows:[{t:'비 → 흙 → 흐려짐', ok:true},{t:'흐려짐 → 비', ok:false}]} },
      { t:'3단계 · 확인', d:'차례를 바꾸면 까닭이 아니라 결과를 먼저 말하게 돼요.',
        viz:{type:'check', rows:[{t:'비 → 흙 → 흐림', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c06', axis:'think', diff:'challenge', type:'choice', kind:'반대 경우',
    title:'“항상 그럴까?”', scene:'weather',
    story:'비가 오는 날에는 우산을 챙겼어요.\n어느 날은 우산을 챙겼는데 비가 오지 않았어요.\n또 어느 날은 비가 왔는데 우산이 없었어요.',
    prompt:'이 내용으로 알 수 있는 것으로 가장 알맞은 것은?',
    options:[
      {t:'비가 오면 항상 우산이 있다.'},
      {t:'우산을 챙겨도 비가 오지 않을 수 있다.'},
      {t:'비가 오면 우산이 반드시 없다.'},
      {t:'우산은 비가 올 때만 쓴다.'}
    ],
    answer:1,
    hint:'“항상”, “반드시” 같은 말이 이 이야기에서 참인지 확인해 봐.',
    explain:[
      { t:'1단계 · 사례 모으기', d:'비+우산, 비 없음+우산, 비+우산 없음 세 경우가 있었어요.',
        viz:{type:'table', head:['날','비','우산'], rows:[['1','옴','있음'],['2','안 옴','있음'],['3','옴','없음']]} },
      { t:'2단계 · “항상” 검사', d:'비가 와도 우산이 없었던 날이 있어 “항상 있다”는 틀려요.',
        viz:{type:'check', rows:[{t:'항상 있다 → 틀림', ok:false},{t:'우산을 챙겨도 비가 안 올 수 있음', ok:true}]} },
      { t:'3단계 · 확인', d:'한두 번의 경험으로 “항상”을 말하면 안 돼요.',
        viz:{type:'check', rows:[{t:'우산을 챙겨도 비가 안 올 수 있다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c07', axis:'think', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'답을 알 수 있을까?', scene:'library',
    story:'책상 위에 책 두 권이 있어요.\n한 권은 빨간 표지, 한 권은 파란 표지예요.\n“두 책 중 어느 책이 더 두꺼울까?”',
    prompt:'이 질문의 답을 알 수 없는 까닭은?',
    options:[
      {t:'책이 두 권뿐이라 고를 수 없어서'},
      {t:'표지 색만 알려 주고 두께는 알려 주지 않아서'},
      {t:'책상이 작아서 책을 펼 수 없어서'}
    ],
    answer:1,
    hint:'두께를 알려면 무엇을 알아야 할까? 표지 색으로 두께를 알 수 있을까?',
    explain:[
      { t:'1단계 · 가진 정보', d:'색은 알지만 페이지 수나 두께는 몰라요.',
        viz:{type:'check', rows:[{t:'표지 색 → 앎', ok:true},{t:'두께 → 모름', ok:false}]} },
      { t:'2단계 · 필요한 정보', d:'두께를 비교하려면 페이지 수나 실제 두께를 재야 해요.',
        viz:{type:'flow', nodes:['색 정보','두께 정보 없음','답을 알 수 없음']} },
      { t:'3단계 · 확인', d:'정보가 부족하면 “알 수 없다”고 말하는 것도 바른 생각이에요.',
        viz:{type:'check', rows:[{t:'정보 부족 → 알 수 없음', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c08', axis:'think', diff:'challenge', type:'choice', kind:'규칙 설명',
    title:'왜 3씩 커질까?', scene:'numberline',
    sceneParams:{min:0,max:15,step:3,marks:[{v:3},{v:6},{v:9},{v:12}],caption:'상자별 구슬 수'},
    story:'구슬을 상자에 담았어요.\n첫 상자에 3개, 둘째에 6개, 셋째에 9개, 넷째에 12개를 담았어요.\n상자마다 3개씩 늘어났어요.',
    prompt:'다섯째 상자에 담을 구슬 수와 그 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'15개 · 3씩 늘어나는 규칙 때문'},
      {t:'13개 · 1씩 늘어나는 규칙 때문'},
      {t:'18개 · 6씩 늘어나는 규칙 때문'}
    ],
    answer:0,
    hint:'12 다음에 3을 더해 봐.',
    explain:[
      { t:'1단계 · 늘어난 양', d:'3 → 6은 +3, 6 → 9는 +3, 9 → 12도 +3이에요.',
        viz:{type:'flow', nodes:['3','+3 → 6','+3 → 9','+3 → 12']} },
      { t:'2단계 · 다음 값', d:'12 + 3 = 15개예요.',
        viz:{type:'numberline', min:0, max:15, step:3, marks:[{v:3,label:'3'},{v:6,label:'6'},{v:9,label:'9'},{v:12,label:'12'},{v:15,label:'15',color:'#C0662A'}]} },
      { t:'3단계 · 확인', d:'규칙을 알면 다음 값도, 그다음 값도 알 수 있어요.',
        viz:{type:'check', rows:[{t:'15개 · +3 규칙', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c09', axis:'think', diff:'challenge', type:'choice', kind:'다른 눈으로',
    title:'새가 운동장을 본다면?', scene:'playground',
    story:'나는 운동장에 서서 앞을 보았어요.\n멀리 축구 골대와 큰 나무가 보였어요.\n새는 하늘 높이 날아 운동장을 내려다보았어요.',
    prompt:'새가 본 운동장의 모습으로 가장 알맞은 것은?',
    options:[
      {t:'골대와 나무가 위에서 내려다보이는 모습'},
      {t:'골대가 나무보다 아주 작게 보이는 모습'},
      {t:'운동장이 보이지 않는 모습'}
    ],
    answer:0,
    hint:'높은 곳에서 내려다보면 무엇이 어떻게 보일까?',
    explain:[
      { t:'1단계 · 위치가 다르면', d:'같은 운동장도 서서 보는 것과 위에서 보는 것이 달라요.',
        viz:{type:'check', rows:[{t:'내 눈 → 앞에서', ok:true},{t:'새의 눈 → 위에서', ok:true}]} },
      { t:'2단계 · 새의 시점', d:'위에서 보면 골대와 나무의 윗면이 보이고 전체가 펼쳐져 보여요.',
        viz:{type:'scene', id:'playground', caption:'위에서 내려다본 운동장' } },
      { t:'3단계 · 확인', d:'보는 위치가 달라지면 보이는 모습도 달라져요.',
        viz:{type:'check', rows:[{t:'위에서 내려다보는 모습', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c10', axis:'think', diff:'challenge', type:'open', kind:'생각 쓰기',
    title:'규칙을 하나 바꾼다면', scene:'library',
    prompt:'도서관 규칙 중 하나를 바꾼다면 무엇을 바꾸고 싶어? 그렇게 바꾸면 좋은 점과 걱정되는 점을 함께 써 봐.',
    story:'도서관에는 여러 규칙이 있어요.\n책을 빌릴 때 한 번에 세 권까지 빌릴 수 있어요.\n도서관 안에서는 조용히 해야 해요.\n먹는 것은 안 되고, 물만 마실 수 있어요.',
    guides:['한 번에 빌릴 수 있는 책 수를 늘린다면?','조용히 하는 규칙을 바꾼다면?'],
    min:14, placeholder:'예: 빌릴 수 있는 책 수를 다섯 권으로 늘리면 더 많이 읽을 수 있지만, 다른 친구가 빌릴 책이 줄어들 수 있어요.',
    explain:[
      { t:'1단계 · 내 생각을 한 문장으로', d:'찬성인지 반대인지, 어떤 말을 하고 싶은지 한 문장으로 정해요.',
        viz:{type:'flow', nodes:['상황 읽기','내 생각 정하기','한 문장']} },
      { t:'2단계 · 근거를 붙이기', d:'“왜냐하면” 뒤에는 까닭을, “예를 들어” 뒤에는 경험이나 사례를 붙여요.',
        viz:{type:'check', rows:[{t:'왜냐하면 + 까닭', ok:true},{t:'예를 들어 + 사례', ok:true}]} },
      { t:'3단계 · 반대 입장도 살펴보기', d:'다른 생각도 있다는 것을 인정하면 내 글을 더 믿을 수 있게 됩니다.',
        viz:{type:'check', rows:[{t:'반대 의견을 한 번 언급', ok:true}]} }
    ]
  },

  /* ================= 2차 확충 30문항 ================= */
/* ================= 기본 11~20 ================= */
  {
    id:'g12-think-b11', axis:'think', diff:'basic', type:'choice', kind:'까닭 찾기',
    title:'얼음이 물이 된 까닭은?', scene:'kitchen',
    story:'아침에 컵에 얼음을 넣었어요.\n점심에 보니 얼음이 작아져 있었어요.\n컵 바닥에는 물이 고여 있었어요.\n창가에는 햇빛이 오래 비쳤어요.',
    prompt:'얼음이 작아진 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'햇빛을 받아 녹아서'},
      {t:'물이 얼어서'},
      {t:'컵이 작아져서'}
    ],
    answer:0,
    hint:'얼음이 작아지고 컵 바닥에 물이 생겼어. 무엇이 얼음을 녹였을까?',
    explain:[
      { t:'1단계 · 달라진 것', d:'얼음은 작아지고, 대신 물이 생겼어요.',
        viz:{type:'check', rows:[{t:'얼음이 작아짐', ok:true},{t:'물이 생김', ok:true}]} },
      { t:'2단계 · 까닭 찾기', d:'창가에 햇빛이 오래 비쳤어요. 따뜻해지면 얼음이 녹아요.',
        viz:{type:'flow', nodes:['햇빛','따뜻해짐','얼음이 녹음']} },
      { t:'3단계 · 확인', d:'물이 언 것이 아니라 얼음이 녹은 거예요.',
        viz:{type:'check', rows:[{t:'녹아서 작아짐', ok:true},{t:'물이 얼어서 작아짐', ok:false}]} }
    ]
  },
  {
    id:'g12-think-b12', axis:'think', diff:'basic', type:'choice', kind:'같은 것끼리',
    title:'탈것끼리 모아 봐', scene:'bus',
    story:'버스, 자전거, 사과, 기차, 연필, 배가 있어요.\n나는 이것들을 두 무리로 나누려고 해요.\n한 무리는 사람을 태우고 다니는 것이에요.',
    prompt:'탈것끼리 모은 것으로 알맞은 것은?',
    options:[
      {t:'버스, 자전거, 기차, 배'},
      {t:'버스, 사과, 연필, 배'},
      {t:'사과, 연필, 자전거, 기차'}
    ],
    answer:0,
    hint:'사람이나 짐을 실어 나르는 것을 탈것이라고 해.',
    explain:[
      { t:'1단계 · 기준 정하기', d:'“사람을 태우고 다니는가”를 기준으로 나눠요.',
        viz:{type:'check', rows:[{t:'버스 → 사람을 태움', ok:true},{t:'사과 → 태우지 않음', ok:false}]} },
      { t:'2단계 · 하나씩 넣기', d:'버스, 자전거, 기차, 배는 모두 탈것이에요.',
        viz:{type:'table', head:['이름','탈것인가'], rows:[['버스','맞음'],['자전거','맞음'],['사과','아님'],['연필','아님']]} },
      { t:'3단계 · 확인', d:'사과와 연필이 빠진 무리가 알맞아요.',
        viz:{type:'flow', nodes:['기준','하나씩 확인','모으기']} }
    ]
  },
  {
    id:'g12-think-b13', axis:'think', diff:'basic', type:'choice', kind:'규칙 찾기',
    title:'다음 무늬는 무엇일까?', scene:'shapes',
    sceneParams:{list:[{s:'circle',color:'#D9534F',label:'빨강'},{s:'circle',color:'#D9534F',label:'빨강'},{s:'square',color:'#3B6FB6',label:'파랑'},{s:'circle',color:'#D9534F',label:'빨강'},{s:'circle',color:'#D9534F',label:'빨강'}]},
    story:'무늬가 이렇게 이어져요.\n빨간 동그라미, 빨간 동그라미, 파란 네모.\n빨간 동그라미, 빨간 동그라미, 파란 네모.\n같은 모양이 계속 되풀이돼요.',
    prompt:'다음에 올 모양은?',
    options:[
      {t:'파란 네모'}, {t:'빨간 네모'}, {t:'파란 동그라미'}
    ],
    answer:0,
    hint:'세 칸이 한 묶음이야. 묶음이 끝나면 다시 처음부터 시작해.',
    explain:[
      { t:'1단계 · 묶음 찾기', d:'빨강, 빨강, 파랑이 한 묶음이에요. 세 칸씩 되풀이돼요.',
        viz:{type:'flow', nodes:['빨강','빨강','파랑','빨강']} },
      { t:'2단계 · 자리 확인', d:'묶음의 마지막 칸 다음은 다시 묶음의 첫 칸이에요.',
        viz:{type:'shapes', list:[{s:'circle',color:'#D9534F',label:'빨강'},{s:'circle',color:'#D9534F',label:'빨강'},{s:'square',color:'#3B6FB6',label:'파랑'},{s:'circle',color:'#D9534F',label:'빨강'}]} },
      { t:'3단계 · 확인', d:'빨강, 빨강 다음에는 파란 네모가 와요.',
        viz:{type:'check', rows:[{t:'다음은 파란 네모', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b14', axis:'think', diff:'basic', type:'choice', kind:'비교하기',
    title:'어느 탑이 더 높을까?', scene:'classroom',
    story:'가온이는 블록을 여섯 개 쌓았어요.\n지호는 블록을 네 개 쌓았어요.\n그런데 가온이 블록은 작고, 지호 블록은 커요.\n쌓인 탑을 자로 재어 보니 지호 탑이 더 높았어요.',
    prompt:'이 글에서 알 수 있는 것은?',
    options:[
      {t:'블록 수가 많아도 탑이 낮을 수 있다'},
      {t:'블록이 많으면 탑이 늘 높다'},
      {t:'블록이 크면 탑이 늘 낮다'}
    ],
    answer:0,
    hint:'블록 개수와 탑 높이가 꼭 같지는 않다는 점을 찾아봐.',
    explain:[
      { t:'1단계 · 숫자 비교', d:'가온이는 6개, 지호는 4개예요. 개수는 가온이가 많아요.',
        viz:{type:'table', head:['이름','블록 수','탑 높이'], rows:[['가온이','6개','낮음'],['지호','4개','높음']]} },
      { t:'2단계 · 왜 그럴까', d:'블록 크기가 달라서 개수만으로 높이를 알 수 없어요.',
        viz:{type:'check', rows:[{t:'개수가 많다 ≠ 높다', ok:true}]} },
      { t:'3단계 · 확인', d:'블록이 많아도 탑이 낮을 수 있어요.',
        viz:{type:'check', rows:[{t:'많아도 낮을 수 있다', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b15', axis:'think', diff:'basic', type:'choice', kind:'비슷한 말',
    title:'“다정하다”와 비슷한 말', scene:'stationery',
    story:'선생님이 “다정하다”는 낱말을 알려 주셨어요.\n“친구에게 부드럽게 말하는 모습이에요.”\n나는 비슷한 낱말을 찾아보았어요.\n“따뜻하다”도 비슷한 느낌이었어요.',
    prompt:'“다정하다”와 뜻이 가장 비슷한 말은?',
    options:[
      {t:'친절하다'}, {t:'시끄럽다'}, {t:'급하다'}, {t:'차갑다'}
    ],
    answer:0,
    hint:'부드럽고 따뜻하게 대하는 모습을 떠올려 봐.',
    explain:[
      { t:'1단계 · 뜻 풀기', d:'다정하다는 부드럽고 따뜻하게 대하는 마음이에요.',
        viz:{type:'check', rows:[{t:'부드럽게 대함', ok:true},{t:'따뜻한 마음', ok:true}]} },
      { t:'2단계 · 후보 지우기', d:'시끄럽다, 급하다, 차갑다는 모두 다른 느낌이에요.',
        viz:{type:'check', rows:[{t:'시끄럽다 → 다름', ok:false},{t:'차갑다 → 다름', ok:false}]} },
      { t:'3단계 · 확인', d:'친절하다가 가장 비슷해요.',
        viz:{type:'flow', nodes:['다정하다','친절하다']} }
    ]
  },
  {
    id:'g12-think-b16', axis:'think', diff:'basic', type:'choice', kind:'필요한 것',
    title:'강아지 산책에 필요한 것', scene:'farm',
    story:'오늘 오후에 강아지와 산책을 해요.\n강아지는 목줄을 하지 않으면 위험해요.\n산책 길에는 물을 마실 곳이 없어요.\n길에서 똥을 싸면 주인이 치워야 해요.',
    prompt:'산책 가방에 꼭 넣어야 할 것은?',
    options:[
      {t:'목줄, 물, 똥봉투'},
      {t:'목줄, 인형, 공책'},
      {t:'물, 공책, 연필'}
    ],
    answer:0,
    hint:'글에 나온 “위험해요”, “없어요”, “치워야 해요”를 하나씩 준비물로 바꿔 봐.',
    explain:[
      { t:'1단계 · 문제 찾기', d:'목줄이 없으면 위험하고, 물이 없으면 목말라요.',
        viz:{type:'check', rows:[{t:'목줄 → 안전', ok:true},{t:'물 → 갈증', ok:true}]} },
      { t:'2단계 · 규칙 찾기', d:'똥은 주인이 치워야 하니 봉투가 필요해요.',
        viz:{type:'check', rows:[{t:'똥봉투 → 청결', ok:true}]} },
      { t:'3단계 · 확인', d:'세 가지 문제를 모두 해결하는 준비물을 골라요.',
        viz:{type:'table', head:['준비물','해결하는 문제'], rows:[['목줄','안전'],['물','갈증'],['똥봉투','청결']]} }
    ]
  },
  {
    id:'g12-think-b17', axis:'think', diff:'basic', type:'choice', kind:'수 세기',
    title:'사탕은 모두 몇 개일까?', scene:'graph',
    sceneParams:{rows:[{label:'첫째',v:4},{label:'둘째',v:5},{label:'셋째',v:3}],cap:6,unit:'개'},
    story:'봉지 세 개에 사탕이 들어 있어요.\n첫째 봉지에는 4개, 둘째 봉지에는 5개가 있어요.\n셋째 봉지에는 3개가 들어 있어요.\n한 봉지에 10개씩 담으려고 해요.',
    prompt:'사탕은 모두 몇 개일까?',
    options:[
      {t:'12개'}, {t:'10개'}, {t:'11개'}, {t:'13개'}
    ],
    answer:0,
    hint:'4 + 5를 먼저 하고, 거기에 3을 더해 봐.',
    explain:[
      { t:'1단계 · 봉지별로 세기', d:'4개, 5개, 3개예요.',
        viz:{type:'bar', cap:6, unit:'개', rows:[{label:'첫째', v:4},{label:'둘째', v:5},{label:'셋째', v:3}]} },
      { t:'2단계 · 더하기', d:'4 + 5 = 9, 9 + 3 = 12개예요.',
        viz:{type:'numberline', min:0, max:14, step:2, marks:[{v:4,label:'4'},{v:9,label:'9'},{v:12,label:'12'}]} },
      { t:'3단계 · 확인', d:'한 봉지에 10개씩 담으면 10개를 담고 2개가 남아요.',
        viz:{type:'check', rows:[{t:'모두 12개', ok:true},{t:'10개 담고 2개 남음', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b18', axis:'think', diff:'basic', type:'choice', kind:'무게 비교',
    title:'무게가 같은 것은?', scene:'market',
    story:'저울에 세 물건을 하나씩 올려 보았어요.\n빨간 공은 3칸, 파란 인형은 3칸이었어요.\n노란 블록은 5칸이었어요.\n저울의 칸 수가 같으면 무게도 같아요.',
    prompt:'무게가 같은 두 물건은?',
    options:[
      {t:'빨간 공과 파란 인형'},
      {t:'빨간 공과 노란 블록'},
      {t:'파란 인형과 노란 블록'}
    ],
    answer:0,
    hint:'저울의 칸 수를 나란히 놓고 같은 수를 찾아봐.',
    explain:[
      { t:'1단계 · 칸 수 적기', d:'공 3칸, 인형 3칸, 블록 5칸이에요.',
        viz:{type:'bar', cap:6, unit:'칸', rows:[{label:'공', v:3},{label:'인형', v:3},{label:'블록', v:5}]} },
      { t:'2단계 · 같은 수 찾기', d:'3과 3이 같아요. 공과 인형이에요.',
        viz:{type:'check', rows:[{t:'3 = 3 → 같은 무게', ok:true}]} },
      { t:'3단계 · 확인', d:'블록은 5칸이라 더 무거워요.',
        viz:{type:'check', rows:[{t:'공 = 인형', ok:true},{t:'블록은 더 무거움', ok:true}]} }
    ]
  },
  {
    id:'g12-think-b19', axis:'think', diff:'basic', type:'choice', kind:'자라면',
    title:'올챙이는 어떻게 될까?', scene:'river',
    story:'연못에 올챙이가 살아요.\n올챙이는 처음에 꼬리만 있어요.\n자라면서 뒷다리가 나고, 그다음 앞다리가 나요.\n꼬리는 점점 짧아져요.',
    prompt:'올챙이가 자라면 무엇이 될까?',
    options:[
      {t:'개구리'}, {t:'물고기'}, {t:'거북이'}, {t:'잠자리'}
    ],
    answer:0,
    hint:'다리가 나고 꼬리가 짧아지는 동물을 떠올려 봐.',
    explain:[
      { t:'1단계 · 달라지는 모습', d:'다리가 생기고 꼬리가 짧아져요.',
        viz:{type:'flow', nodes:['꼬리만 있음','뒷다리','앞다리','꼬리가 짧아짐']} },
      { t:'2단계 · 무엇이 될까', d:'이런 변화를 겪는 동물은 개구리예요.',
        viz:{type:'check', rows:[{t:'올챙이 → 개구리', ok:true}]} },
      { t:'3단계 · 확인', d:'물고기는 다리가 생기지 않아요.',
        viz:{type:'check', rows:[{t:'물고기 → 다리 없음', ok:false}]} }
    ]
  },
  {
    id:'g12-think-b20', axis:'think', diff:'basic', type:'choice', kind:'결과 예상',
    title:'우유를 밖에 두면?', scene:'kitchen',
    story:'우유를 컵에 따라 식탁에 두었어요.\n창문은 열려 있고 바람이 따뜻해요.\n세 시간이 지나 다시 맛을 보았어요.\n우유에서는 시큼한 냄새가 났어요.',
    prompt:'우유가 상한 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'따뜻한 곳에 오래 두어서'},
      {t:'컵이 너무 커서'},
      {t:'바람이 차가워서'}
    ],
    answer:0,
    hint:'우유가 상할 때 필요한 것을 생각해 봐. 따뜻함일까, 차가움일까?',
    explain:[
      { t:'1단계 · 조건 찾기', d:'창문이 열려 있고 바람이 따뜻했어요. 세 시간 동안 그대로 두었어요.',
        viz:{type:'check', rows:[{t:'따뜻함', ok:true},{t:'오래 둠', ok:true}]} },
      { t:'2단계 · 결과', d:'우유는 따뜻한 곳에 오래 두면 상해요.',
        viz:{type:'flow', nodes:['따뜻한 곳','오래 둠','상함']} },
      { t:'3단계 · 확인', d:'컵 크기나 찬 바람은 까닭이 아니에요.',
        viz:{type:'check', rows:[{t:'따뜻해서 상함', ok:true}]} }
    ]
  },

  /* ================= 탄탄 11~20 ================= */
  {
    id:'g12-think-s11', axis:'think', diff:'solid', type:'choice', kind:'조건에 따라',
    title:'오늘은 어떤 옷을 입을까?', scene:'weather',
    story:'오늘 오후에 소나기가 온다고 해요.\n바람도 세게 불 거예요.\n나는 걸어서 학교에 갔다가 와요.\n가방에는 우산을 넣을 자리가 없어요.',
    prompt:'오늘 입기 가장 알맞은 것은?',
    options:[
      {t:'비가 와도 젖지 않는 우비'},
      {t:'햇빛을 막는 얇은 모자'},
      {t:'바람을 막는 두꺼운 목도리'}
    ],
    answer:0,
    hint:'가방에 우산을 넣을 수 없다는 조건을 꼭 기억해.',
    explain:[
      { t:'1단계 · 조건 세기', d:'소나기, 센 바람, 걸어서 다님, 우산을 못 넣음이에요.',
        viz:{type:'check', rows:[{t:'비가 옴', ok:true},{t:'우산을 못 챙김', ok:true}]} },
      { t:'2단계 · 조건 맞추기', d:'비를 막으면서 손을 쓸 수 있는 것은 우비예요.',
        viz:{type:'table', head:['준비물','해결하는 문제'], rows:[['우비','비와 바람'],['모자','햇빛'],['목도리','추위']]} },
      { t:'3단계 · 확인', d:'오늘 조건에는 우비가 가장 알맞아요.',
        viz:{type:'check', rows:[{t:'우비', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s12', axis:'think', diff:'solid', type:'choice', kind:'관점 바꾸기',
    title:'물고기의 눈으로 보면?', scene:'river',
    story:'나는 강가에 서서 물을 내려다보았어요.\n물고기는 물속에서 나를 올려다봐요.\n내게는 작은 그림자가 보여요.\n물고기에게는 무엇이 보일까요?',
    prompt:'물고기의 눈으로 본 모습으로 가장 알맞은 것은?',
    options:[
      {t:'머리 위로 길게 늘어진 그림자'},
      {t:'강 건너편에 있는 높은 산'},
      {t:'물속에 가라앉은 커다란 돌'}
    ],
    answer:0,
    hint:'물속에서 위를 보면 사람이 어떻게 보일지 생각해 봐.',
    explain:[
      { t:'1단계 · 자리 바꾸기', d:'나는 위에서 아래를, 물고기는 아래에서 위를 봐요.',
        viz:{type:'flow', nodes:['내가 내려다봄','물고기가 올려다봄']} },
      { t:'2단계 · 보이는 것', d:'물고기는 물 위의 사람과 하늘을 배경으로 봐요. 사람은 크고 어두운 그림자처럼 보여요.',
        viz:{type:'check', rows:[{t:'물고기 → 위를 봄', ok:true},{t:'사람 → 그림자처럼', ok:true}]} },
      { t:'3단계 · 확인', d:'자리가 바뀌면 보이는 것도 바뀌어요.',
        viz:{type:'check', rows:[{t:'길게 늘어진 그림자', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s13', axis:'think', diff:'solid', type:'choice', kind:'규칙 찾기',
    title:'숫자가 커지는 규칙', scene:'numberline',
    sceneParams:{min:0,max:14,step:2,marks:[{v:2},{v:4},{v:6},{v:8},{v:10}],caption:'2씩 커지는 수 카드'},
    story:'수 카드가 이렇게 놓여 있어요.\n2, 4, 6, 8, 10\n카드는 같은 크기만큼씩 커져요.\n다음에 놓을 카드는 무엇일까요?',
    prompt:'다음에 올 수로 알맞은 것은?',
    options:[
      {t:'12'}, {t:'11'}, {t:'14'}
    ],
    answer:0,
    hint:'앞의 수에서 몇씩 커지는지 빼 보면 알 수 있어.',
    explain:[
      { t:'1단계 · 커지는 크기', d:'4 − 2 = 2, 6 − 4 = 2예요. 2씩 커져요.',
        viz:{type:'numberline', min:0, max:14, step:2, marks:[{v:2,label:'2'},{v:4,label:'4'},{v:6,label:'6'},{v:8,label:'8'},{v:10,label:'10'}]} },
      { t:'2단계 · 다음 수', d:'10 + 2 = 12예요.',
        viz:{type:'flow', nodes:['10','+2','12']} },
      { t:'3단계 · 확인', d:'2씩 커지는 규칙을 지키면 12가 돼요.',
        viz:{type:'check', rows:[{t:'12', ok:true},{t:'11 → 1만 커짐', ok:false}]} }
    ]
  },
  {
    id:'g12-think-s14', axis:'think', diff:'solid', type:'choice', kind:'생활 속 규칙',
    title:'일주일마다 물을 주면?', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[1],caption:'오늘(1일) 물을 주었어요'},
    story:'나는 화분에 일주일마다 한 번 물을 줘요.\n오늘은 12월 1일이고, 물을 주는 날이에요.\n다음에 물을 주는 날은 언제일까요?\n일주일은 7일이에요.',
    prompt:'다음에 물을 주는 날은?',
    options:[
      {t:'12월 8일'}, {t:'12월 7일'}, {t:'12월 9일'}, {t:'12월 10일'}
    ],
    answer:0,
    hint:'1일에서 7일을 더해 봐.',
    explain:[
      { t:'1단계 · 규칙 확인', d:'일주일마다는 7일마다라는 뜻이에요.',
        viz:{type:'check', rows:[{t:'일주일 = 7일', ok:true}]} },
      { t:'2단계 · 날짜 계산', d:'1일 + 7일 = 8일이에요.',
        viz:{type:'calendar', month:'12월', marks:[1,8]} },
      { t:'3단계 · 확인', d:'12월 8일에 다시 물을 줘요.',
        viz:{type:'check', rows:[{t:'12월 8일', ok:true},{t:'12월 7일 → 6일 뒤', ok:false}]} }
    ]
  },
  {
    id:'g12-think-s15', axis:'think', diff:'solid', type:'choice', kind:'무게 비교',
    title:'가장 무거운 가방은?', scene:'market',
    story:'가방 세 개의 무게를 재었어요.\n빨간 가방은 2kg, 파란 가방은 2.5kg이에요.\n노란 가방은 1.8kg이에요.\n가장 무거운 가방부터 들어야 해요.',
    prompt:'가장 무거운 가방은?',
    options:[
      {t:'파란 가방'}, {t:'빨간 가방'}, {t:'노란 가방'}
    ],
    answer:0,
    hint:'2, 2.5, 1.8을 크기가 큰 것부터 늘어놓아 봐.',
    explain:[
      { t:'1단계 · 수 비교', d:'2.5 > 2 > 1.8이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'파란', v:2.5},{label:'빨간', v:2},{label:'노란', v:1.8}]} },
      { t:'2단계 · 가장 무거운 것', d:'2.5kg인 파란 가방이 가장 무거워요.',
        viz:{type:'check', rows:[{t:'파란 가방 2.5kg', ok:true}]} },
      { t:'3단계 · 확인', d:'들 때는 가장 무거운 것부터 옮기면 빠져 다치지 않아요.',
        viz:{type:'flow', nodes:['파란','빨간','노란']} }
    ]
  },
  {
    id:'g12-think-s16', axis:'think', diff:'solid', type:'choice', kind:'분류 기준',
    title:'다른 기준으로 나누기', scene:'recycle',
    story:'친구는 물건을 이렇게 나누었어요.\n한 무리에는 종이컵, 신문, 상자가 있어요.\n다른 무리에는 병, 캔, 유리그릇이 있어요.\n나는 같은 물건을 다른 기준으로 나누고 싶어요.',
    prompt:'같은 물건을 나눌 수 있는 다른 기준은?',
    options:[
      {t:'한 번 쓰고 버리는 것과 다시 쓰는 것'},
      {t:'빨간 것과 파란 것으로 나눈다'},
      {t:'큰 것과 작은 것으로 나눈다'}
    ],
    answer:0,
    hint:'친구가 쓴 기준은 “재질”이야. 재질 말고 무엇을 볼 수 있을까?',
    explain:[
      { t:'1단계 · 친구의 기준', d:'종이, 유리, 캔은 모두 재질로 나눈 것이에요.',
        viz:{type:'check', rows:[{t:'종이류 / 유리·캔류', ok:true}]} },
      { t:'2단계 · 다른 기준 찾기', d:'색이나 크기는 물건마다 달라서 이 무리와 맞지 않아요.',
        viz:{type:'table', head:['기준','나누어지는가'], rows:[['재질','나누어짐'],['색','섞임'],['크기','섞임']]} },
      { t:'3단계 · 확인', d:'한 번 쓰고 버리는 것과 다시 쓰는 것으로도 나눌 수 있어요.',
        viz:{type:'check', rows:[{t:'한 번 쓰는 것 / 다시 쓰는 것', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s17', axis:'think', diff:'solid', type:'choice', kind:'맞는 설명',
    title:'이 설명이 맞을까?', scene:'health',
    story:'친구가 말했어요.\n“이 병에 든 물은 아주 차가워.\n그러니까 이 물을 마시면 배가 아플 거야.”\n나는 그 말이 꼭 맞는지 생각해 보았어요.',
    prompt:'친구의 설명에서 틀린 부분은?',
    options:[
      {t:'차갑다고 해서 꼭 배가 아픈 것은 아니다'},
      {t:'물은 원래 병에 담지 않는다'},
      {t:'배가 아프면 물을 마시면 안 된다'}
    ],
    answer:0,
    hint:'“차갑다”와 “배가 아프다”가 늘 함께 일어나는지 생각해 봐.',
    explain:[
      { t:'1단계 · 말의 짜임', d:'차갑다 → 배가 아프다로 바로 이어 붙였어요.',
        viz:{type:'flow', nodes:['차가움','그러니까','배가 아픔']} },
      { t:'2단계 · 확인해 보기', d:'차가운 물을 마셔도 아무렇지 않은 사람이 많아요.',
        viz:{type:'check', rows:[{t:'차갑다 ≠ 꼭 배가 아프다', ok:true}]} },
      { t:'3단계 · 확인', d:'꼭 그렇다고 단정한 것이 틀린 부분이에요.',
        viz:{type:'check', rows:[{t:'단정한 것이 문제', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s18', axis:'think', diff:'solid', type:'choice', kind:'결과 예상',
    title:'그림자는 왜 길어질까?', scene:'playground',
    story:'오전에는 내 그림자가 짧았어요.\n오후에 다시 보니 그림자가 길게 늘어졌어요.\n해는 아침에 높이 있고, 저녁에는 낮게 있어요.\n그림자는 해의 반대쪽에 생겨요.',
    prompt:'그림자가 길어진 까닭으로 가장 알맞은 것은?',
    options:[
      {t:'해가 낮아져 빛이 비스듬히 와서'},
      {t:'내가 점점 더 자라서'},
      {t:'바람이 세게 불어서'}
    ],
    answer:0,
    hint:'해의 높이와 그림자의 길이가 어떻게 이어지는지 살펴봐.',
    explain:[
      { t:'1단계 · 해의 높이', d:'아침에는 해가 높고, 저녁에는 낮아요.',
        viz:{type:'flow', nodes:['아침 해 높음','그림자 짧음','저녁 해 낮음','그림자 김']} },
      { t:'2단계 · 빛의 방향', d:'해가 낮으면 빛이 비스듬히 와서 그림자가 길게 늘어져요.',
        viz:{type:'check', rows:[{t:'해가 낮음 → 그림자 김', ok:true}]} },
      { t:'3단계 · 확인', d:'몸이 자라거나 바람이 불어서가 아니에요.',
        viz:{type:'check', rows:[{t:'해의 높이 때문', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s19', axis:'think', diff:'solid', type:'choice', kind:'까닭 찾기',
    title:'이끼가 한쪽에만 자란 까닭', scene:'forest',
    story:'숲에서 큰 돌을 보았어요.\n돌의 북쪽 면에만 이끼가 초록색으로 자라 있었어요.\n남쪽 면은 볕이 오래 비쳐서 말라 있었어요.\n이끼는 물기가 많고 그늘진 곳을 좋아해요.',
    prompt:'이끼가 북쪽 면에만 자란 까닭은?',
    options:[
      {t:'볕이 적고 물기가 남아 있어서'},
      {t:'돌이 북쪽만 튀어나와서'},
      {t:'새가 씨앗을 북쪽에만 놓아서'}
    ],
    answer:0,
    hint:'이끼가 좋아하는 곳이 어디인지 글에서 찾아봐.',
    explain:[
      { t:'1단계 · 이끼의 조건', d:'물기가 많고 그늘진 곳을 좋아해요.',
        viz:{type:'check', rows:[{t:'물기 있음', ok:true},{t:'그늘', ok:true}]} },
      { t:'2단계 · 두 면 비교', d:'남쪽은 볕이 오래 비쳐 말랐어요. 북쪽은 볕이 적어요.',
        viz:{type:'table', head:['면','볕','결과'], rows:[['남쪽','많음','마름'],['북쪽','적음','이끼 자람']]} },
      { t:'3단계 · 확인', d:'볕이 적고 물기가 남은 북쪽에 이끼가 자랐어요.',
        viz:{type:'check', rows:[{t:'북쪽 = 그늘 + 물기', ok:true}]} }
    ]
  },
  {
    id:'g12-think-s20', axis:'think', diff:'solid', type:'open', kind:'질문 만들기',
    title:'로봇에게 물어보고 싶은 것', scene:'lab',
    prompt:'로봇에 대한 글을 읽고, 더 알고 싶은 것을 질문으로 써 봐. “왜”, “어떻게”로 시작하면 좋아.',
    story:'우리 학교에 청소 로봇이 왔어요.\n로봇은 벽을 만나면 방향을 바꾸어요.\n바닥에 양말이 있으면 멈추고 소리를 내요.\n선생님은 로봇이 스스로 판단한다고 하셨어요.',
    guides:['“로봇은 어떻게 벽을 알아볼까?”','“로봇이 양말을 보면 왜 멈출까?”'],
    min:10, placeholder:'예: 로봇은 어떻게 바닥의 물건과 먼지를 구별할까?',
    explain:[
      { t:'1단계 · 궁금한 곳', d:'글이 설명하지 않은 부분이 질문거리가 돼요.',
        viz:{type:'check', rows:[{t:'어떻게 알아보는지 → 궁금', ok:true}]} },
      { t:'2단계 · 질문 만들기', d:'“어떻게”, “왜”를 붙이면 질문이 돼요.',
        viz:{type:'flow', nodes:['궁금한 점','어떻게','물음표']} },
      { t:'3단계 · 좋은 질문', d:'답이 글에 이미 있으면 질문으로는 약해요.',
        viz:{type:'check', rows:[{t:'글에 답이 없는 것', ok:true}]} }
    ]
  },

  /* ================= 도전 11~20 ================= */
  {
    id:'g12-think-c11', axis:'think', diff:'challenge', type:'choice', kind:'반례 찾기',
    title:'“꽃은 모두 봄에 핀다”?', scene:'forest',
    story:'친구가 말했어요.\n“꽃은 모두 봄에 펴.”\n나는 교실 화분을 가리켰어요.\n화분에는 겨울에 피는 꽃이 있었어요.',
    prompt:'친구의 말이 틀렸다는 것을 보여 주는 것은?',
    options:[
      {t:'겨울에 피는 꽃이 있다'},
      {t:'봄에 피는 꽃이 많다'},
      {t:'꽃은 물을 좋아한다'}
    ],
    answer:0,
    hint:'“모두”라는 말을 틀리게 만드는 예를 하나 찾으면 돼.',
    explain:[
      { t:'1단계 · “모두”의 뜻', d:'하나도 빠짐없이 그렇다는 뜻이에요.',
        viz:{type:'check', rows:[{t:'모두 → 예외가 없어야 함', ok:true}]} },
      { t:'2단계 · 예외 찾기', d:'겨울에 피는 꽃이 하나라도 있으면 “모두”는 틀려요.',
        viz:{type:'flow', nodes:['겨울에 핀 꽃','예외 하나','모두가 틀림']} },
      { t:'3단계 · 확인', d:'봄에 피는 꽃이 많다는 것은 반례가 아니에요.',
        viz:{type:'check', rows:[{t:'겨울에 피는 꽃 → 반례', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c12', axis:'think', diff:'challenge', type:'choice', kind:'두 조건',
    title:'파란 것 중 가장 작은 것', scene:'shapes',
    sceneParams:{list:[{s:'circle',color:'#D9534F',r:24,label:'빨강 큰'},{s:'circle',color:'#D9534F',r:12,label:'빨강 작은'},{s:'circle',color:'#3B6FB6',r:24,label:'파랑 큰'},{s:'circle',color:'#3B6FB6',r:12,label:'파랑 작은'},{s:'circle',color:'#B8882E',r:17,label:'노랑'}]},
    story:'상자에 공이 다섯 개 있어요.\n빨간 큰 공, 빨간 작은 공이 있어요.\n파란 큰 공, 파란 작은 공이 있어요.\n노란 보통 공도 하나 있어요.',
    prompt:'파란이면서 가장 작은 공은?',
    options:[
      {t:'파란 작은 공'},
      {t:'파란 큰 공'},
      {t:'빨간 작은 공'},
      {t:'노란 보통 공'}
    ],
    answer:0,
    hint:'색 조건과 크기 조건을 동시에 만족해야 해.',
    explain:[
      { t:'1단계 · 두 조건 적기', d:'조건은 ① 파란색 ② 가장 작음이에요.',
        viz:{type:'check', rows:[{t:'파란색', ok:true},{t:'가장 작음', ok:true}]} },
      { t:'2단계 · 하나씩 지우기', d:'빨간 공과 노란 공은 색에서 탈락해요.',
        viz:{type:'shapes', list:[{s:'circle',color:'#D9534F',label:'빨강 큰'},{s:'circle',color:'#D9534F',label:'빨강 작은'},{s:'circle',color:'#3B6FB6',label:'파랑 큰'},{s:'circle',color:'#3B6FB6',label:'파랑 작은'}]} },
      { t:'3단계 · 확인', d:'남은 파란 공 중 작은 것이 답이에요.',
        viz:{type:'check', rows:[{t:'파란 작은 공', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c13', axis:'think', diff:'challenge', type:'choice', kind:'순서 추리',
    title:'달리기 순위를 맞혀 봐', scene:'playground',
    story:'세 친구가 달리기를 했어요.\n가온이는 지호보다 빨랐어요.\n지호는 민서보다 빨랐어요.\n가장 느린 친구는 마지막에 들어왔어요.',
    prompt:'빠른 순서로 바르게 늘어놓은 것은?',
    options:[
      {t:'가온, 지호, 민서'},
      {t:'지호, 가온, 민서'},
      {t:'민서, 지호, 가온'}
    ],
    answer:0,
    hint:'“A가 B보다 빨랐다”를 화살표로 그려 봐.',
    explain:[
      { t:'1단계 · 관계 긋기', d:'가온 → 지호, 지호 → 민서로 화살표를 그려요.',
        viz:{type:'flow', nodes:['가온','지호','민서']} },
      { t:'2단계 · 이어 붙이기', d:'화살표가 한 줄로 이어져요. 가온이가 가장 빨라요.',
        viz:{type:'check', rows:[{t:'가온 → 지호 → 민서', ok:true}]} },
      { t:'3단계 · 확인', d:'민서는 두 친구보다 느려요.',
        viz:{type:'check', rows:[{t:'가온, 지호, 민서', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c14', axis:'think', diff:'challenge', type:'choice', kind:'자리 추리',
    title:'세 사람의 자리를 맞혀 봐', scene:'classroom',
    story:'책상 세 개가 문 쪽부터 나란히 있어요.\n세 번째 자리는 창가예요.\n지호는 문 쪽 첫 자리에 앉았어요.\n민서는 가온이 바로 옆 오른쪽에 앉았어요.',
    prompt:'문 쪽부터 자리를 바르게 늘어놓은 것은?',
    options:[
      {t:'지호, 가온, 민서'},
      {t:'가온, 지호, 민서'},
      {t:'지호, 민서, 가온'}
    ],
    answer:0,
    hint:'지호가 첫 자리면 남은 자리는 둘뿐이야. 민서가 가온이 오른쪽에 있다는 말을 써 봐.',
    explain:[
      { t:'1단계 · 확실한 것부터', d:'지호가 문 쪽 첫 자리예요. 남은 자리는 가운데와 창가예요.',
        viz:{type:'table', head:['자리','사람'], rows:[['첫째(문 쪽)','지호'],['둘째','?'],['셋째(창가)','?']]} },
      { t:'2단계 · 나머지 두 사람', d:'민서가 가온이 오른쪽에 있어야 하니 가온이가 둘째, 민서가 셋째예요.',
        viz:{type:'flow', nodes:['가온','민서 →']} },
      { t:'3단계 · 확인', d:'문 쪽부터 지호, 가온, 민서 순서예요.',
        viz:{type:'check', rows:[{t:'지호, 가온, 민서', ok:true},{t:'지호, 민서, 가온 → 민서가 왼쪽', ok:false}]} }
    ]
  },
  {
    id:'g12-think-c15', axis:'think', diff:'challenge', type:'choice', kind:'원인 사슬',
    title:'이가 썩는 까닭을 따라가면', scene:'health',
    story:'민서는 단 음식을 자주 먹어요.\n먹고 나서 이를 잘 닦지 않아요.\n이가 아프기 시작했어요.\n치과에서 “이를 잘 닦아야 해요”라는 말을 들었어요.',
    prompt:'이가 아프게 된 과정을 바르게 이은 것은?',
    options:[
      {t:'단 음식 → 양치 안 함 → 이가 아픔'},
      {t:'이가 아픔 → 단 음식 → 양치 안 함'},
      {t:'양치 안 함 → 이가 아픔 → 단 음식'}
    ],
    answer:0,
    hint:'일어난 차례대로 원인과 결과를 늘어놓아 봐.',
    explain:[
      { t:'1단계 · 처음 일', d:'단 음식을 자주 먹은 것이 처음이에요.',
        viz:{type:'flow', nodes:['단 음식','양치 안 함','이가 아픔']} },
      { t:'2단계 · 이어지는 까닭', d:'양치를 안 하면 남은 당분이 이를 상하게 해요.',
        viz:{type:'check', rows:[{t:'양치 안 함 → 이가 상함', ok:true}]} },
      { t:'3단계 · 확인', d:'아픈 것이 원인이 아니라 결과예요.',
        viz:{type:'check', rows:[{t:'단 음식 → 양치 → 아픔', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c16', axis:'think', diff:'challenge', type:'choice', kind:'빠진 조건',
    title:'빠진 조건을 찾아라', scene:'library',
    story:'선생님이 말했어요.\n“도서관에서는 조용히 해야 해요.”\n가온이는 “그럼 아무 말도 하면 안 되나요?” 하고 물었어요.\n선생님은 “그건 아니에요”라고 하셨어요.',
    prompt:'가온이의 질문에 빠진 것은?',
    options:[
      {t:'어떤 소리까지 괜찮은지'},
      {t:'도서관 문을 여는 시각'},
      {t:'책을 빌리는 방법'}
    ],
    answer:0,
    hint:'“조용히”가 정확히 어느 정도인지 정해져 있나?',
    explain:[
      { t:'1단계 · 규칙의 뜻', d:'조용히는 소리를 작게 하라는 뜻이지 아예 말하지 말라는 뜻이 아니에요.',
        viz:{type:'check', rows:[{t:'조용히 ≠ 말하지 않기', ok:true}]} },
      { t:'2단계 · 빠진 것', d:'어느 정도 크기의 소리까지 괜찮은지가 정해지지 않았어요.',
        viz:{type:'flow', nodes:['규칙','정해지지 않은 부분','질문']} },
      { t:'3단계 · 확인', d:'문 여는 시각이나 대출 방법은 이 규칙과 상관없어요.',
        viz:{type:'check', rows:[{t:'소리의 정도가 빠짐', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c17', axis:'think', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'버스에 몇 명이 있었을까?', scene:'bus',
    story:'정류장에 사람이 다섯 명 서 있어요.\n버스가 와서 세 명이 탔어요.\n다음 정류장에서 한 명이 내렸어요.\n버스에는 모두 몇 명이 있을까요?',
    prompt:'이 글만으로 알 수 없는 것은?',
    options:[
      {t:'버스에 원래 있던 사람 수'},
      {t:'정류장에 서 있던 사람 수'},
      {t:'내린 사람 수'}
    ],
    answer:0,
    hint:'버스가 오기 전에 버스 안에 몇 명이 있었는지 나와 있나?',
    explain:[
      { t:'1단계 · 나온 수', d:'정류장 5명, 탄 사람 3명, 내린 사람 1명이 나와요.',
        viz:{type:'table', head:['장소','사람 수'], rows:[['정류장','5명'],['탄 사람','3명'],['내린 사람','1명']]} },
      { t:'2단계 · 빠진 수', d:'버스 안에 원래 몇 명이 있었는지는 나오지 않았어요.',
        viz:{type:'check', rows:[{t:'원래 승객 수 → 없음', ok:true}]} },
      { t:'3단계 · 확인', d:'그 수를 모르면 버스 안 전체 인원은 알 수 없어요.',
        viz:{type:'check', rows:[{t:'원래 인원을 모름', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c18', axis:'think', diff:'challenge', type:'choice', kind:'규칙 설명',
    title:'도형이 늘어나는 규칙을 말로', scene:'shapes',
    sceneParams:{groups:[[{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}],[{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'},{s:'circle',color:'#2E7D5B'}]],glabels:['1칸','2칸','3칸','4칸']},
    story:'도형이 이렇게 늘어놓여 있어요.\n첫째 칸에는 동그라미 1개, 둘째 칸에는 3개, 셋째 칸에는 5개가 있어요.\n넷째 칸에는 7개가 있어요.\n규칙을 말로 설명하려고 해요.',
    prompt:'이 규칙을 가장 잘 설명한 것은?',
    options:[
      {t:'한 칸마다 두 개씩 늘어난다'},
      {t:'한 칸마다 한 개씩 늘어난다'},
      {t:'칸마다 개수가 같다'}
    ],
    answer:0,
    hint:'3 − 1, 5 − 3, 7 − 5를 계산해 봐.',
    explain:[
      { t:'1단계 · 차이 계산', d:'3−1=2, 5−3=2, 7−5=2예요. 늘 두 개씩 늘어요.',
        viz:{type:'table', head:['칸','개수'], rows:[['1','1개'],['2','3개'],['3','5개'],['4','7개']]} },
      { t:'2단계 · 규칙 말하기', d:'“앞 칸보다 두 개 많다”가 정확한 설명이에요.',
        viz:{type:'flow', nodes:['1개','+2','3개','+2','5개']} },
      { t:'3단계 · 확인', d:'한 개씩 늘어난다면 2, 3, 4가 되어야 해요.',
        viz:{type:'check', rows:[{t:'두 개씩 늘어남', ok:true}]} }
    ]
  },
  {
    id:'g12-think-c19', axis:'think', diff:'challenge', type:'choice', kind:'다른 눈으로',
    title:'지도 위에서 본 우리 동네', scene:'map',
    sceneParams:{pins:[{x:50,y:128,label:'집'},{x:130,y:112,label:'학교'},{x:215,y:94,label:'공원'},{x:310,y:64,label:'도서관'}]},
    story:'집 앞길은 학교로 이어져요.\n학교 뒤에는 공원이 있어요.\n공원 옆에는 도서관이 있어요.\n지도에서는 학교가 집과 도서관 사이에 있어요.',
    prompt:'지도에서 본 모습으로 가장 알맞은 것은?',
    options:[
      {t:'집, 학교, 도서관이 한 줄로 이어진다'},
      {t:'도서관이 집 바로 옆에 붙어 있다'},
      {t:'공원이 집과 학교 사이에 있다'}
    ],
    answer:0,
    hint:'글에 나온 장소를 순서대로 종이에 놓아 봐.',
    explain:[
      { t:'1단계 · 장소 늘어놓기', d:'집 → 학교 → 공원 → 도서관 순서예요.',
        viz:{type:'flow', nodes:['집','학교','공원','도서관']} },
      { t:'2단계 · 지도로 보기', d:'지도에서는 이 순서대로 이어져 보여요.',
        viz:{type:'map', pins:[{x:30,y:150,label:'집'},{x:90,y:120,label:'학교'},{x:150,y:130,label:'공원'},{x:200,y:110,label:'도서관'}]} },
      { t:'3단계 · 확인', d:'학교가 집과 도서관 사이에 있어요.',
        viz:{type:'check', rows:[{t:'집-학교-도서관', ok:true},{t:'도서관이 집 옆', ok:false}]} }
    ]
  },
  {
    id:'g12-think-c20', axis:'think', diff:'challenge', type:'open', kind:'생각 쓰기',
    title:'학교에 새 규칙을 만든다면', scene:'classroom',
    prompt:'우리 반에 새 규칙을 하나 만든다면 무엇을 만들지 쓰고, 그 규칙이 필요한 까닭도 함께 써 봐.',
    guides:['“나는 ○○ 규칙을 만들고 싶어요. 왜냐하면…”','“이 규칙이 생기면 ○○이 달라질 거예요.”'],
    min:14, placeholder:'예: 나는 쉬는 시간에 복도에서 걷는 규칙을 만들고 싶어요. 왜냐하면 뛰다가 다치는 친구가 있었기 때문이에요.',
    explain:[
      { t:'1단계 · 문제 찾기', d:'지금 불편하거나 위험한 일을 하나 떠올려요.',
        viz:{type:'check', rows:[{t:'불편한 점 찾기', ok:true}]} },
      { t:'2단계 · 규칙으로 바꾸기', d:'그 문제를 막을 수 있는 규칙을 한 문장으로 만들어요.',
        viz:{type:'flow', nodes:['문제','규칙','까닭']} },
      { t:'3단계 · 까닭 붙이기', d:'“왜냐하면”으로 까닭을 붙이면 규칙이 설득력 있어져요.',
        viz:{type:'check', rows:[{t:'까닭이 있다', ok:true},{t:'까닭이 없다', ok:false}]} }
    ]
  }
  ]
};
})();
