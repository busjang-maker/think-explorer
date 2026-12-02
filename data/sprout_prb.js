/* ============================================================
   생각탐험대 v4 · 새싹(초1·2) 문제해결력 뱅크 — 60문항
   기본 20 · 탄탄 20 · 도전 20 / 100% 오리지널 창작
   ============================================================ */
(function(){
window.TE_BANKS = window.TE_BANKS || {};
window.TE_BANKS['g12-solve'] = {
  key:'g12-solve', track:'g12', axis:'solve', grade:'초1·2', stage:'새싹',
  title:'새싹 문제해결력',
  items:[

  /* ================= 기본 10 ================= */
  {
    id:'g12-solve-b01', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'소풍 가방을 싸 봐', scene:'park',
    story:'오늘은 소풍 가는 날이에요.\n가방은 1kg까지만 들 수 있어요.\n물통과 김밥은 꼭 챙겨야 해요.',
    prompt:'1kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:1, base:[], need:['water','lunch'], conditions:[{k:'water', t:'물통 꼭 챙기기'},{k:'lunch', t:'김밥 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물통', w:0.4, line:'물통을 챙겼어요. 목마를 때 마셔요.'},
      {k:'lunch', n:'🍙 김밥', w:0.3, line:'김밥을 챙겼어요. 점심이 든든해요.'},
      {k:'snack', n:'🍪 과자', w:0.2, line:'과자는 가볍고 맛있어요.'},
      {k:'ball',  n:'⚽ 공',   w:0.5, line:'공은 재미있지만 무거워요.'},
      {k:'doll',  n:'🧸 인형', w:0.6, line:'인형은 정말 무거워요.'}
    ],
    hint:'물통 0.4kg + 김밥 0.3kg = 0.7kg. 1kg까지 0.3kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것부터', d:'물통과 김밥을 먼저 넣어요. 0.4 + 0.3 = 0.7kg이에요.',
        viz:{type:'bar', cap:1, unit:'kg', rows:[{label:'물통', v:0.4},{label:'김밥', v:0.3}]} },
      { t:'2단계 · 남은 무게', d:'1kg − 0.7kg = 0.3kg. 이만큼 더 넣을 수 있어요.',
        viz:{type:'bar', cap:1, unit:'kg', rows:[{label:'지금까지', v:0.7},{label:'남은 무게', v:0.3}]} },
      { t:'3단계 · 무엇을 더 넣을까', d:'과자(0.2kg)는 넣어도 0.9kg이라 괜찮아요. 공이나 인형은 넘어요.',
        viz:{type:'check', rows:[{t:'과자 +0.2 = 0.9kg → 괜찮아요', ok:true},{t:'공 +0.5 = 1.2kg → 넘어요', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b02', axis:'solve', diff:'basic', type:'choice', kind:'나눠 갖기',
    title:'사탕을 똑같이 나누면?', scene:'classroom',
    story:'사탕이 8개 있어요.\n친구 4명과 나까지 모두 5명이에요.\n한 사람에게 똑같이 나누어 주려고 해요.',
    prompt:'한 사람이 몇 개씩 받을 수 있을까?',
    options:[
      {t:'1개'}, {t:'2개'}, {t:'3개'}
    ],
    answer:0,
    hint:'8개를 5명에게 나누면 한 사람이 몇 개이고 몇 개가 남을까?',
    explain:[
      { t:'1단계 · 한 바퀴 돌리기', d:'5명에게 1개씩 주면 5개를 쓰고 3개가 남아요.',
        viz:{type:'flow', nodes:['8개','5명에게 1개씩','3개 남음']} },
      { t:'2단계 · 더 줄 수 있을까', d:'남은 3개로 5명에게 한 번 더 줄 수는 없어요.',
        viz:{type:'check', rows:[{t:'3개 < 5명 → 한 번 더 못 줌', ok:true}]} },
      { t:'3단계 · 확인', d:'똑같이 나누면 한 사람이 1개씩이고 3개가 남아요.',
        viz:{type:'table', head:['사람','사탕'], rows:[['나','1개'],['친구1','1개'],['친구2','1개'],['친구3','1개'],['친구4','1개'],['남은 것','3개']]} }
    ]
  },
  {
    id:'g12-solve-b03', axis:'solve', diff:'basic', type:'choice', kind:'차례 정하기',
    title:'아침 준비 순서', scene:'kitchen',
    story:'8시 30분까지 학교에 가야 해요.\n세수 10분, 밥 먹기 20분, 옷 입기 5분, 가방 챙기기 5분이 필요해요.\n지금은 7시 50분이에요.',
    prompt:'가장 알맞은 준비 순서는?',
    options:[
      {t:'세수 → 밥 → 옷 → 가방'},
      {t:'가방 → 옷 → 세수 → 밥'},
      {t:'밥 → 가방 → 세수 → 옷'}
    ],
    answer:0,
    hint:'시간이 걸리는 일을 먼저 하면 늦어도 핵심은 끝낼 수 있어.',
    explain:[
      { t:'1단계 · 걸리는 시간', d:'10 + 20 + 5 + 5 = 40분이에요.',
        viz:{type:'bar', cap:40, unit:'분', rows:[{label:'세수', v:10},{label:'밥', v:20},{label:'옷', v:5},{label:'가방', v:5}]} },
      { t:'2단계 · 출발 시각', d:'7시 50분 + 40분 = 8시 30분. 딱 맞아요.',
        viz:{type:'check', rows:[{t:'40분 → 8시 30분', ok:true}]} },
      { t:'3단계 · 순서의 이유', d:'밥을 먹은 뒤 옷을 입으면 옷에 음식이 묻을 일이 적어요. 가방은 마지막에 챙겨요.',
        viz:{type:'flow', nodes:['세수','밥','옷','가방']} }
    ]
  },
  {
    id:'g12-solve-b04', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'저울을 수평으로 만들어 봐', scene:'market',
    prompt:'왼쪽 접시에는 4kg 추가, 오른쪽에는 1kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려서 수평으로 만들어 봐. 1kg·2kg·3kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:4, right:1, weights:[1,2,3], maxAdd:2,
    hint:'오른쪽도 4kg이 되어야 해. 지금 1kg이니 몇 kg을 더 올려야 할까?',
    explain:[
      { t:'1단계 · 수평의 약속', d:'왼쪽 무게와 오른쪽 무게가 같아야 수평이에요.',
        viz:{type:'check', rows:[{t:'왼쪽 = 오른쪽 → 수평', ok:true}]} },
      { t:'2단계 · 더 필요한 무게', d:'4 − 1 = 3kg을 더 올려야 해요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'왼쪽', v:4},{label:'오른쪽', v:1},{label:'더 필요', v:3}]} },
      { t:'3단계 · 조합 찾기', d:'3kg 하나를 올리거나, 1kg + 2kg을 올려도 3kg이에요.',
        viz:{type:'check', rows:[{t:'3kg 하나', ok:true},{t:'1kg + 2kg', ok:true},{t:'1kg 하나 → 2kg 모자람', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b05', axis:'solve', diff:'basic', type:'choice', kind:'돈 계산',
    title:'문구점에서 살 수 있을까?', scene:'stationery',
    story:'지우개 500원, 연필 300원, 공책 800원이에요.\n나는 1,000원을 가지고 있어요.\n지우개와 연필을 사고 싶어요.',
    prompt:'지우개와 연필을 사면 얼마가 남을까?',
    options:[
      {t:'200원'}, {t:'300원'}, {t:'500원'}
    ],
    answer:0,
    hint:'500 + 300 = 800원. 1,000원에서 800원을 빼 봐.',
    explain:[
      { t:'1단계 · 쓴 돈', d:'500 + 300 = 800원이에요.',
        viz:{type:'bar', cap:1000, unit:'원', rows:[{label:'지우개', v:500},{label:'연필', v:300}]} },
      { t:'2단계 · 남은 돈', d:'1,000 − 800 = 200원이에요.',
        viz:{type:'check', rows:[{t:'200원 남음', ok:true}]} },
      { t:'3단계 · 더 살 수 있을까', d:'공책은 800원이라 남은 200원으로는 살 수 없어요.',
        viz:{type:'check', rows:[{t:'남은 돈 200원', ok:true},{t:'공책 800원 → 살 수 없음', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b06', axis:'solve', diff:'basic', type:'choice', kind:'가까운 길',
    title:'도서관에 빨리 가려면', scene:'map',
    sceneParams:{pins:[{x:52,y:128,label:'집'},{x:330,y:62,label:'도서관'}]},
    story:'집에서 도서관까지 두 길이 있어요.\n큰길은 900m지만 횡단보도가 두 번 있어요.\n골목길은 700m이고 신호등이 없어요.\n오늘은 비가 와서 큰길이 미끄러워요.',
    prompt:'도서관에 가는 길로 가장 알맞은 것은?',
    options:[
      {t:'골목길로 간다.'},
      {t:'큰길로 간다.'},
      {t:'집에 머문다.'}
    ],
    answer:0,
    hint:'거리가 짧고 신호를 기다리지 않아도 되는 길은 어디일까?',
    explain:[
      { t:'1단계 · 두 길 비교', d:'골목길 700m, 큰길 900m예요. 골목길이 200m 짧아요.',
        viz:{type:'bar', cap:900, unit:'m', rows:[{label:'골목길', v:700},{label:'큰길', v:900}]} },
      { t:'2단계 · 오늘 조건', d:'비가 와서 큰길이 미끄럽고 신호를 두 번 기다려야 해요.',
        viz:{type:'check', rows:[{t:'골목길 → 짧고 신호 없음', ok:true},{t:'큰길 → 길고 미끄러움', ok:false}]} },
      { t:'3단계 · 확인', d:'짧고 안전한 골목길로 가는 것이 좋아요.',
        viz:{type:'scene', id:'map', caption:'집에서 도서관까지 두 길' } }
    ]
  },
  {
    id:'g12-solve-b07', axis:'solve', diff:'basic', type:'choice', kind:'무엇을 먼저',
    title:'숙제와 심부름, 무엇부터?', scene:'kitchen',
    story:'엄마가 “저녁 6시까지 밥을 준비해 줘”라고 했어요.\n나는 숙제를 30분 해야 하고, 쌀을 씻어 밥을 안쳐야 해요.\n밥은 안치고 40분 뒤에 다 되어요.\n지금은 5시예요.',
    prompt:'가장 알맞은 순서는?',
    options:[
      {t:'밥을 먼저 안치고 그동안 숙제를 한다.'},
      {t:'숙제를 다 하고 밥을 안친다.'},
      {t:'밥만 안치고 숙제는 내일 한다.'}
    ],
    answer:0,
    hint:'밥이 되는 40분 동안 다른 일을 할 수 있어. 시간이 겹치는 일을 찾아봐.',
    explain:[
      { t:'1단계 · 시간 겹치기', d:'밥은 안치면 40분 동안 저절로 익어요. 그동안 숙제를 할 수 있어요.',
        viz:{type:'flow', nodes:['5:00 밥 안침','5:00~5:30 숙제','5:40 밥 완성']} },
      { t:'2단계 · 순서 비교', d:'숙제를 먼저 하면 5:30에 시작해 6:10에 밥이 되어 늦어요.',
        viz:{type:'bar', cap:80, unit:'분', rows:[{label:'밥 먼저', v:40},{label:'숙제 먼저', v:70}]} },
      { t:'3단계 · 확인', d:'기다리는 시간에 다른 일을 하는 것이 가장 빠른 방법이에요.',
        viz:{type:'check', rows:[{t:'밥 먼저 + 숙제 동시에', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b08', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'물놀이 가방 싸기', scene:'sea',
    story:'수영장에 갈 거예요.\n가방은 2kg까지 들 수 있어요.\n수건과 물안경은 꼭 챙겨야 해요.',
    prompt:'2kg을 넘지 않게 가방을 싸 봐.',
    cap:2, base:[], need:['towel','goggles'], conditions:[{k:'towel', t:'수건 꼭 챙기기'},{k:'goggles', t:'물안경 꼭 챙기기'}],
    items:[
      {k:'towel', n:'🧺 수건', w:0.6, line:'수건을 챙겼어요. 물기를 닦아요.'},
      {k:'goggles', n:'🥽 물안경', w:0.2, line:'물안경을 챙겼어요. 눈이 시원해요.'},
      {k:'snack', n:'🍫 초콜릿', w:0.3, line:'초콜릿은 가볍고 힘이 나요.'},
      {k:'bottle', n:'🥤 큰 음료', w:1.0, line:'큰 음료는 무거워요.'},
      {k:'book', n:'📚 두꺼운 책', w:1.2, line:'책은 물놀이에 필요 없고 무거워요.'}
    ],
    hint:'수건 0.6 + 물안경 0.2 = 0.8kg. 2kg까지 1.2kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'수건 0.6kg + 물안경 0.2kg = 0.8kg이에요.',
        viz:{type:'bar', cap:2, unit:'kg', rows:[{label:'수건', v:0.6},{label:'물안경', v:0.2}]} },
      { t:'2단계 · 남은 무게', d:'2 − 0.8 = 1.2kg이 남아요.',
        viz:{type:'bar', cap:2, unit:'kg', rows:[{label:'지금까지', v:0.8},{label:'남은 무게', v:1.2}]} },
      { t:'3단계 · 더 넣을 것', d:'초콜릿(0.3)과 큰 음료(1.0)를 넣으면 2.1kg이 되어 넘어요. 초콜릿만 넣으면 1.1kg이에요.',
        viz:{type:'check', rows:[{t:'초콜릿까지 → 1.1kg', ok:true},{t:'음료까지 → 2.1kg', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b09', axis:'solve', diff:'basic', type:'choice', kind:'똑같이 담기',
    title:'사탕을 봉지에 담으면?', scene:'market',
    story:'사탕이 9개 있어요.\n봉지 3개에 똑같이 담으려고 해요.',
    prompt:'봉지 한 개에 몇 개씩 담아야 할까?',
    options:[
      {t:'2개'}, {t:'3개'}, {t:'4개'}
    ],
    answer:1,
    hint:'3개씩 3봉지면 9개가 되는지 세어 봐.',
    explain:[
      { t:'1단계 · 나누어 보기', d:'3개씩 담으면 3 + 3 + 3 = 9개예요.',
        viz:{type:'flow', nodes:['3개','3개','3개']} },
      { t:'2단계 · 확인', d:'2개씩이면 6개, 4개씩이면 12개라 9개가 안 맞아요.',
        viz:{type:'table', head:['한 봉지','3봉지 합'], rows:[['2개','6개'],['3개','9개'],['4개','12개']], hi:[1,1]} },
      { t:'3단계 · 확인', d:'3개씩이면 똑같이 9개가 돼요.',
        viz:{type:'check', rows:[{t:'3개 × 3봉지 = 9개', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b10', axis:'solve', diff:'basic', type:'choice', kind:'도움 요청',
    title:'길을 잃었을 때', scene:'bus',
    story:'처음 간 동네에서 길을 잃었어요.\n휴대전화 배터리도 없어요.\n큰길에 경찰서가 보이고, 지나가는 어른이 있어요.',
    prompt:'가장 알맞은 행동은?',
    options:[
      {t:'아무 길이나 계속 걸어 본다.'},
      {t:'경찰서에 들어가 도움을 청한다.'},
      {t:'큰 소리로 운다.'}
    ],
    answer:1,
    hint:'길을 잘 아는 사람에게 묻는 것이 가장 빠르고 안전해.',
    explain:[
      { t:'1단계 · 지금 할 수 있는 일', d:'경찰서가 보이고 어른도 있어요. 도움을 청할 수 있어요.',
        viz:{type:'check', rows:[{t:'경찰서 → 도움', ok:true},{t:'지나가는 어른 → 물어볼 수 있음', ok:true}]} },
      { t:'2단계 · 위험한 행동', d:'아무 길이나 걷거나 우는 것은 문제를 풀지 못해요.',
        viz:{type:'check', rows:[{t:'아무 길이나 걷기 → 더 멀어짐', ok:false}]} },
      { t:'3단계 · 확인', d:'어른에게 집 주소나 부모님 번호를 알려 주고 도움을 청해요.',
        viz:{type:'flow', nodes:['도움 청하기','주소 말하기','집으로']} }
    ]
  },

  /* ================= 탄탄 10 ================= */
  {
    id:'g12-solve-s01', axis:'solve', diff:'solid', type:'park', kind:'시간 계획',
    title:'놀이공원 3시간 계획', scene:'playground',
    story:'10시에 입장해서 13시에 나와야 해요.\n점심은 20분이면 돼요.\n키가 작아서 탈 수 있는 기구가 정해져 있어요. (괄호는 타는 시간 + 기다리는 시간)',
    prompt:'기구 <b>3개 이상</b>을 타면서 13시까지 끝내려면 어떻게 골라야 할까?',
    limit:180, lunch:20, minRides:3,
    rides:[
      {k:'carousel', n:'회전목마', m:15},
      {k:'train', n:'꼬마기차', m:20},
      {k:'bumper', n:'범퍼카', m:25},
      {k:'cup', n:'회전컵', m:20},
      {k:'swing', n:'그네놀이', m:25},
      {k:'coaster', n:'미니코스터', m:40}
    ],
    hint:'3시간은 180분, 점심 20분을 빼면 기구에 160분. 세 개를 고르면 대부분 들어와.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'180분 − 점심 20분 = 160분이에요.',
        viz:{type:'bar', cap:180, unit:'분', rows:[{label:'전체', v:180},{label:'점심', v:20},{label:'기구', v:160}]} },
      { t:'2단계 · 세 개 고르기', d:'회전목마 15 + 꼬마기차 20 + 범퍼카 25 = 60분. 아주 여유 있어요.',
        viz:{type:'bar', cap:160, unit:'분', rows:[{label:'회전목마', v:15},{label:'꼬마기차', v:20},{label:'범퍼카', v:25}]} },
      { t:'3단계 · 네 개도 될까', d:'15+20+25+20 = 80분이라 네 개도 가능해요. 미니코스터(40)까지 넣으면 120분이에요.',
        viz:{type:'check', rows:[{t:'3개 → 60분, 여유', ok:true},{t:'4개 → 80분, 가능', ok:true},{t:'6개 → 145분, 가능하지만 서두름', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s02', axis:'solve', diff:'solid', type:'choice', kind:'예산 안에서',
    title:'3,000원으로 고르기', scene:'stationery',
    story:'문구점에서 준비물을 사야 해요.\n연필 500원, 지우개 500원, 공책 1,200원, 색연필 2,000원이에요.\n꼭 사야 하는 것은 연필과 지우개예요.',
    prompt:'3,000원으로 연필과 지우개를 사고 하나를 더 살 수 있어요. 무엇을 살 수 있을까?',
    options:[
      {t:'공책'}, {t:'색연필'}, {t:'둘 다'}
    ],
    answer:0,
    hint:'연필과 지우개를 사면 1,000원이 남아. 남은 돈으로 살 수 있는 것을 찾아봐.',
    explain:[
      { t:'1단계 · 꼭 살 것', d:'연필 500 + 지우개 500 = 1,000원이에요.',
        viz:{type:'bar', cap:3000, unit:'원', rows:[{label:'연필', v:500},{label:'지우개', v:500}]} },
      { t:'2단계 · 남은 돈', d:'3,000 − 1,000 = 2,000원이에요.',
        viz:{type:'check', rows:[{t:'남은 돈 2,000원', ok:true}]} },
      { t:'3단계 · 하나 더', d:'공책 1,200원은 살 수 있지만 색연필 2,000원을 사면 공책을 못 사요. 하나만 더 살 수 있어요.',
        viz:{type:'check', rows:[{t:'공책 → 살 수 있음', ok:true},{t:'색연필까지 사면 3,200원 → 둘 다는 안 됨', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s03', axis:'solve', diff:'solid', type:'choice', kind:'시간 맞추기',
    title:'미술학원에 늦지 않으려면', scene:'bus',
    story:'미술학원은 4시에 시작해요.\n집에서 학원까지 걸어서 20분 걸려요.\n준비하는 데 15분이 필요해요.\n버스를 타면 10분이지만 정류장까지 5분 더 걸어야 해요.',
    prompt:'늦지 않으려면 몇 시에 준비를 시작해야 할까?',
    options:[
      {t:'3시 20분'}, {t:'3시 30분'}, {t:'3시 45분'}
    ],
    answer:0,
    hint:'걸어서 20분 + 준비 15분 = 35분. 4시에서 35분을 빼 봐.',
    explain:[
      { t:'1단계 · 준비 + 이동', d:'15분 + 20분 = 35분이 필요해요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'준비', v:15},{label:'걷기', v:20},{label:'여유', v:10}]} },
      { t:'2단계 · 버스를 타면', d:'준비 15 + 정류장 5 + 버스 10 = 30분이에요. 조금 더 늦게 출발해도 돼요.',
        viz:{type:'check', rows:[{t:'버스 → 30분', ok:true},{t:'걸어서 → 35분', ok:true}]} },
      { t:'3단계 · 안전하게', d:'기다리는 시간까지 생각해 3시 20분에는 시작하는 것이 좋아요.',
        viz:{type:'check', rows:[{t:'3:20 시작 → 3:55 도착', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s04', axis:'solve', diff:'solid', type:'booth', kind:'시간 나누기',
    title:'40분을 세 활동에 나누기', scene:'classroom',
    prompt:'쉬는 시간 40분을 세 활동에 나눠 쓸 거예요. (5분 단위)',
    total:40, prep:0, step:5,
    acts:[
      {k:'read', n:'책 읽기', min:10, max:20, def:10, color:'#2E7D5B'},
      {k:'draw', n:'그림 그리기', min:10, max:20, def:10, color:'#4B5FB0'},
      {k:'play', n:'친구와 놀기', min:10, max:20, def:10, color:'#C0662A'}
    ],
    hint:'10 + 10 + 10 = 30분. 10분이 남았어. 어디에 더 넣을까?',
    explain:[
      { t:'1단계 · 최소 시간', d:'세 활동에 10분씩 넣으면 30분이에요.',
        viz:{type:'bar', cap:40, unit:'분', rows:[{label:'책', v:10},{label:'그림', v:10},{label:'놀이', v:10}]} },
      { t:'2단계 · 남은 10분', d:'40 − 30 = 10분이 남아요.',
        viz:{type:'check', rows:[{t:'10분 남음', ok:true}]} },
      { t:'3단계 · 나누는 방법', d:'한 활동에 20분을 주거나, 5분씩 둘에 나눠 줄 수 있어요.',
        viz:{type:'bar', cap:40, unit:'분', rows:[{label:'책 20', v:20},{label:'그림 10', v:10},{label:'놀이 10', v:10}]} }
    ]
  },
  {
    id:'g12-solve-s05', axis:'solve', diff:'solid', type:'choice', kind:'조건 맞추기',
    title:'물건을 넣을 수 있을까?', scene:'kitchen',
    story:'상자 안은 가로 30cm, 세로 20cm, 높이 15cm예요.\n넣으려는 물건은 가로 25cm, 세로 18cm, 높이 25cm인 상자예요.',
    prompt:'이 물건을 상자에 넣을 수 있을까?',
    options:[
      {t:'넣을 수 있다.'},
      {t:'높이가 커서 넣을 수 없다.'},
      {t:'가로가 커서 넣을 수 없다.'}
    ],
    answer:1,
    hint:'세 가지 중 상자보다 큰 것이 있는지 하나씩 비교해 봐.',
    explain:[
      { t:'1단계 · 하나씩 비교', d:'가로 25<30, 세로 18<20은 괜찮지만 높이 25>15예요.',
        viz:{type:'table', head:['방향','상자','물건'], rows:[['가로','30cm','25cm'],['세로','20cm','18cm'],['높이','15cm','25cm']], hi:[2,2]} },
      { t:'2단계 · 큰 쪽 찾기', d:'높이가 10cm 더 커서 뚜껑이 닫히지 않아요.',
        viz:{type:'bar', cap:30, unit:'cm', rows:[{label:'상자 높이', v:15},{label:'물건 높이', v:25}]} },
      { t:'3단계 · 확인', d:'높이 때문에 넣을 수 없어요.',
        viz:{type:'check', rows:[{t:'높이 25 > 15 → 안 들어감', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s06', axis:'solve', diff:'solid', type:'choice', kind:'순서 최적화',
    title:'빨래를 넣고 무엇을 할까?', scene:'kitchen',
    story:'세탁기를 돌리면 40분 걸려요.\n나는 방 청소 20분, 숙제 30분을 해야 해요.\n세탁기가 끝나면 빨래를 널어야 해요.',
    prompt:'가장 시간을 아끼는 방법은?',
    options:[
      {t:'세탁기를 켜 두고 그동안 숙제와 청소를 한다.'},
      {t:'세탁기가 끝날 때까지 기다린다.'},
      {t:'숙제를 다 하고 세탁기를 켠다.'}
    ],
    answer:0,
    hint:'세탁기는 내가 안 봐도 저절로 돌아가.',
    explain:[
      { t:'1단계 · 겹칠 수 있는 일', d:'세탁기 40분 동안 숙제 30분과 청소 20분을 할 수 있어요.',
        viz:{type:'flow', nodes:['세탁기 켬','숙제·청소','빨래 널기']} },
      { t:'2단계 · 시간 비교', d:'기다리면 40분을 그냥 써요. 겹치면 50분 일을 40분 안에 해요.',
        viz:{type:'bar', cap:70, unit:'분', rows:[{label:'그냥 기다림', v:40},{label:'겹쳐서', v:40}]} },
      { t:'3단계 · 확인', d:'기다리는 시간에 다른 일을 하는 것이 가장 빠른 방법이에요.',
        viz:{type:'check', rows:[{t:'세탁기 + 숙제 + 청소 동시에', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s07', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'7kg 저울 맞추기', scene:'market',
    prompt:'왼쪽 접시에 7kg, 오른쪽에 2kg이 있어. <b>오른쪽에만</b> 2kg·3kg·5kg 추를 올려 수평으로 만들어 봐. 한 번에 두 개까지 올릴 수 있어.',
    left:7, right:2, weights:[2,3,5], maxAdd:2,
    hint:'7 − 2 = 5kg이 더 필요해. 5kg 하나로도, 2kg + 3kg으로도 만들 수 있어.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'7 − 2 = 5kg이에요.',
        viz:{type:'bar', cap:7, unit:'kg', rows:[{label:'왼쪽', v:7},{label:'오른쪽', v:2},{label:'더 필요', v:5}]} },
      { t:'2단계 · 방법 두 가지', d:'5kg 하나를 올리거나, 2kg + 3kg을 올려요.',
        viz:{type:'check', rows:[{t:'5kg 하나', ok:true},{t:'2kg + 3kg', ok:true}]} },
      { t:'3단계 · 확인', d:'두 방법 모두 오른쪽이 7kg이 되어 수평이에요.',
        viz:{type:'check', rows:[{t:'2 + 5 = 7', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s08', axis:'solve', diff:'solid', type:'choice', kind:'거리 계산',
    title:'왕복 거리는?', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:165,y:104,label:'학교'},{x:300,y:70,label:'문구점'}]},
    story:'집에서 학교까지 600m예요.\n학교에서 문구점까지 200m예요.\n나는 집에서 학교에 갔다가 문구점에 들렀다가 다시 집으로 와요.',
    prompt:'모두 몇 m를 걷게 될까?',
    options:[
      {t:'1,000m'}, {t:'1,400m'}, {t:'1,600m'}
    ],
    answer:2,
    hint:'집→학교 600, 학교→문구점 200, 문구점→집은 얼마일까?',
    explain:[
      { t:'1단계 · 세 구간', d:'집→학교 600m, 학교→문구점 200m, 문구점→집은 600+200=800m예요.',
        viz:{type:'flow', nodes:['600m','200m','800m']} },
      { t:'2단계 · 더하기', d:'600 + 200 + 800 = 1,600m예요.',
        viz:{type:'bar', cap:1600, unit:'m', rows:[{label:'집→학교', v:600},{label:'학교→문구점', v:200},{label:'문구점→집', v:800}]} },
      { t:'3단계 · 확인', d:'문구점에서 집까지를 빼먹으면 800m가 모자라요.',
        viz:{type:'check', rows:[{t:'1,600m → 세 구간의 합', ok:true},{t:'1,400m → 200m 모자람', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s09', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'피크닉 가방 3kg', scene:'park',
    story:'가족 피크닉을 갑니다.\n가방은 3kg까지 들 수 있어요.\n돗자리와 도시락은 꼭 챙겨야 해요.',
    prompt:'3kg을 넘지 않게 가방을 싸 봐.',
    cap:3, base:[], need:['mat','lunch'], conditions:[{k:'mat', t:'돗자리 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'mat', n:'🧺 돗자리', w:1.2, line:'돗자리를 챙겼어요. 앉을 곳이 생겨요.'},
      {k:'lunch', n:'🍱 도시락', w:0.9, line:'도시락을 챙겼어요. 점심이 든든해요.'},
      {k:'water', n:'💧 물 2병', w:0.8, line:'물은 무겁지만 꼭 필요해요.'},
      {k:'ball', n:'⚽ 공', w:0.5, line:'공은 가볍고 재미있어요.'},
      {k:'chair', n:'🪑 의자', w:1.8, line:'의자는 아주 무거워요.'}
    ],
    hint:'돗자리 1.2 + 도시락 0.9 = 2.1kg. 3kg까지 0.9kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'1.2 + 0.9 = 2.1kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'돗자리', v:1.2},{label:'도시락', v:0.9}]} },
      { t:'2단계 · 남은 무게', d:'3 − 2.1 = 0.9kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'지금까지', v:2.1},{label:'남은 무게', v:0.9}]} },
      { t:'3단계 · 더 넣기', d:'물 0.8kg을 넣으면 2.9kg으로 딱 맞아요. 공까지 넣으면 3.4kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'물까지 → 2.9kg', ok:true},{t:'공까지 → 3.4kg', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s10', axis:'solve', diff:'solid', type:'choice', kind:'계획 바꾸기',
    title:'비가 오면 운동장 대신 어디서?', scene:'weather',
    story:'공원에서 자전거를 타기로 했어요.\n그런데 비가 와서 자전거를 탈 수 없어요.\n실내에서 할 수 있는 일은 다음과 같아요.\n• 책 읽기 30분\n• 보드게임 40분\n• 그림 그리기 25분\n남은 시간은 50분이에요.',
    prompt:'50분 안에 할 수 있는 가장 알맞은 계획은?',
    options:[
      {t:'책 읽기 30분 + 그림 그리기 25분'},
      {t:'책 읽기 30분만 하기'},
      {t:'보드게임 40분 + 그림 그리기 25분'}
    ],
    answer:1,
    hint:'두 가지를 고르면 시간이 넘치지 않는지 더해 봐.',
    explain:[
      { t:'1단계 · 시간 더하기', d:'책 30 + 그림 25 = 55분이라 50분을 넘어요.',
        viz:{type:'bar', cap:70, unit:'분', rows:[{label:'책+그림', v:55},{label:'보드게임+그림', v:65}]} },
      { t:'2단계 · 들어오는 계획', d:'책 읽기 30분은 50분 안에 들어와요. 보드게임 40분도 가능해요.',
        viz:{type:'check', rows:[{t:'책 30분 → 가능', ok:true},{t:'보드게임 40분 → 가능', ok:true}]} },
      { t:'3단계 · 확인', d:'두 가지를 넣으면 넘치니 한 가지를 고르거나 시간을 줄여야 해요.',
        viz:{type:'check', rows:[{t:'책 읽기 30분만 하기', ok:true}]} }
    ]
  },

  /* ================= 도전 10 ================= */
  {
    id:'g12-solve-c01', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'4시간 안에 5개 타기', scene:'playground',
    story:'12시에 입장해서 16시에 나와요.\n점심은 30분이 필요해요.\n기구 사이 이동 시간은 계산에 넣지 않았어요.',
    prompt:'기구 <b>5개 이상</b>을 타면서 16시까지 끝내려면 어떻게 골라야 할까?',
    limit:240, lunch:30, minRides:5,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'꼬마기차', m:25},
      {k:'cup', n:'회전컵', m:25},
      {k:'swing', n:'그네놀이', m:30},
      {k:'bumper', n:'범퍼카', m:35},
      {k:'coaster', n:'미니코스터', m:50},
      {k:'water', n:'물놀이', m:60}
    ],
    hint:'점심 30분을 빼면 210분. 다섯 개를 고르는데 가장 긴 것부터 넣으면 넘칠 수 있어.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'240 − 30 = 210분이에요.',
        viz:{type:'bar', cap:240, unit:'분', rows:[{label:'전체', v:240},{label:'점심', v:30},{label:'기구', v:210}]} },
      { t:'2단계 · 가장 짧은 다섯 개', d:'20+25+25+30+35 = 135분이에요.',
        viz:{type:'bar', cap:210, unit:'분', rows:[{label:'회전목마', v:20},{label:'기차', v:25},{label:'회전컵', v:25},{label:'그네', v:30},{label:'범퍼카', v:35}]} },
      { t:'3단계 · 긴 기구 넣기', d:'미니코스터(50)까지 넣으면 185분이라 210분 안에 들어와요. 물놀이(60)까지 넣으면 245분이라 넘쳐요.',
        viz:{type:'check', rows:[{t:'5개 → 135분', ok:true},{t:'6개 + 코스터 → 185분', ok:true},{t:'7개 전부 → 245분 → 넘침', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c02', axis:'solve', diff:'challenge', type:'choice', kind:'예산과 인원',
    title:'2,500원으로 셋이 먹기', scene:'market',
    story:'붕어빵 1개 400원, 어묵 1개 300원, 음료 1개 500원이에요.\n나는 2,500원을 가지고 친구 둘과 함께 왔어요.\n세 사람이 똑같이 하나씩 먹을 수 있게 사려고 해요.',
    prompt:'세 사람이 똑같이 먹을 수 있는 가장 알맞은 방법은?',
    options:[
      {t:'붕어빵 3개와 어묵 3개를 산다.'},
      {t:'붕어빵 3개와 음료 3개를 산다.'},
      {t:'음료 3개만 산다.'}
    ],
    answer:0,
    hint:'세 사람이 하나씩 먹으려면 3개씩 사야 해. 각 방법의 값을 더해 2,500원과 비교해 봐.',
    explain:[
      { t:'1단계 · 방법마다 값 계산', d:'붕어빵 3개 1,200원 + 어묵 3개 900원 = 2,100원이에요.',
        viz:{type:'bar', cap:2500, unit:'원', rows:[{label:'붕어빵 3', v:1200},{label:'어묵 3', v:900}]} },
      { t:'2단계 · 다른 방법', d:'붕어빵 3개 + 음료 3개 = 1,200 + 1,500 = 2,700원이라 넘어요.',
        viz:{type:'check', rows:[{t:'붕어빵 3 + 음료 3 → 2,700원', ok:false},{t:'음료 3개만 → 1,500원, 먹을 것이 없음', ok:false}]} },
      { t:'3단계 · 확인', d:'2,100원은 2,500원 안에 들어오고, 세 사람이 붕어빵과 어묵을 하나씩 먹을 수 있어요.',
        viz:{type:'check', rows:[{t:'2,100원 ≤ 2,500원', ok:true},{t:'세 사람 하나씩', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c03', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'60분을 세 활동에 나누기', scene:'classroom',
    prompt:'모둠 발표 준비를 60분 동안 해요. 준비와 정리에 10분이 꼭 필요하고, 남은 50분을 세 활동에 나눠요. (5분 단위)',
    total:50, prep:10, step:5,
    acts:[
      {k:'plan', n:'자료 찾기', min:10, max:20, def:10, color:'#2E7D5B'},
      {k:'make', n:'그림 만들기', min:15, max:30, def:15, color:'#4B5FB0'},
      {k:'prac', n:'발표 연습', min:10, max:25, def:10, color:'#C0662A'}
    ],
    hint:'10 + 15 + 10 = 35분. 15분이 남아. 어디에 넣으면 발표가 좋아질까?',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'60 − 10 = 50분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'준비·정리', v:10},{label:'활동', v:50}]} },
      { t:'2단계 · 최소 시간', d:'자료 10 + 그림 15 + 연습 10 = 35분이에요.',
        viz:{type:'bar', cap:50, unit:'분', rows:[{label:'자료', v:10},{label:'그림', v:15},{label:'연습', v:10},{label:'남음', v:15}]} },
      { t:'3단계 · 남은 15분', d:'그림에 10분, 연습에 5분을 더 넣으면 50분이 딱 맞아요.',
        viz:{type:'check', rows:[{t:'자료 10 + 그림 25 + 연습 15 = 50', ok:true},{t:'그림 30 + 연습 10 = 50', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c04', axis:'solve', diff:'challenge', type:'choice', kind:'최단 시간',
    title:'가장 빨리 준비하려면', scene:'kitchen',
    story:'손님을 맞으려고 해요.\n• 물 끓이기 10분\n• 라면 끓이기 5분\n• 상 차리기 5분\n• 과일 썰기 8분\n물이 끓는 동안 라면을 넣을 수는 없고, 물이 끓은 뒤에 라면을 끓여요. 상 차리기는 과일 썰기와 함께 할 수 없어요.',
    prompt:'모두 끝내는 가장 짧은 시간은?',
    options:[
      {t:'20분'}, {t:'23분'}, {t:'28분'}
    ],
    answer:0,
    hint:'물 끓이는 10분 동안 과일을 썰 수 있어. 그다음 라면 5분과 상 차리기 5분을 더해 봐.',
    explain:[
      { t:'1단계 · 겹칠 수 있는 일', d:'물 끓이기(10분)와 과일 썰기(8분)는 함께 할 수 있어요.',
        viz:{type:'flow', nodes:['물 끓이기 10분','그동안 과일 8분']} },
      { t:'2단계 · 남은 일', d:'라면 5분 + 상 차리기 5분 = 10분이에요.',
        viz:{type:'bar', cap:20, unit:'분', rows:[{label:'물·과일', v:10},{label:'라면', v:5},{label:'상 차리기', v:5}]} },
      { t:'3단계 · 합치기', d:'10 + 5 + 5 = 20분이에요. 겹칠 수 있는 일을 겹치면 23분이나 28분보다 빨라요.',
        viz:{type:'check', rows:[{t:'물 10 + 라면 5 + 상 5 = 20분', ok:true},{t:'겹치지 않으면 28분', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c05', axis:'solve', diff:'challenge', type:'choice', kind:'자료 보고 고르기',
    title:'가장 빠른 길을 골라 봐', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:335,y:64,label:'학교'}]},
    story:'집에서 학교까지 네 가지 길이 있어요.\n• A: 900m, 신호등 3개\n• B: 700m, 신호등 1개, 공사 중\n• C: 800m, 신호등 2개, 그늘 없음\n• D: 1,000m, 신호등 0개\n오늘은 공사 중인 길이 막혀 있고, 해가 아주 강해요.',
    prompt:'오늘 가장 알맞은 길은?',
    options:[
      {t:'A'}, {t:'B'}, {t:'C'}, {t:'D'}
    ],
    answer:2,
    hint:'공사 중인 길은 갈 수 없어. 나머지 중 거리가 짧고 그늘을 생각해 봐.',
    explain:[
      { t:'1단계 · 갈 수 없는 길', d:'B는 공사 중이라 막혀요.',
        viz:{type:'table', head:['길','거리','상태'], rows:[['A','900m','신호 3'],['B','700m','공사 중'],['C','800m','그늘 없음'],['D','1,000m','신호 0']], hi:[1,2]} },
      { t:'2단계 · 남은 길 비교', d:'A 900m, C 800m, D 1,000m 중 C가 가장 짧아요.',
        viz:{type:'bar', cap:1000, unit:'m', rows:[{label:'A', v:900},{label:'C', v:800},{label:'D', v:1000}]} },
      { t:'3단계 · 확인', d:'해가 강하지만 거리가 가장 짧고 신호도 두 번이라 C가 알맞아요.',
        viz:{type:'check', rows:[{t:'C 800m', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c06', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'캠핑 가방 5kg', scene:'forest',
    story:'가족 캠핑을 갑니다.\n가방은 5kg까지 들 수 있어요.\n텐트와 물은 꼭 챙겨야 해요.\n과자는 1개만 넣을 수 있어요.',
    prompt:'5kg을 넘지 않게 가방을 싸 봐. (과자는 한 가지)',
    cap:5, base:[], need:['tent','water'],
    conditions:[{k:'tent', t:'텐트 꼭 챙기기'},{k:'water', t:'물 꼭 챙기기'}],
    items:[
      {k:'tent', n:'⛺ 텐트', w:2.4, line:'텐트를 챙겼어요. 잘 곳이 생겨요.'},
      {k:'water', n:'💧 물 2L', w:2.0, line:'물은 무겁지만 꼭 필요해요.'},
      {k:'snack', n:'🍪 과자', w:0.3, line:'과자는 가볍고 맛있어요.'},
      {k:'choc', n:'🍫 초콜릿', w:0.4, line:'초콜릿은 힘이 나요.'},
      {k:'chair', n:'🪑 의자', w:1.5, line:'의자는 편하지만 무거워요.'}
    ],
    hint:'텐트 2.4 + 물 2.0 = 4.4kg. 5kg까지 0.6kg이 남았어. 과자는 하나만!',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'2.4 + 2.0 = 4.4kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'텐트', v:2.4},{label:'물', v:2.0}]} },
      { t:'2단계 · 남은 무게', d:'5 − 4.4 = 0.6kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'지금까지', v:4.4},{label:'남은 무게', v:0.6}]} },
      { t:'3단계 · 과자 고르기', d:'과자 0.3kg을 넣으면 4.7kg, 초콜릿 0.4kg을 넣으면 4.8kg이에요. 둘 다 넣으면 5.1kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'과자 1개 → 4.7kg', ok:true},{t:'초콜릿 1개 → 4.8kg', ok:true},{t:'둘 다 → 5.1kg', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c07', axis:'solve', diff:'challenge', type:'choice', kind:'물 나누기',
    title:'물을 똑같이 나누려면', scene:'river',
    story:'물이 가득 든 2L 병과 빈 1L 병이 있어요.\n세 사람이 1L씩 마시려고 해요.\n물은 모두 2L이고, 컵은 200mL짜리 하나뿐이에요.',
    prompt:'세 사람이 똑같이 마시려면 한 사람이 얼마씩 마셔야 할까?',
    options:[
      {t:'약 660mL'}, {t:'1L'}, {t:'2L'}
    ],
    answer:0,
    hint:'2L를 3명이 나누면 1L보다 적어. 200mL 컵으로 몇 번인지 생각해 봐.',
    explain:[
      { t:'1단계 · 2L를 3으로', d:'2,000mL ÷ 3 ≈ 666mL예요.',
        viz:{type:'bar', cap:2000, unit:'mL', rows:[{label:'1명', v:666},{label:'2명', v:666},{label:'3명', v:666}]} },
      { t:'2단계 · 컵으로', d:'200mL 컵으로 3번이면 600mL, 조금 더 부으면 660mL쯤이에요.',
        viz:{type:'flow', nodes:['200mL','400mL','600mL','조금 더']} },
      { t:'3단계 · 확인', d:'한 사람이 1L씩 마시면 3L가 필요해 물이 모자라요.',
        viz:{type:'check', rows:[{t:'약 660mL씩', ok:true},{t:'1L씩 → 3L 필요', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c08', axis:'solve', diff:'challenge', type:'choice', kind:'일정 겹침',
    title:'두 약속을 모두 지키려면', scene:'bus',
    story:'토요일에 두 약속이 있어요.\n• 10시에 친구와 공원에서 만나기 (1시간)\n• 11시 30분에 할머니 댁에 가기 (이동 30분)\n공원에서 할머니 댁까지는 40분 걸려요.',
    prompt:'두 약속을 모두 지킬 수 있는 방법은?',
    options:[
      {t:'공원에서 30분만 놀고 10시 30분에 출발한다.'},
      {t:'공원에서 1시간 내내 놀고 11시에 출발한다.'},
      {t:'공원에 아예 가지 않고 집에 간다.'}
    ],
    answer:0,
    hint:'11시 30분에 도착하려면 몇 시에 공원을 나서야 할까?',
    explain:[
      { t:'1단계 · 출발 시각', d:'11:30 − 40분 = 10:50에 공원을 나서야 해요.',
        viz:{type:'check', rows:[{t:'10:50 출발 → 11:30 도착', ok:true}]} },
      { t:'2단계 · 공원에서 쓸 수 있는 시간', d:'10:00에 만나 10:50에 나서면 50분이에요. 1시간은 조금 넘어요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'공원', v:50},{label:'이동', v:40}]} },
      { t:'3단계 · 확인', d:'30분만 놀고 10:30에 출발하면 11:10에 도착해 여유가 있어요.',
        viz:{type:'check', rows:[{t:'10:30 출발 → 11:10 도착', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c09', axis:'solve', diff:'challenge', type:'choice', kind:'우선순위',
    title:'먼저 해야 할 일은?', scene:'safety',
    story:'집에 혼자 있는데 현관문 밖에서 낯선 사람이 문을 두드려요.\n“엄마가 보냈어요, 문 열어 줘”라고 말해요.\n집에는 엄마에게 전화할 수 있는 전화기가 있어요.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'모르는 사람이니 그냥 문을 열어 준다.'},
      {t:'문을 열지 않고 엄마에게 전화해 확인한다.'},
      {t:'무서우니 큰 소리로 노래를 부른다.'}
    ],
    answer:1,
    hint:'모르는 사람이 문을 두드릴 때 가장 안전한 행동은 무엇일까?',
    explain:[
      { t:'1단계 · 위험 확인', d:'낯선 사람이 혼자 있는 집의 문을 두드려요. 문을 열면 위험할 수 있어요.',
        viz:{type:'check', rows:[{t:'낯선 사람 → 문 열지 않기', ok:true}]} },
      { t:'2단계 · 확인 방법', d:'엄마에게 전화해 정말 보낸 사람인지 확인해요.',
        viz:{type:'flow', nodes:['문 잠금','엄마에게 전화','확인']} },
      { t:'3단계 · 확인', d:'아무리 그럴듯하게 말해도 혼자 있을 때는 확인이 먼저예요.',
        viz:{type:'check', rows:[{t:'전화로 확인', ok:true},{t:'바로 문 열기', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c10', axis:'solve', diff:'challenge', type:'open', kind:'계획 세우기',
    title:'나만의 주말 계획', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[5],caption:'토요일 하루를 계획해 봐'},
    prompt:'토요일 하루를 계획해 봐. 꼭 해야 하는 일과 하고 싶은 일을 나누고, 시간을 어떻게 쓸지 써 봐.',
    story:'토요일에는 해야 하는 일이 있어요.\n• 숙제 1시간\n• 방 청소 30분\n• 가족과 저녁 식사 1시간\n하고 싶은 일은 자전거 타기, 책 읽기, 친구 만나기예요.\n하루는 24시간이지만 자는 시간 9시간을 빼면 15시간이에요.',
    guides:['오전에는 숙제와 청소를 하고, 오후에는…','자전거 타기는 2시간, 책 읽기는 1시간…'],
    min:15, placeholder:'예: 오전 9시에 일어나 숙제를 1시간 하고, 11시에 친구를 만나…',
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
    id:'g12-solve-b11', axis:'solve', diff:'basic', type:'choice', kind:'나눠 갖기',
    title:'사탕 열두 개를 넷이 나누면?', scene:'classroom',
    story:'사탕이 12개 있어요.\n친구 3명과 나, 모두 4명이에요.\n한 사람에게 똑같이 나누어 주려고 해요.\n남는 사탕은 없어요.',
    prompt:'한 사람이 몇 개씩 받을까?',
    options:[
      {t:'3개'}, {t:'4개'}, {t:'2개'}, {t:'5개'}
    ],
    answer:0,
    hint:'12개를 4명에게 한 개씩 돌려 보면 몇 바퀴 도는지 세어 봐.',
    explain:[
      { t:'1단계 · 한 바퀴', d:'4명에게 1개씩 주면 4개를 쓰고 8개가 남아요.',
        viz:{type:'flow', nodes:['12개','4명에게 1개씩','8개 남음']} },
      { t:'2단계 · 몇 바퀴', d:'세 바퀴를 돌면 4 + 4 + 4 = 12개로 딱 맞아요.',
        viz:{type:'table', head:['바퀴','남은 사탕'], rows:[['1바퀴','8개'],['2바퀴','4개'],['3바퀴','0개']]} },
      { t:'3단계 · 확인', d:'한 사람이 3개씩 받아요.',
        viz:{type:'check', rows:[{t:'3개씩 4명 = 12개', ok:true},{t:'4개씩 4명 = 16개 → 넘음', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b12', axis:'solve', diff:'basic', type:'choice', kind:'돈 계산',
    title:'얼마가 남을까?', scene:'stationery',
    story:'연필은 400원, 지우개는 300원이에요.\n나는 2,000원을 가지고 있어요.\n연필과 지우개를 하나씩 사려고 해요.\n공책은 1,200원이에요.',
    prompt:'연필과 지우개를 사면 얼마가 남을까?',
    options:[
      {t:'1,300원'}, {t:'700원'}, {t:'1,700원'}, {t:'300원'}
    ],
    answer:0,
    hint:'먼저 2,000 − 400 − 300을 차례대로 계산해 봐.',
    explain:[
      { t:'1단계 · 쓴 돈', d:'400 + 300 = 700원을 써요.',
        viz:{type:'bar', cap:2000, unit:'원', rows:[{label:'연필', v:400},{label:'지우개', v:300}]} },
      { t:'2단계 · 남은 돈', d:'2,000 − 700 = 1,300원이에요.',
        viz:{type:'numberline', min:0, max:2000, step:500, marks:[{v:700,label:'700'},{v:1300,label:'1300'},{v:2000,label:'2000'}]} },
      { t:'3단계 · 확인', d:'남은 1,300원으로 공책 1,200원을 살 수 있어요.',
        viz:{type:'check', rows:[{t:'1,300원 남음', ok:true},{t:'공책도 살 수 있음', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b13', axis:'solve', diff:'basic', type:'choice', kind:'차례 정하기',
    title:'학교 가기 전 준비 차례', scene:'kitchen',
    story:'아침에 할 일이 네 가지 있어요.\n세수하기 10분, 밥 먹기 20분, 옷 입기 10분, 가방 챙기기 5분이에요.\n밥을 먹으면 옷에 음식이 묻을 수 있어요.\n가방은 가장 마지막에 챙겨야 해요.',
    prompt:'가장 알맞은 순서는?',
    options:[
      {t:'세수 → 밥 → 옷 → 가방'},
      {t:'밥 → 옷 → 세수 → 가방'},
      {t:'옷 → 가방 → 세수 → 밥'}
    ],
    answer:0,
    hint:'밥을 먹은 뒤에 옷을 입어야 하는 까닭을 생각해 봐.',
    explain:[
      { t:'1단계 · 조건 두 가지', d:'밥 다음에 옷, 가방은 마지막이에요.',
        viz:{type:'check', rows:[{t:'밥 → 옷', ok:true},{t:'가방 → 마지막', ok:true}]} },
      { t:'2단계 · 순서 맞추기', d:'세수로 몸을 씻고, 밥을 먹고, 옷을 입고, 가방을 챙겨요.',
        viz:{type:'flow', nodes:['세수','밥','옷','가방']} },
      { t:'3단계 · 확인', d:'걸린 시간은 10 + 20 + 10 + 5 = 45분이에요.',
        viz:{type:'bar', cap:50, unit:'분', rows:[{label:'세수', v:10},{label:'밥', v:20},{label:'옷', v:10},{label:'가방', v:5}]} }
    ]
  },
  {
    id:'g12-solve-b14', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'3kg 저울을 수평으로', scene:'market',
    prompt:'왼쪽 접시에는 3kg 추가, 오른쪽에는 1kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려서 수평으로 만들어 봐. 1kg·2kg·3kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:3, right:1, weights:[1,2,3], maxAdd:2,
    hint:'오른쪽도 3kg이 되어야 해. 지금 1kg이니 2kg만 더 올리면 돼.',
    explain:[
      { t:'1단계 · 수평의 약속', d:'양쪽 무게가 같아야 수평이에요.',
        viz:{type:'check', rows:[{t:'왼쪽 = 오른쪽', ok:true}]} },
      { t:'2단계 · 더 필요한 무게', d:'3 − 1 = 2kg을 더 올려야 해요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'왼쪽', v:3},{label:'오른쪽', v:1},{label:'더 필요', v:2}]} },
      { t:'3단계 · 조합 찾기', d:'2kg 하나를 올리면 돼요. 1kg + 1kg은 1kg 추가 하나뿐이라 안 돼요.',
        viz:{type:'check', rows:[{t:'2kg 하나', ok:true},{t:'3kg 하나 → 4kg이 됨', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b15', axis:'solve', diff:'basic', type:'choice', kind:'가까운 길',
    title:'가장 짧은 길은?', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:180,y:98,label:'공원'},{x:330,y:62,label:'도서관'}]},
    story:'집에서 도서관까지 길이 세 개 있어요.\n큰길은 800m예요.\n공원길은 600m예요.\n골목길은 700m예요.\n오늘은 세 길 모두 걸을 수 있어요.',
    prompt:'가장 짧은 길은?',
    options:[
      {t:'공원길'}, {t:'큰길'}, {t:'골목길'}
    ],
    answer:0,
    hint:'600, 700, 800을 작은 수부터 늘어놓아 봐.',
    explain:[
      { t:'1단계 · 길이 비교', d:'600 < 700 < 800이에요.',
        viz:{type:'bar', cap:900, unit:'m', rows:[{label:'공원길', v:600},{label:'골목길', v:700},{label:'큰길', v:800}]} },
      { t:'2단계 · 가장 짧은 것', d:'600m인 공원길이 가장 짧아요.',
        viz:{type:'map', pins:[{x:40,y:150,label:'집'},{x:180,y:90,label:'도서관'}]} },
      { t:'3단계 · 확인', d:'가장 작은 수가 가장 짧은 길이에요.',
        viz:{type:'check', rows:[{t:'공원길 600m', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b16', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'피크닉 가방 2kg', scene:'park',
    story:'공원 피크닉에 갑니다.\n가방은 2kg까지만 들 수 있어요.\n물과 김밥은 꼭 챙겨야 해요.',
    prompt:'2kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:2, base:[], need:['water','lunch'], conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'김밥 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:0.5, line:'물을 챙겼어요. 목이 마를 때 마셔요.'},
      {k:'lunch', n:'🍙 김밥', w:0.4, line:'김밥을 챙겼어요. 점심이 든든해요.'},
      {k:'fruit', n:'🍎 사과', w:0.3, line:'사과는 가볍고 달아요.'},
      {k:'ball',  n:'⚽ 공',   w:0.8, line:'공은 재미있지만 무거워요.'},
      {k:'book',  n:'📚 책',   w:1.0, line:'책은 두껍고 무거워요.'}
    ],
    hint:'물 0.5kg + 김밥 0.4kg = 0.9kg. 2kg까지 1.1kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'물과 김밥을 먼저 넣어요. 0.5 + 0.4 = 0.9kg이에요.',
        viz:{type:'bar', cap:2, unit:'kg', rows:[{label:'물', v:0.5},{label:'김밥', v:0.4}]} },
      { t:'2단계 · 남은 무게', d:'2 − 0.9 = 1.1kg이 남아요.',
        viz:{type:'check', rows:[{t:'남은 무게 1.1kg', ok:true}]} },
      { t:'3단계 · 더 넣을 것', d:'사과 0.3kg을 넣으면 1.2kg, 공을 넣으면 1.7kg이에요. 책은 2.2kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'사과 → 1.2kg', ok:true},{t:'책 → 2.2kg 넘음', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b17', axis:'solve', diff:'basic', type:'choice', kind:'무엇을 먼저',
    title:'무엇을 먼저 할까?', scene:'classroom',
    story:'방과 후에 할 일이 세 가지 있어요.\n숙제는 30분 걸리고 내일까지 해요.\n심부름은 10분 걸리고 엄마가 지금 기다리세요.\n만화 보기는 30분 걸려요.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'엄마가 기다리는 심부름'},
      {t:'내일까지인 숙제'},
      {t:'재미있는 만화 보기'}
    ],
    answer:0,
    hint:'다른 사람이 기다리고 있는 일인지 생각해 봐.',
    explain:[
      { t:'1단계 · 기다리는 사람', d:'심부름은 엄마가 지금 기다리고 있어요.',
        viz:{type:'check', rows:[{t:'심부름 → 기다리는 사람 있음', ok:true},{t:'숙제 → 내일까지', ok:false}]} },
      { t:'2단계 · 시간 비교', d:'심부름은 10분이면 끝나요. 먼저 하면 나머지 시간이 넉넉해요.',
        viz:{type:'bar', cap:30, unit:'분', rows:[{label:'심부름', v:10},{label:'숙제', v:30},{label:'만화', v:30}]} },
      { t:'3단계 · 확인', d:'기다리는 사람이 있는 일을 먼저 해요.',
        viz:{type:'check', rows:[{t:'심부름 먼저', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b18', axis:'solve', diff:'basic', type:'choice', kind:'똑같이 담기',
    title:'봉지에 똑같이 담으면?', scene:'market',
    story:'사탕이 9개 있어요.\n봉지가 3개 있어요.\n봉지마다 똑같은 수를 담으려고 해요.\n남는 사탕은 없게 하려고 해요.',
    prompt:'봉지마다 몇 개씩 담을 수 있을까?',
    options:[
      {t:'3개씩'}, {t:'2개씩'}, {t:'4개씩'}, {t:'5개씩'}
    ],
    answer:0,
    hint:'3개씩 담으면 봉지 세 개에 모두 몇 개가 들어갈까?',
    explain:[
      { t:'1단계 · 나누어 보기', d:'9개를 3봉지에 한 개씩 돌리면 세 바퀴예요.',
        viz:{type:'flow', nodes:['9개','3봉지','한 바퀴에 3개']} },
      { t:'2단계 · 확인 계산', d:'3개씩 3봉지 = 9개로 딱 맞아요.',
        viz:{type:'table', head:['봉지','사탕'], rows:[['1','3개'],['2','3개'],['3','3개']]} },
      { t:'3단계 · 다른 수는', d:'4개씩이면 12개가 필요해 3개가 모자라요.',
        viz:{type:'check', rows:[{t:'3개씩 → 9개', ok:true},{t:'4개씩 → 12개 필요', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-b19', axis:'solve', diff:'basic', type:'choice', kind:'도움 요청',
    title:'엄마를 잃어버렸다면', scene:'market',
    story:'마트에서 엄마를 잃어버렸어요.\n사람이 아주 많아요.\n나는 엄마의 전화번호를 외우고 있어요.\n마트 입구에는 계산대와 안내 데스크가 있어요.',
    prompt:'가장 알맞은 행동은?',
    options:[
      {t:'안내 데스크에 가서 말한다'},
      {t:'혼자 마트 밖으로 나간다'},
      {t:'아무 말 없이 기다린다'}
    ],
    answer:0,
    hint:'사람이 많은 곳에서 도움을 줄 수 있는 어른은 어디에 있을까?',
    explain:[
      { t:'1단계 · 안전한 곳', d:'안내 데스크와 계산대는 직원이 있는 곳이에요.',
        viz:{type:'check', rows:[{t:'안내 데스크 → 직원 있음', ok:true},{t:'마트 밖 → 도와줄 사람 없음', ok:false}]} },
      { t:'2단계 · 알려 줄 것', d:'엄마 이름과 전화번호를 말하면 빨리 찾을 수 있어요.',
        viz:{type:'flow', nodes:['직원에게 말함','이름·번호 알림','방송으로 찾음']} },
      { t:'3단계 · 확인', d:'혼자 나가면 더 위험해요. 직원에게 말하는 것이 가장 알맞아요.',
        viz:{type:'check', rows:[{t:'안내 데스크에 말하기', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-b20', axis:'solve', diff:'basic', type:'choice', kind:'시간 계산',
    title:'몇 시에 나가야 할까?', scene:'bus',
    story:'학교에 8시까지 가야 해요.\n집에서 학교까지 15분 걸려요.\n지금은 7시 40분이에요.\n준비는 다 끝났어요.',
    prompt:'늦지 않으려면 몇 시에 나가야 할까?',
    options:[
      {t:'7시 45분'}, {t:'7시 55분'}, {t:'8시 15분'}, {t:'7시 30분'}
    ],
    answer:0,
    hint:'8시에서 15분을 빼면 몇 시일까?',
    explain:[
      { t:'1단계 · 걸리는 시간', d:'집에서 학교까지 15분이에요.',
        viz:{type:'check', rows:[{t:'15분 걸림', ok:true}]} },
      { t:'2단계 · 거꾸로 계산', d:'8시 − 15분 = 7시 45분이에요.',
        viz:{type:'numberline', min:40, max:60, step:5, marks:[{v:45,label:'7:45'},{v:60,label:'8:00'}]} },
      { t:'3단계 · 확인', d:'7시 55분에 나가면 8시 10분에 닿아 늦어요.',
        viz:{type:'check', rows:[{t:'7시 45분 출발', ok:true},{t:'7시 55분 → 8시 10분 도착', ok:false}]} }
    ]
  },

  /* ================= 탄탄 11~20 ================= */
  {
    id:'g12-solve-s11', axis:'solve', diff:'solid', type:'choice', kind:'예산 안에서',
    title:'가장 많이 살 수 있는 조합', scene:'stationery',
    story:'문구점에서 세 가지를 고르려고 해요.\n공책 1,500원, 연필 1,200원, 지우개 800원이에요.\n가위는 2,400원이에요.\n나는 5,000원을 가지고 있어요.',
    prompt:'5,000원을 넘지 않으면서 가장 많은 돈을 쓴 조합은?',
    options:[
      {t:'공책, 연필, 지우개'},
      {t:'공책, 가위, 연필'},
      {t:'가위, 지우개, 공책'}
    ],
    answer:2,
    hint:'보기마다 세 물건의 값을 더해 5,000원과 견주어 봐.',
    explain:[
      { t:'1단계 · 보기별 합계', d:'공책+연필+지우개 = 3,500원, 공책+가위+연필 = 5,100원, 가위+지우개+공책 = 4,700원이에요.',
        viz:{type:'table', head:['조합','합계'], rows:[['공책·연필·지우개','3,500원'],['공책·가위·연필','5,100원'],['가위·지우개·공책','4,700원']]} },
      { t:'2단계 · 넘는 것 지우기', d:'5,100원은 5,000원을 넘어서 살 수 없어요.',
        viz:{type:'check', rows:[{t:'5,100원 → 넘음', ok:false},{t:'3,500원 → 살 수 있음', ok:true},{t:'4,700원 → 살 수 있음', ok:true}]} },
      { t:'3단계 · 가장 많이 사는 것', d:'살 수 있는 둘 중 4,700원을 쓴 조합이 더 많아요. 남는 돈은 300원이에요.',
        viz:{type:'bar', cap:5000, unit:'원', rows:[{label:'가위', v:2400},{label:'지우개', v:800},{label:'공책', v:1500}]} }
    ]
  },
  {
    id:'g12-solve-s12', axis:'solve', diff:'solid', type:'choice', kind:'시간 맞추기',
    title:'미술학원 가는 출발 시각', scene:'bus',
    story:'미술학원은 10시에 시작해요.\n버스를 타면 20분, 정류장까지 걷는 데 10분 걸려요.\n수업 5분 전에는 도착해야 해요.\n지금은 9시 20분이에요.',
    prompt:'몇 시에 집에서 나가야 할까?',
    options:[
      {t:'9시 25분'}, {t:'9시 35분'}, {t:'9시 40분'}, {t:'9시 15분'}
    ],
    answer:0,
    hint:'걷기 10분 + 버스 20분을 먼저 더해 봐.',
    explain:[
      { t:'1단계 · 걸리는 시간', d:'10 + 20 = 30분이에요.',
        viz:{type:'bar', cap:40, unit:'분', rows:[{label:'걷기', v:10},{label:'버스', v:20}]} },
      { t:'2단계 · 도착해야 할 때', d:'10시 5분 전은 9시 55분이에요.',
        viz:{type:'check', rows:[{t:'9시 55분까지 도착', ok:true}]} },
      { t:'3단계 · 출발 시각', d:'9시 55분 − 30분 = 9시 25분이에요.',
        viz:{type:'numberline', min:20, max:60, step:5, marks:[{v:25,label:'9:25'},{v:55,label:'9:55'}]} }
    ]
  },
  {
    id:'g12-solve-s13', axis:'solve', diff:'solid', type:'booth', kind:'시간 나누기',
    title:'30분을 세 활동에 나누기', scene:'classroom',
    story:'모둠 발표를 30분 동안 해요.\n준비 확인, 발표, 질문받기 세 활동을 해요.\n세 활동 시간을 더하면 꼭 30분이 되어야 해요.',
    prompt:'30분을 세 활동에 나누어 봐. 5분 단위로 맞춰 봐.',
    total:30, prep:0, step:5,
    acts:[
      {k:'quiz', n:'준비 확인', min:5, max:10, def:5, color:'#2E7D5B'},
      {k:'talk', n:'발표', min:10, max:15, def:10, color:'#4B5FB0'},
      {k:'ask',  n:'질문받기', min:10, max:15, def:10, color:'#C0662A'}
    ],
    hint:'지금 합은 5 + 10 + 10 = 25분이야. 5분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 25분이에요.',
        viz:{type:'bar', cap:30, unit:'분', rows:[{label:'준비', v:5},{label:'발표', v:10},{label:'질문', v:10}]} },
      { t:'2단계 · 모자란 시간', d:'30 − 25 = 5분을 어느 활동에 더할지 정해요.',
        viz:{type:'check', rows:[{t:'5분 더 필요', ok:true}]} },
      { t:'3단계 · 확인', d:'발표를 15분으로 늘리면 5 + 15 + 10 = 30분이에요.',
        viz:{type:'check', rows:[{t:'준비 5, 발표 15, 질문 10', ok:true},{t:'합 30분', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s14', axis:'solve', diff:'solid', type:'choice', kind:'조건 맞추기',
    title:'상자에 들어갈 물건은?', scene:'kitchen',
    story:'상자의 긴 쪽 길이는 30cm예요.\n책은 25cm, 우산은 60cm, 자는 30cm예요.\n상자 뚜껑은 닫아야 해요.\n상자 높이는 10cm예요.',
    prompt:'상자에 넣을 수 있는 것은?',
    options:[
      {t:'책과 자'}, {t:'우산과 책'}, {t:'우산과 자'}
    ],
    answer:0,
    hint:'상자의 길이 30cm보다 긴 물건은 들어갈 수 없어.',
    explain:[
      { t:'1단계 · 길이 비교', d:'책 25cm와 자 30cm는 30cm 이하예요. 우산은 60cm예요.',
        viz:{type:'table', head:['물건','길이','들어가나'], rows:[['책','25cm','들어감'],['자','30cm','딱 맞음'],['우산','60cm','안 들어감']]} },
      { t:'2단계 · 탈락 찾기', d:'우산이 들어간 보기는 모두 틀려요.',
        viz:{type:'check', rows:[{t:'우산 포함 → 탈락', ok:false}]} },
      { t:'3단계 · 확인', d:'책과 자가 들어가는 조합이에요.',
        viz:{type:'check', rows:[{t:'책과 자', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s15', axis:'solve', diff:'solid', type:'choice', kind:'순서 최적화',
    title:'교실 청소 순서', scene:'classroom',
    story:'교실을 청소해요.\n정리하기 5분, 빗자루질 10분, 걸레질 15분이 걸려요.\n걸레질은 바닥을 다 쓴 뒤에 해야 해요.\n정리하지 않으면 빗자루질을 할 수 없어요.',
    prompt:'가장 알맞은 순서는?',
    options:[
      {t:'정리 → 빗자루 → 걸레'},
      {t:'걸레 → 정리 → 빗자루'},
      {t:'빗자루 → 걸레 → 정리'}
    ],
    answer:0,
    hint:'물건이 바닥에 있으면 빗자루질을 할 수 없어.',
    explain:[
      { t:'1단계 · 조건 두 가지', d:'정리 후 빗자루, 바닥을 쓴 뒤 걸레예요.',
        viz:{type:'check', rows:[{t:'정리 → 빗자루', ok:true},{t:'빗자루 → 걸레', ok:true}]} },
      { t:'2단계 · 시간', d:'5 + 10 + 15 = 30분이 걸려요.',
        viz:{type:'bar', cap:30, unit:'분', rows:[{label:'정리', v:5},{label:'빗자루', v:10},{label:'걸레', v:15}]} },
      { t:'3단계 · 확인', d:'정리 → 빗자루 → 걸레 순서가 조건을 모두 지켜요.',
        viz:{type:'flow', nodes:['정리','빗자루','걸레']} }
    ]
  },
  {
    id:'g12-solve-s16', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'6kg 저울을 수평으로', scene:'market',
    prompt:'왼쪽 접시에는 6kg 추가, 오른쪽에는 2kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려 수평으로 만들어 봐. 1kg·2kg·3kg·4kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:6, right:2, weights:[1,2,3,4], maxAdd:2,
    hint:'오른쪽은 6kg이 되어야 해. 2kg이 있으니 4kg을 더 채워야 해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'6 − 2 = 4kg이에요.',
        viz:{type:'bar', cap:6, unit:'kg', rows:[{label:'왼쪽', v:6},{label:'오른쪽', v:2},{label:'더 필요', v:4}]} },
      { t:'2단계 · 두 가지 방법', d:'4kg 하나를 올리거나, 1kg + 3kg을 올려요.',
        viz:{type:'check', rows:[{t:'4kg 하나', ok:true},{t:'1kg + 3kg', ok:true}]} },
      { t:'3단계 · 확인', d:'2kg + 2kg은 2kg 추가가 하나뿐이라 안 돼요.',
        viz:{type:'check', rows:[{t:'2kg 두 개 → 불가', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s17', axis:'solve', diff:'solid', type:'choice', kind:'거리 계산',
    title:'왕복 거리는 몇 m?', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:175,y:102,label:'공원'},{x:320,y:66,label:'도서관'}]},
    story:'집에서 공원까지 400m예요.\n공원에서 도서관까지 300m예요.\n나는 집에서 공원을 지나 도서관에 갔다가\n같은 길로 집에 돌아올 거예요.',
    prompt:'모두 몇 m를 걷게 될까?',
    options:[
      {t:'1,400m'}, {t:'700m'}, {t:'1,100m'}, {t:'800m'}
    ],
    answer:0,
    hint:'한쪽 길의 합을 먼저 구하고, 두 번 걷는 것을 잊지 마.',
    explain:[
      { t:'1단계 · 한쪽 길', d:'400 + 300 = 700m예요.',
        viz:{type:'map', pins:[{x:40,y:150,label:'집'},{x:110,y:100,label:'공원'},{x:190,y:130,label:'도서관'}]} },
      { t:'2단계 · 왕복', d:'700 × 2 = 1,400m예요.',
        viz:{type:'flow', nodes:['700m','갔다가','700m','합 1,400m']} },
      { t:'3단계 · 확인', d:'한쪽만 세면 700m에서 그쳐요.',
        viz:{type:'check', rows:[{t:'1,400m', ok:true},{t:'700m → 편도만', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s18', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'할머니 댁 가방 2.5kg', scene:'farm',
    story:'할머니 댁에 하루 다녀옵니다.\n가방은 2.5kg까지만 들 수 있어요.\n가방 자체의 무게가 0.6kg이에요.\n과일과 물은 꼭 챙겨야 해요.',
    prompt:'2.5kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:2.5, base:[{k:'bag', w:0.6}], need:['fruit','water'], conditions:[{k:'fruit', t:'과일 꼭 챙기기'},{k:'water', t:'물 꼭 챙기기'}],
    items:[
      {k:'fruit', n:'🍎 과일', w:0.8, line:'과일을 챙겼어요. 할머니와 나눠 먹어요.'},
      {k:'water', n:'💧 물', w:0.5, line:'물을 챙겼어요.'},
      {k:'umbrella', n:'☂️ 우산', w:0.4, line:'우산은 가볍고 비를 막아 줘요.'},
      {k:'game', n:'🎮 게임기', w:1.2, line:'게임기는 재미있지만 무거워요.'},
      {k:'shoes', n:'👟 운동화', w:1.0, line:'운동화는 부피가 커요.'}
    ],
    hint:'가방 0.6 + 과일 0.8 + 물 0.5 = 1.9kg이야. 2.5kg까지 0.6kg 남았어.',
    explain:[
      { t:'1단계 · 가방 자체 무게', d:'가방 0.6kg을 먼저 넣고 시작해요.',
        viz:{type:'bar', cap:2.5, unit:'kg', rows:[{label:'가방', v:0.6}]} },
      { t:'2단계 · 꼭 챙길 것', d:'과일과 물을 넣으면 0.6 + 0.8 + 0.5 = 1.9kg이에요.',
        viz:{type:'check', rows:[{t:'가방+과일+물 = 1.9kg', ok:true}]} },
      { t:'3단계 · 하나 더', d:'우산 0.4kg을 넣으면 2.3kg으로 괜찮아요. 게임기는 3.1kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'우산 → 2.3kg', ok:true},{t:'게임기 → 3.1kg', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-s19', axis:'solve', diff:'solid', type:'choice', kind:'계획 바꾸기',
    title:'버스가 오지 않는다면', scene:'bus',
    story:'10시에 도서관에서 친구를 만나기로 했어요.\n9시 30분에 버스 정류장에 나왔어요.\n안내 방송이 “이 노선은 오늘 운행하지 않습니다”라고 했어요.\n지하철역은 걸어서 12분 거리예요.',
    prompt:'지금 가장 알맞은 행동은?',
    options:[
      {t:'지하철역으로 걸어간다'},
      {t:'친구를 만나지 않는다'},
      {t:'정류장에서 계속 기다린다'}
    ],
    answer:0,
    hint:'버스가 오지 않는다면 다른 길을 찾아야 해.',
    explain:[
      { t:'1단계 · 남은 시간', d:'9시 30분에서 10시까지 30분이 있어요. 지하철역까지 12분이면 충분해요.',
        viz:{type:'bar', cap:30, unit:'분', rows:[{label:'남은 시간', v:30},{label:'걸어가기', v:12}]} },
      { t:'2단계 · 버릴 것과 살릴 것', d:'기다리면 약속을 못 지켜요. 다른 교통수단을 찾아요.',
        viz:{type:'check', rows:[{t:'계속 기다림 → 늦음', ok:false},{t:'지하철 → 갈 수 있음', ok:true}]} },
      { t:'3단계 · 확인', d:'지하철역으로 걸어가는 것이 가장 알맞아요.',
        viz:{type:'check', rows:[{t:'지하철로 간다', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-s20', axis:'solve', diff:'solid', type:'choice', kind:'역할 나누기',
    title:'네 명이 네 역할 맡기', scene:'classroom',
    story:'모둠은 네 명이고 역할은 네 가지예요.\n발표, 기록, 준비물, 시간 지키기가 있어요.\n가온이는 말하기를 좋아해요.\n민서는 글씨가 또박또박해요.\n지호는 손이 빠르고, 유진이는 시계를 자주 봐요.',
    prompt:'가장 알맞게 짝지은 것은?',
    options:[
      {t:'가온-발표, 민서-기록'},
      {t:'가온-기록, 민서-발표'},
      {t:'가온-준비물, 민서-시간'}
    ],
    answer:0,
    hint:'좋아하는 것과 잘하는 것을 역할에 맞춰 봐.',
    explain:[
      { t:'1단계 · 사람의 특징', d:'가온이는 말하기, 민서는 글씨, 지호는 손 빠름, 유진이는 시계예요.',
        viz:{type:'table', head:['사람','잘하는 것'], rows:[['가온','말하기'],['민서','글씨'],['지호','손 빠름'],['유진','시간 보기']]} },
      { t:'2단계 · 역할 연결', d:'말하기 좋아하는 사람은 발표, 글씨가 좋은 사람은 기록이에요.',
        viz:{type:'check', rows:[{t:'가온 → 발표', ok:true},{t:'민서 → 기록', ok:true}]} },
      { t:'3단계 · 확인', d:'특징과 역할을 바르게 이은 보기가 답이에요.',
        viz:{type:'check', rows:[{t:'가온-발표, 민서-기록', ok:true}]} }
    ]
  },

  /* ================= 도전 11~20 ================= */
  {
    id:'g12-solve-c11', axis:'solve', diff:'challenge', type:'choice', kind:'예산과 인원',
    title:'4,500원으로 셋이 먹기', scene:'market',
    story:'나는 4,500원을 가지고 있어요.\n우리 셋이 간식을 하나씩 먹으려고 해요.\n김밥 1,200원, 라면 1,500원, 만두 1,000원이에요.\n동생은 매운 라면을 먹지 못해요.',
    prompt:'세 사람이 하나씩 먹을 수 있는 가장 알맞은 방법은?',
    options:[
      {t:'김밥 둘과 만두 하나를 산다'},
      {t:'김밥 하나와 라면 둘을 산다'},
      {t:'라면 둘과 만두 둘을 산다'}
    ],
    answer:0,
    hint:'동생이 라면을 못 먹는다는 조건을 먼저 지워 봐.',
    explain:[
      { t:'1단계 · 보기별 값', d:'김밥 둘+만두 하나 = 3,400원, 김밥 하나+라면 둘 = 4,200원, 라면 둘+만두 둘 = 5,000원이에요.',
        viz:{type:'table', head:['조합','값'], rows:[['김밥2+만두1','3,400원'],['김밥1+라면2','4,200원'],['라면2+만두2','5,000원']]} },
      { t:'2단계 · 조건 두 가지', d:'동생이 라면을 못 먹으니 라면이 든 보기는 모두 탈락이에요. 라면 둘+만두 둘은 값도 넘어요.',
        viz:{type:'check', rows:[{t:'라면 포함 → 탈락', ok:false},{t:'5,000원 → 넘음', ok:false}]} },
      { t:'3단계 · 남는 보기', d:'김밥 둘과 만두 하나는 3,400원으로 셋이 먹을 수 있어요.',
        viz:{type:'check', rows:[{t:'김밥 둘과 만두 하나', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c12', axis:'solve', diff:'challenge', type:'choice', kind:'최단 시간',
    title:'가장 빨리 끝내는 방법', scene:'kitchen',
    story:'세탁기를 돌리는 데 40분이 걸려요.\n세탁기가 도는 동안 청소를 할 수 있어요.\n청소는 20분, 설거지는 15분이에요.\n세탁기가 끝나면 빨래를 널어야 하고, 10분이 걸려요.',
    prompt:'세 가지를 모두 끝내는 데 가장 짧게 걸리는 시간은?',
    options:[
      {t:'50분'}, {t:'75분'}, {t:'85분'}, {t:'40분'}
    ],
    answer:0,
    hint:'세탁기가 도는 동안 할 수 있는 일은 시간이 겹쳐요.',
    explain:[
      { t:'1단계 · 겹칠 수 있는 일', d:'청소 20분 + 설거지 15분 = 35분은 세탁기 40분 안에 들어가요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'세탁기', v:40},{label:'청소', v:20},{label:'설거지', v:15}]} },
      { t:'2단계 · 겹치지 않는 일', d:'빨래 널기는 세탁기가 끝난 뒤에 해요. 10분이 더 필요해요.',
        viz:{type:'check', rows:[{t:'40 + 10 = 50분', ok:true}]} },
      { t:'3단계 · 확인', d:'모든 시간을 더하면 85분이지만, 겹치는 35분을 빼면 50분이에요.',
        viz:{type:'check', rows:[{t:'50분', ok:true},{t:'85분 → 두 번 셈', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c13', axis:'solve', diff:'challenge', type:'choice', kind:'최소 이동',
    title:'어느 쪽을 먼저 들를까?', scene:'map',
    sceneParams:{pins:[{x:46,y:128,label:'은행'},{x:130,y:118,label:'우체국'},{x:225,y:96,label:'약국'},{x:330,y:64,label:'집'}]},
    story:'은행에서 나와 우체국과 약국을 들른 뒤 집에 가요.\n은행-우체국 200m, 우체국-약국 250m, 약국-집 400m예요.\n은행-약국은 500m, 우체국-집은 450m예요.\n세 곳을 모두 들러야 해요.',
    prompt:'집에 가장 가까운 길은?',
    options:[
      {t:'우체국을 먼저 들른다'},
      {t:'약국을 먼저 들른다'},
      {t:'두 길의 길이가 같다'}
    ],
    answer:0,
    hint:'두 길의 거리를 각각 더해서 견주어 봐.',
    explain:[
      { t:'1단계 · 우체국 먼저', d:'200 + 250 + 400 = 850m예요.',
        viz:{type:'flow', nodes:['은행','우체국','약국','집']} },
      { t:'2단계 · 약국 먼저', d:'500 + 250 + 450 = 1,200m예요.',
        viz:{type:'table', head:['길','거리'], rows:[['우체국 먼저','850m'],['약국 먼저','1,200m']]} },
      { t:'3단계 · 확인', d:'850m가 1,200m보다 짧아요. 우체국을 먼저 들러요.',
        viz:{type:'map', pins:[{x:40,y:150,label:'은행'},{x:100,y:110,label:'우체국'},{x:160,y:130,label:'약국'},{x:210,y:90,label:'집'}]} }
    ]
  },
  {
    id:'g12-solve-c14', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'소풍 가방 3kg, 조건 셋', scene:'park',
    story:'소풍 가방은 3kg까지만 들 수 있어요.\n가방 자체가 0.4kg이에요.\n물, 김밥, 우비는 꼭 챙겨야 해요.\n우비는 비가 와도 가방 안 물건이 젖지 않게 해 줘요.',
    prompt:'3kg을 넘지 않게 가방을 싸 봐. 꼭 챙길 것을 모두 넣어야 해.',
    cap:3, base:[{k:'bag', w:0.4}], need:['water','lunch','raincoat'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'김밥 꼭 챙기기'},{k:'raincoat', t:'우비 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:0.5, line:'물을 챙겼어요.'},
      {k:'lunch', n:'🍙 김밥', w:0.6, line:'김밥을 챙겼어요.'},
      {k:'raincoat', n:'🧥 우비', w:0.7, line:'우비를 챙겼어요. 갑자기 비가 와도 걱정 없어요.'},
      {k:'ball', n:'⚽ 공', w:0.9, line:'공은 신나지만 무거워요.'},
      {k:'camera', n:'📷 사진기', w:1.1, line:'사진기는 값지고 무거워요.'}
    ],
    hint:'가방 0.4 + 물 0.5 + 김밥 0.6 + 우비 0.7 = 2.2kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 세 가지', d:'물, 김밥, 우비를 모두 넣어요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'가방', v:0.4},{label:'물', v:0.5},{label:'김밥', v:0.6},{label:'우비', v:0.7}]} },
      { t:'2단계 · 지금 무게', d:'0.4 + 0.5 + 0.6 + 0.7 = 2.2kg이에요. 0.8kg이 남아요.',
        viz:{type:'check', rows:[{t:'2.2kg → 0.8kg 남음', ok:true}]} },
      { t:'3단계 · 하나 더 넣으면', d:'공 0.9kg은 3.1kg이 되어 넘어요. 남은 0.8kg 안에는 아무것도 더 넣기 어려워요.',
        viz:{type:'check', rows:[{t:'공 → 3.1kg 넘음', ok:false},{t:'꼭 챙길 것만 2.2kg', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c15', axis:'solve', diff:'challenge', type:'choice', kind:'용량 나누기',
    title:'주스를 나누고 남는 양', scene:'river',
    story:'주스가 1.5L(1,500mL) 있어요.\n컵은 250mL짜리예요.\n다섯 명에게 한 컵씩 주려고 해요.\n컵에 가득 담아 나눠 줘요.',
    prompt:'다섯 컵을 나눠 주고 남는 주스는 얼마일까?',
    options:[
      {t:'한 컵'}, {t:'두 컵'}, {t:'반 컵'}, {t:'세 컵'}
    ],
    answer:0,
    hint:'250mL씩 다섯 번이면 몇 mL를 쓰는지 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 나눠 준 양', d:'250 × 5 = 1,250mL예요.',
        viz:{type:'bar', cap:1500, unit:'mL', rows:[{label:'다섯 컵', v:1250}]} },
      { t:'2단계 · 남는 양', d:'1,500 − 1,250 = 250mL예요.',
        viz:{type:'check', rows:[{t:'250mL 남음', ok:true}]} },
      { t:'3단계 · 확인', d:'250mL는 컵 한 개에 꼭 맞아요.',
        viz:{type:'check', rows:[{t:'남는 양 = 한 컵', ok:true},{t:'반 컵 → 125mL', ok:false}]} }
    ]
  },
  {
    id:'g12-solve-c16', axis:'solve', diff:'challenge', type:'choice', kind:'일정 겹침',
    title:'피아노와 축구, 둘 다 갈 수 있을까?', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[5],caption:'토요일 오후 일정'},
    story:'토요일에 피아노 교습이 4시부터 5시까지 있어요.\n축구 경기는 4시 30분부터 6시까지예요.\n두 곳은 걸어서 15분 거리예요.\n나는 둘 다 가고 싶어요.',
    prompt:'이 글에서 알 수 있는 것은?',
    options:[
      {t:'두 약속 시간이 겹쳐서 다 갈 수 없다'},
      {t:'피아노를 쉬면 축구도 못 한다'},
      {t:'두 곳이 걸어서 갈 수 없다'}
    ],
    answer:0,
    hint:'두 시간을 종이에 나란히 그려 겹치는 부분을 찾아봐.',
    explain:[
      { t:'1단계 · 시간 늘어놓기', d:'피아노 4~5시, 축구 4시 30분~6시예요.',
        viz:{type:'table', head:['약속','시간'], rows:[['피아노','4:00~5:00'],['축구','4:30~6:00']]} },
      { t:'2단계 · 겹치는 때', d:'4시 30분부터 5시까지가 겹쳐요. 그때 두 곳에 있을 수 없어요.',
        viz:{type:'check', rows:[{t:'4:30~5:00 겹침', ok:true}]} },
      { t:'3단계 · 확인', d:'하나를 고르거나 시간을 바꿔야 해요.',
        viz:{type:'check', rows:[{t:'겹쳐서 다 갈 수 없음', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c17', axis:'solve', diff:'challenge', type:'choice', kind:'우선순위',
    title:'동생이 다쳤을 때 먼저 할 일', scene:'safety',
    story:'엄마가 잠깐 나가셨어요.\n동생이 넘어져 이마에서 피가 나요.\n냉장고에는 아이스팩이 있고, 전화는 거실에 있어요.\n문은 잠겨 있고 초인종이 울려요.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'동생의 상처를 살피고 어른께 알린다'},
      {t:'초인종을 확인하러 간다'},
      {t:'아이스팩부터 찾아 둔다'}
    ],
    answer:0,
    hint:'사람이 다치는 일과 다른 일 중 무엇이 더 급할까?',
    explain:[
      { t:'1단계 · 급한 정도 비교', d:'피가 나는 상처는 가장 급해요. 초인종과 아이스팩은 그다음이에요.',
        viz:{type:'check', rows:[{t:'상처 → 가장 급함', ok:true},{t:'초인종 → 나중', ok:false}]} },
      { t:'2단계 · 어른에게 알리기', d:'상처를 살피고 바로 엄마나 이웃 어른에게 알려요.',
        viz:{type:'flow', nodes:['상처 확인','어른께 알림','도움 받음']} },
      { t:'3단계 · 확인', d:'아픈 사람을 먼저 돕는 것이 가장 알맞아요.',
        viz:{type:'check', rows:[{t:'동생부터 돕는다', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c18', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'5시간에 5개 타기', scene:'playground',
    story:'놀이공원에서 5시간을 쓸 수 있어요.\n점심 먹는 데 30분이 필요해요.\n기구는 다섯 개 이상 타야 해요.\n기구마다 기다리는 시간이 달라요.',
    prompt:'5시간 안에 점심을 먹고 기구 5개를 타려면 무엇을 골라야 할까?',
    limit:300, lunch:30, minRides:5,
    rides:[
      {k:'carousel', n:'회전목마', m:30},
      {k:'train', n:'기차', m:35},
      {k:'cup', n:'컵회전', m:40},
      {k:'swing', n:'그네', m:45},
      {k:'slide', n:'미끄럼틀', m:50},
      {k:'coaster', n:'롤러코스터', m:90}
    ],
    hint:'점심 30분을 빼면 기구에 쓸 수 있는 시간은 270분이야.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'300 − 30 = 270분이에요.',
        viz:{type:'bar', cap:300, unit:'분', rows:[{label:'전체', v:300},{label:'점심', v:30},{label:'기구', v:270}]} },
      { t:'2단계 · 짧은 기구부터', d:'30+35+40+45+50 = 200분이에요. 다섯 개를 타도 70분이 남아요.',
        viz:{type:'table', head:['기구','시간'], rows:[['회전목마','30분'],['기차','35분'],['컵회전','40분'],['그네','45분'],['미끄럼틀','50분']]} },
      { t:'3단계 · 확인', d:'롤러코스터 90분을 넣어도 90+30+35+40+45 = 240분이라 다섯 개를 탈 수 있어요. 두 방법 모두 270분 안에 들어요.',
        viz:{type:'check', rows:[{t:'짧은 5개 → 200분', ok:true},{t:'코스터 포함 → 240분', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c19', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'50분을 세 활동에 나누기', scene:'classroom',
    story:'동아리 시간이 50분이에요.\n소개, 만들기, 정리 세 활동을 해요.\n세 활동 시간을 더하면 꼭 50분이 되어야 해요.\n5분 단위로 정해요.',
    prompt:'50분을 세 활동에 나누어 봐. 5분 단위로 맞춰 봐.',
    total:50, prep:0, step:5,
    acts:[
      {k:'intro', n:'소개', min:5, max:15, def:10, color:'#2E7D5B'},
      {k:'make', n:'만들기', min:20, max:30, def:20, color:'#4B5FB0'},
      {k:'clean', n:'정리', min:10, max:15, def:10, color:'#C0662A'}
    ],
    hint:'지금 합은 10 + 20 + 10 = 40분이야. 10분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 40분이에요.',
        viz:{type:'bar', cap:50, unit:'분', rows:[{label:'소개', v:10},{label:'만들기', v:20},{label:'정리', v:10}]} },
      { t:'2단계 · 모자란 시간', d:'50 − 40 = 10분이에요.',
        viz:{type:'check', rows:[{t:'10분 더 필요', ok:true}]} },
      { t:'3단계 · 나누기', d:'만들기를 30분으로 늘리면 10 + 30 + 10 = 50분이에요.',
        viz:{type:'check', rows:[{t:'소개 10, 만들기 30, 정리 10', ok:true},{t:'합 50분', ok:true}]} }
    ]
  },
  {
    id:'g12-solve-c20', axis:'solve', diff:'challenge', type:'open', kind:'계획 세우기',
    title:'겨울 방학 하루 계획', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[],caption:'겨울 방학 하루'},
    prompt:'겨울 방학 하루를 계획해 봐. 아침·점심·저녁에 무엇을 할지와 왜 그렇게 정했는지 써 봐.',
    story:'방학 동안 지켜야 할 것이 있어요.\n숙제는 하루 40분, 책 읽기는 30분이에요.\n눈이 오면 밖에서 놀고 싶어요.\n엄마는 저녁 7시까지는 집에 있으라고 하셨어요.',
    guides:['“아침에는 ○○을 할 거예요. 왜냐하면…”','“눈이 오면 계획을 이렇게 바꿀 거예요.”'],
    min:20, placeholder:'예: 아침에는 숙제를 40분 하고 책을 30분 읽을 거예요. 왜냐하면 저녁에 눈이 오면 놀러 나가고 싶기 때문이에요.',
    explain:[
      { t:'1단계 · 꼭 해야 할 것', d:'숙제 40분과 책 읽기 30분을 먼저 정해요.',
        viz:{type:'bar', cap:90, unit:'분', rows:[{label:'숙제', v:40},{label:'책', v:30}]} },
      { t:'2단계 · 바뀔 수 있는 것', d:'눈이 오면 밖에서 노는 시간을 넣고 다른 일을 옮겨요.',
        viz:{type:'check', rows:[{t:'바뀌는 날을 정해 둠', ok:true}]} },
      { t:'3단계 · 지킬 수 있게', d:'시간을 적어 두고 저녁 7시 전에 집에 오는 약속을 넣어요.',
        viz:{type:'check', rows:[{t:'시각을 적어 둠', ok:true},{t:'약속 시간을 지킴', ok:true}]} }
    ]
  }
  ]
};
})();
