/* ============================================================
   생각탐험대 v4 · 숲(초5·6) 문제해결력 뱅크 — 60문항
   기본 20 · 탄탄 20 · 도전 20 / 100% 오리지널 창작
   ============================================================ */
(function(){
window.TE_BANKS = window.TE_BANKS || {};
window.TE_BANKS['g56-solve'] = {
  key:'g56-solve', track:'g56', axis:'solve', grade:'초5·6', stage:'숲',
  title:'숲 문제해결력',
  items:[

  /* ================= 기본 10 ================= */
  {
    id:'g56-solve-b01', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'현장 학습 가방 4kg', scene:'bus',
    story:'현장 학습 가방은 4kg까지 들 수 있어요.\n물과 도시락은 꼭 챙겨야 해요.',
    prompt:'4kg을 넘지 않게 가방을 싸 봐.',
    cap:4, base:[], need:['water','lunch'], conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물 1L', w:1.0, line:'물을 챙겼어요.'},
      {k:'lunch', n:'🍱 도시락', w:0.8, line:'도시락을 챙겼어요.'},
      {k:'map', n:'🗺️ 지도', w:0.2, line:'지도는 가벼워요.'},
      {k:'snack', n:'🍪 간식', w:0.3, line:'간식은 힘이 나요.'},
      {k:'camera', n:'📷 카메라', w:0.9, line:'카메라는 조금 무거워요.'},
      {k:'mat', n:'🧺 돗자리', w:1.2, line:'돗자리는 넓어요.'}
    ],
    hint:'물 1.0 + 도시락 0.8 = 1.8kg. 4kg까지 2.2kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'1.0 + 0.8 = 1.8kg이에요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'물', v:1.0},{label:'도시락', v:0.8}]} },
      { t:'2단계 · 남은 무게', d:'4 − 1.8 = 2.2kg이에요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'지금까지', v:1.8},{label:'남은 무게', v:2.2}]} },
      { t:'3단계 · 조합', d:'돗자리(1.2)+카메라(0.9)+간식(0.3)을 넣으면 4.2kg이라 넘어요. 돗자리+간식+지도는 3.5kg이에요.',
        viz:{type:'check', rows:[{t:'돗자리+간식+지도 → 3.5kg', ok:true},{t:'돗자리+카메라+간식 → 4.2kg', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b02', axis:'solve', diff:'basic', type:'choice', kind:'할인 계산',
    title:'할인 후 남는 돈', scene:'market',
    story:'운동화가 40,000원인데 20% 할인해요.\n나는 35,000원을 가지고 있어요.',
    prompt:'운동화를 사면 얼마가 남을까?',
    options:[
      {t:'3,000원'}, {t:'5,000원'}, {t:'7,000원'}
    ],
    answer:0,
    hint:'40,000원의 20%는 8,000원이야. 할인가를 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 할인액', d:'40,000 × 0.2 = 8,000원이에요.',
        viz:{type:'bar', cap:40000, unit:'원', rows:[{label:'원래', v:40000},{label:'할인', v:8000}]} },
      { t:'2단계 · 할인가', d:'40,000 − 8,000 = 32,000원이에요.',
        viz:{type:'check', rows:[{t:'32,000원', ok:true}]} },
      { t:'3단계 · 남은 돈', d:'35,000 − 32,000 = 3,000원이에요.',
        viz:{type:'check', rows:[{t:'3,000원', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b03', axis:'solve', diff:'basic', type:'choice', kind:'환승 시간',
    title:'환승해서 몇 시에 닿을까?', scene:'bus',
    story:'9시 20분에 집을 나섰어요.\n버스 15분, 환승 대기 8분, 지하철 22분을 탔어요.',
    prompt:'도착하는 시각은?',
    options:[
      {t:'10시'}, {t:'10시 5분'}, {t:'10시 10분'}
    ],
    answer:1,
    hint:'15 + 8 + 22 = 45분이야.',
    explain:[
      { t:'1단계 · 전체 시간', d:'15 + 8 + 22 = 45분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'버스', v:15},{label:'대기', v:8},{label:'지하철', v:22}]} },
      { t:'2단계 · 시각', d:'9시 20분 + 45분 = 10시 5분이에요.',
        viz:{type:'check', rows:[{t:'10시 5분', ok:true}]} },
      { t:'3단계 · 확인', d:'대기 시간을 빼먹으면 10시가 되어 틀려요.',
        viz:{type:'check', rows:[{t:'대기 8분 포함', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b04', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'10kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 10kg, 오른쪽 4kg이야. <b>오른쪽에만</b> 1kg·2kg·3kg·5kg 추를 올려 수평으로 만들어 봐. 한 번에 세 개까지 올릴 수 있어.',
    left:10, right:4, weights:[1,2,3,5], maxAdd:3,
    hint:'10 − 4 = 6kg이 더 필요해. 1+5, 1+2+3 두 가지가 가능해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'10 − 4 = 6kg이에요.',
        viz:{type:'bar', cap:10, unit:'kg', rows:[{label:'왼쪽', v:10},{label:'오른쪽', v:4},{label:'더 필요', v:6}]} },
      { t:'2단계 · 조합', d:'1kg + 5kg = 6kg, 1kg + 2kg + 3kg = 6kg이에요.',
        viz:{type:'check', rows:[{t:'1 + 5 = 6', ok:true},{t:'1 + 2 + 3 = 6', ok:true}]} },
      { t:'3단계 · 확인', d:'두 조합 모두 세 개 이하라 가능해요.',
        viz:{type:'check', rows:[{t:'오른쪽 10kg → 수평', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b05', axis:'solve', diff:'basic', type:'choice', kind:'가격 비교',
    title:'어디서 사는 게 가장 쌀까?', scene:'market',
    story:'같은 공책을 세 곳에서 판다.\n• A 문구점: 1,200원\n• B 인터넷: 1,000원 + 배송비 2,000원\n• C 할인점: 1,500원, 3권 사면 1권 무료',
    prompt:'공책 2권을 살 때 가장 싼 곳은?',
    options:[
      {t:'A 문구점'}, {t:'B 인터넷'}, {t:'C 할인점'}
    ],
    answer:0,
    hint:'2권 기준으로 각각의 총액을 계산해 봐. 배송비도 잊지 마.',
    explain:[
      { t:'1단계 · A와 B', d:'A는 1,200×2 = 2,400원, B는 1,000×2 + 2,000 = 4,000원이에요.',
        viz:{type:'bar', cap:4000, unit:'원', rows:[{label:'A', v:2400},{label:'B', v:4000}]} },
      { t:'2단계 · C', d:'C는 2권을 사면 3,000원이에요. 3권 무료 행사는 3권 살 때만 해당해요.',
        viz:{type:'check', rows:[{t:'C 2권 → 3,000원', ok:true}]} },
      { t:'3단계 · 비교', d:'A 2,400원이 가장 싸요.',
        viz:{type:'check', rows:[{t:'A 문구점', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b06', axis:'solve', diff:'basic', type:'choice', kind:'비율 나누기',
    title:'사탕을 3:1로 나누면', scene:'classroom',
    story:'사탕 12개를 형과 동생이 3:1로 나누려고 해요.',
    prompt:'형과 동생이 받는 사탕 수는?',
    options:[
      {t:'형 9개, 동생 3개'},
      {t:'형 8개, 동생 4개'},
      {t:'형 6개, 동생 6개'}
    ],
    answer:0,
    hint:'3 + 1 = 4묶음으로 나누면 한 묶음은 3개야.',
    explain:[
      { t:'1단계 · 묶음 수', d:'3:1은 모두 4묶음이에요. 12 ÷ 4 = 3개가 한 묶음이에요.',
        viz:{type:'flow', nodes:['12개','4묶음','한 묶음 3개']} },
      { t:'2단계 · 나누기', d:'형은 3묶음 = 9개, 동생은 1묶음 = 3개예요.',
        viz:{type:'bar', cap:12, unit:'개', rows:[{label:'형', v:9},{label:'동생', v:3}]} },
      { t:'3단계 · 확인', d:'9:3 = 3:1이고 9+3=12예요.',
        viz:{type:'check', rows:[{t:'9개와 3개', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b07', axis:'solve', diff:'basic', type:'choice', kind:'최단 경로',
    title:'가장 짧은 길', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:120,y:118,label:'공원'},{x:185,y:100,label:'은행'},{x:255,y:92,label:'시장'},{x:335,y:64,label:'학교'}]},
    story:'집에서 학교까지 길이 여러 개 있어요.\n• 집→공원 300m, 공원→학교 600m\n• 집→은행 400m, 은행→학교 400m\n• 집→시장 700m, 시장→학교 200m',
    prompt:'가장 짧은 길은?',
    options:[
      {t:'집→공원→학교'}, {t:'집→은행→학교'}, {t:'집→시장→학교'}
    ],
    answer:1,
    hint:'세 길의 합을 각각 계산해 봐.',
    explain:[
      { t:'1단계 · 합 계산', d:'공원 900m, 은행 800m, 시장 900m예요.',
        viz:{type:'bar', cap:900, unit:'m', rows:[{label:'공원', v:900},{label:'은행', v:800},{label:'시장', v:900}]} },
      { t:'2단계 · 다시 확인', d:'집→공원 300 + 600 = 900, 집→은행 400 + 400 = 800이에요.',
        viz:{type:'check', rows:[{t:'은행 800m가 가장 짧음', ok:true}]} },
      { t:'3단계 · 가장 짧은 길', d:'가장 짧은 것은 800m인 은행 길이에요.',
        viz:{type:'check', rows:[{t:'집→은행→학교 800m', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b08', axis:'solve', diff:'basic', type:'choice', kind:'우선순위',
    title:'먼저 챙길 준비물', scene:'weather',
    story:'소풍 전날, 가방에 넣을 것이 많아요.\n• 우비, 물, 간식, 카메라, 공, 책\n가방 무게는 4kg까지이고, 비가 올 수 있어요.\n물과 간식은 꼭 필요해요.',
    prompt:'가장 먼저 챙겨야 할 것은?',
    options:[
      {t:'우비와 물'}, {t:'카메라와 공'}, {t:'책과 공'}
    ],
    answer:0,
    hint:'비가 올 수 있고 목이 마를 수 있어. 안전과 기본이 먼저야.',
    explain:[
      { t:'1단계 · 조건', d:'비 가능성, 물과 간식 필수, 무게 4kg이에요.',
        viz:{type:'check', rows:[{t:'비 → 우비', ok:true},{t:'목마름 → 물', ok:true}]} },
      { t:'2단계 · 우선순위', d:'안전과 기본 needs를 먼저 챙기고, 여유가 있으면 카메라나 공을 넣어요.',
        viz:{type:'flow', nodes:['우비','물','간식','여유 있으면 다른 것']} },
      { t:'3단계 · 확인', d:'카메라와 공은 없어도 되지만 우비와 물은 필요해요.',
        viz:{type:'check', rows:[{t:'우비와 물', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b09', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'수영 가방 3kg', scene:'sea',
    story:'수영장 가방은 3kg까지 들 수 있어요.\n수건과 물안경은 꼭 챙겨야 해요.',
    prompt:'3kg을 넘지 않게 가방을 싸 봐.',
    cap:3, base:[], need:['towel','goggles'], conditions:[{k:'towel', t:'수건 꼭 챙기기'},{k:'goggles', t:'물안경 꼭 챙기기'}],
    items:[
      {k:'towel', n:'🧺 수건', w:0.7, line:'수건을 챙겼어요.'},
      {k:'goggles', n:'🥽 물안경', w:0.2, line:'물안경을 챙겼어요.'},
      {k:'shampoo', n:'🧴 샴푸', w:0.4, line:'샴푸는 가벼워요.'},
      {k:'bottle', n:'🥤 큰 음료', w:1.0, line:'음료는 무거워요.'},
      {k:'book', n:'📚 책', w:0.9, line:'책은 물놀이에 필요 없어요.'}
    ],
    hint:'수건 0.7 + 물안경 0.2 = 0.9kg. 3kg까지 2.1kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'0.7 + 0.2 = 0.9kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'수건', v:0.7},{label:'물안경', v:0.2}]} },
      { t:'2단계 · 남은 무게', d:'3 − 0.9 = 2.1kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'지금까지', v:0.9},{label:'남은 무게', v:2.1}]} },
      { t:'3단계 · 조합', d:'샴푸+음료+책을 모두 넣으면 3.2kg이라 넘어요. 샴푸+음료는 2.3kg이에요.',
        viz:{type:'check', rows:[{t:'샴푸+음료 → 2.3kg', ok:true},{t:'셋 다 → 3.2kg', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b10', axis:'solve', diff:'basic', type:'choice', kind:'긴급 대응',
    title:'불이 났을 때', scene:'safety',
    story:'집에서 연기가 나고 불꽃이 보여요.\n현관문 쪽에 불이 번지고 있어요.\n나는 2층 방에 있어요.',
    prompt:'가장 알맞은 행동은?',
    options:[
      {t:'젖은 수건으로 입을 막고 창문으로 구조를 요청한다.'},
      {t:'엘리베이터를 타고 빠르게 내려간다.'},
      {t:'옷장 속에 숨어서 가만히 기다린다.'},
      {t:'불을 끄려고 현관으로 달려간다.'}
    ],
    answer:0,
    hint:'연기 속에서는 낮은 자세와 젖은 수건이 중요하고, 엘리베이터는 위험해.',
    explain:[
      { t:'1단계 · 위험 요소', d:'연기, 불꽃, 엘리베이터 사용 금지예요.',
        viz:{type:'check', rows:[{t:'연기 → 숨쉬기 어려움', ok:true},{t:'엘리베이터 → 위험', ok:false}]} },
      { t:'2단계 · 안전 행동', d:'젖은 수건, 낮은 자세, 창문으로 구조 요청이에요.',
        viz:{type:'flow', nodes:['젖은 수건','낮게 이동','창문 구조 요청','119']} },
      { t:'3단계 · 확인', d:'숨거나 불을 끄러 가는 것은 위험해요.',
        viz:{type:'check', rows:[{t:'젖은 수건 + 구조 요청', ok:true}]} }
    ]
  },

  /* ================= 탄탄 10 ================= */
  {
    id:'g56-solve-s01', axis:'solve', diff:'solid', type:'park', kind:'시간 계획',
    title:'4시간에 5개 타기', scene:'playground',
    story:'12시에 입장해 16시에 나와요.\n점심은 30분이 필요해요.\n이동 시간은 계산에 넣지 않아요.',
    prompt:'기구 <b>5개 이상</b>을 타면서 16시까지 끝내려면 어떻게 골라야 할까?',
    limit:240, lunch:30, minRides:5,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'꼬마기차', m:25},
      {k:'cup', n:'회전컵', m:30},
      {k:'swing', n:'그네놀이', m:30},
      {k:'bumper', n:'범퍼카', m:40},
      {k:'coaster', n:'미니코스터', m:55}
    ],
    hint:'240 − 30 = 210분. 다섯 개를 고르면 대부분 들어와. 코스터까지 넣으면?',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'240 − 30 = 210분이에요.',
        viz:{type:'bar', cap:240, unit:'분', rows:[{label:'전체', v:240},{label:'점심', v:30},{label:'기구', v:210}]} },
      { t:'2단계 · 다섯 개', d:'20+25+30+30+40 = 145분이에요.',
        viz:{type:'bar', cap:210, unit:'분', rows:[{label:'회전목마', v:20},{label:'기차', v:25},{label:'회전컵', v:30},{label:'그네', v:30},{label:'범퍼카', v:40}]} },
      { t:'3단계 · 코스터까지', d:'55분을 더하면 200분으로 210분 안에 들어와요. 여섯 개도 가능해요.',
        viz:{type:'check', rows:[{t:'5개 → 145분', ok:true},{t:'6개 → 200분', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s02', axis:'solve', diff:'solid', type:'choice', kind:'예산 세우기',
    title:'15,000원으로 세 가지', scene:'market',
    story:'생일 파티 준비를 해요.\n• 케이크 8,000원\n• 음료 6개 4,800원\n• 풍선 2,000원\n• 초 1,500원\n• 접시 1,000원\n예산은 15,000원이고, 음료와 접시는 꼭 필요해요.',
    prompt:'예산 안에서 가장 알맞은 조합은?',
    options:[
      {t:'케이크 + 음료 + 접시'},
      {t:'케이크 + 음료 + 풍선'},
      {t:'케이크 + 풍선 + 초'}
    ],
    answer:0,
    hint:'세 조합의 합을 각각 계산해 15,000원과 비교해 봐.',
    explain:[
      { t:'1단계 · 첫 조합', d:'8,000 + 4,800 + 1,000 = 13,800원이에요.',
        viz:{type:'bar', cap:15000, unit:'원', rows:[{label:'케이크', v:8000},{label:'음료', v:4800},{label:'접시', v:1000}]} },
      { t:'2단계 · 둘째 조합', d:'8,000 + 4,800 + 2,000 = 14,800원이에요.',
        viz:{type:'check', rows:[{t:'14,800원 ≤ 15,000원', ok:true}]} },
      { t:'3단계 · 셋째 조합', d:'8,000 + 2,000 + 1,500 = 11,500원이지만 음료가 없어요. 가장 알맞은 것은 첫 조합이에요.',
        viz:{type:'table', head:['조합','합계','음료 포함'], rows:[['케이크+음료+접시','13,800원','예'],['케이크+음료+풍선','14,800원','예'],['케이크+풍선+초','11,500원','아니오']], hi:[0,2]} }
    ]
  },
  {
    id:'g56-solve-s03', axis:'solve', diff:'solid', type:'booth', kind:'시간 배분',
    title:'70분을 세 활동에', scene:'classroom',
    prompt:'모둠 발표 준비 70분이에요. 준비·정리에 20분이 필요하고, 남은 50분을 세 활동에 나눠요. (5분 단위)',
    total:50, prep:20, step:5,
    acts:[
      {k:'plan', n:'자료 조사', min:10, max:20, def:10, color:'#2E7D5B'},
      {k:'make', n:'발표 자료 만들기', min:15, max:25, def:15, color:'#4B5FB0'},
      {k:'prac', n:'발표 연습', min:10, max:20, def:10, color:'#C0662A'}
    ],
    hint:'10 + 15 + 10 = 35분. 15분이 남아. 어디에 넣을까?',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'70 − 20 = 50분이에요.',
        viz:{type:'bar', cap:70, unit:'분', rows:[{label:'준비·정리', v:20},{label:'활동', v:50}]} },
      { t:'2단계 · 최소 시간', d:'10 + 15 + 10 = 35분이에요.',
        viz:{type:'bar', cap:50, unit:'분', rows:[{label:'자료', v:10},{label:'만들기', v:15},{label:'연습', v:10},{label:'남음', v:15}]} },
      { t:'3단계 · 남은 15분', d:'자료 5분, 만들기 5분, 연습 5분을 더하면 50분이에요.',
        viz:{type:'check', rows:[{t:'자료 15 + 만들기 20 + 연습 15 = 50', ok:true},{t:'자료 20 + 만들기 20 + 연습 10 = 50', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s04', axis:'solve', diff:'solid', type:'choice', kind:'일정 짜기',
    title:'오후 일정을 짜 봐', scene:'calendar',
    sceneParams:{month:'12월',start:1,marks:[],caption:'오후 3시부터의 일정'},
    story:'오후에 세 가지 일이 있어요.\n• 은행: 30분, 5시 전까지\n• 도서관: 40분, 6시 전까지\n• 친구 만나기: 60분, 4시 반까지\n지금은 3시이고, 각 장소 사이 이동은 15분이에요.',
    prompt:'세 가지를 모두 할 수 있는 순서는?',
    options:[
      {t:'친구 → 은행 → 도서관'},
      {t:'도서관 → 친구 → 은행'},
      {t:'은행 → 도서관 → 친구'}
    ],
    answer:0,
    hint:'4시 30분까지 끝나야 하는 친구 약속을 먼저 확인해.',
    explain:[
      { t:'1단계 · 마감이 가장 빠른 일', d:'친구 만나기가 4시 30분까지예요.',
        viz:{type:'check', rows:[{t:'친구 → 4:30 마감', ok:true}]} },
      { t:'2단계 · 첫 순서', d:'3시에 친구를 만나 4시에 끝나고, 이동 15분 뒤 은행 4:15~4:45, 도서관 5:00~5:40이에요.',
        viz:{type:'flow', nodes:['3:00 친구','4:15 은행','5:00 도서관']} },
      { t:'3단계 · 확인', d:'다른 순서는 친구 약속 시간을 넘겨요.',
        viz:{type:'check', rows:[{t:'친구 → 은행 → 도서관', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s05', axis:'solve', diff:'solid', type:'choice', kind:'용량 계산',
    title:'물 1.4L를 담으려면', scene:'river',
    story:'물 1.4L를 담아야 해요.\n• 400mL 병 2개\n• 600mL 병 1개\n• 1L 병 1개\n병은 남는 공간이 있어도 되고, 넘치면 안 돼요.',
    prompt:'1.4L를 정확히 담을 수 있는 조합은?',
    options:[
      {t:'400mL 2개 + 600mL 1개'},
      {t:'600mL 1개 + 1L 1개'},
      {t:'400mL 2개만'}
    ],
    answer:0,
    hint:'각 조합의 합을 계산해 1.4L와 비교해 봐.',
    explain:[
      { t:'1단계 · 합 계산', d:'400×2 + 600 = 1,400mL예요.',
        viz:{type:'bar', cap:1400, unit:'mL', rows:[{label:'400 2개', v:800},{label:'600 1개', v:600}]} },
      { t:'2단계 · 다른 조합', d:'600 + 1,000 = 1,600mL, 400×2 = 800mL예요.',
        viz:{type:'check', rows:[{t:'600+1L → 1.6L', ok:false},{t:'400 2개 → 0.8L', ok:false}]} },
      { t:'3단계 · 확인', d:'1.4L와 정확히 같은 것은 첫 번째 조합이에요.',
        viz:{type:'check', rows:[{t:'1.4L', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s06', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'피크닉 가방 5kg', scene:'park',
    story:'가족 피크닉 가방은 5kg까지 들 수 있어요.\n돗자리와 도시락은 꼭 챙겨야 해요.',
    prompt:'5kg을 넘지 않게 가방을 싸 봐.',
    cap:5, base:[], need:['mat','lunch'], conditions:[{k:'mat', t:'돗자리 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'mat', n:'🧺 돗자리', w:1.4, line:'돗자리를 챙겼어요.'},
      {k:'lunch', n:'🍱 도시락', w:1.2, line:'도시락을 챙겼어요.'},
      {k:'water', n:'💧 물 2L', w:2.0, line:'물은 무겁지만 필요해요.'},
      {k:'ball', n:'⚽ 공', w:0.5, line:'공은 가벼워요.'},
      {k:'chair', n:'🪑 의자', w:2.0, line:'의자는 무거워요.'}
    ],
    hint:'돗자리 1.4 + 도시락 1.2 = 2.6kg. 5kg까지 2.4kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'1.4 + 1.2 = 2.6kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'돗자리', v:1.4},{label:'도시락', v:1.2}]} },
      { t:'2단계 · 남은 무게', d:'5 − 2.6 = 2.4kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'지금까지', v:2.6},{label:'남은 무게', v:2.4}]} },
      { t:'3단계 · 조합', d:'물과 공을 넣으면 5.1kg이라 넘어요. 물만 넣으면 4.6kg, 공과 의자는 5.1kg이에요.',
        viz:{type:'check', rows:[{t:'물만 → 4.6kg', ok:true},{t:'물+공 → 5.1kg', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-s07', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'12kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 12kg, 오른쪽 5kg이야. <b>오른쪽에만</b> 2kg·3kg·4kg·5kg 추를 올려 수평으로 만들어 봐. 한 번에 두 개까지 올릴 수 있어.',
    left:12, right:5, weights:[2,3,4,5], maxAdd:2,
    hint:'12 − 5 = 7kg이 더 필요해. 2+5와 3+4 두 가지가 가능해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'12 − 5 = 7kg이에요.',
        viz:{type:'bar', cap:12, unit:'kg', rows:[{label:'왼쪽', v:12},{label:'오른쪽', v:5},{label:'더 필요', v:7}]} },
      { t:'2단계 · 조합', d:'2+5=7, 3+4=7이에요.',
        viz:{type:'check', rows:[{t:'2kg + 5kg', ok:true},{t:'3kg + 4kg', ok:true}]} },
      { t:'3단계 · 확인', d:'두 조합 모두 두 개 이하라 가능해요.',
        viz:{type:'check', rows:[{t:'오른쪽 12kg', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s08', axis:'solve', diff:'solid', type:'choice', kind:'표로 고르기',
    title:'어느 자전거를 살까?', scene:'table',
    sceneParams:{head:['자전거','가격','무게','기어'],rows:[['A','120,000원','14kg','6단'],['B','160,000원','11kg','21단'],['C','200,000원','9kg','21단']],caption:'예산 170,000원 · 언덕이 많은 동네'},
    story:'자전거 세 대를 비교했어요.\n• A: 120,000원, 무게 14kg, 기어 6단\n• B: 160,000원, 무게 11kg, 기어 21단\n• C: 200,000원, 무게 9kg, 기어 21단\n예산은 170,000원이고, 언덕이 많은 동네에 살아요.',
    prompt:'가장 알맞은 자전거는?',
    options:[
      {t:'A'}, {t:'B'}, {t:'C'}
    ],
    answer:1,
    hint:'예산과 “언덕이 많다”는 조건을 함께 봐. 기어가 많으면 오르기 쉬워.',
    explain:[
      { t:'1단계 · 예산', d:'170,000원 이하는 A와 B예요.',
        viz:{type:'table', head:['자전거','가격','기어'], rows:[['A','120,000원','6단'],['B','160,000원','21단'],['C','200,000원','21단']]} },
      { t:'2단계 · 언덕 조건', d:'언덕이 많으면 기어가 많은 B가 유리해요.',
        viz:{type:'check', rows:[{t:'A 6단 → 언덕에 불리', ok:false},{t:'B 21단 → 유리', ok:true}]} },
      { t:'3단계 · 확인', d:'예산과 조건을 모두 만족하는 것은 B예요.',
        viz:{type:'check', rows:[{t:'B', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s09', axis:'solve', diff:'solid', type:'choice', kind:'재계획',
    title:'버스가 막힌다면', scene:'bus',
    story:'버스로 40분 걸리는 길로 학원에 가려고 했어요.\n출발하려는데 도로가 공사 중이라 버스가 70분 걸린다고 해요.\n지하철은 15분 더 걸어가야 하지만 30분이면 도착해요.\n학원은 1시간 뒤에 시작해요.',
    prompt:'가장 알맞은 선택은?',
    options:[
      {t:'지하철로 간다.'},
      {t:'버스를 기다린다.'},
      {t:'학원에 가지 않는다.'}
    ],
    answer:0,
    hint:'버스 70분과 지하철 15+30분을 비교해 봐.',
    explain:[
      { t:'1단계 · 시간 비교', d:'버스 70분, 지하철은 15+30 = 45분이에요.',
        viz:{type:'bar', cap:70, unit:'분', rows:[{label:'버스', v:70},{label:'지하철', v:45}]} },
      { t:'2단계 · 출발 여유', d:'1시간 뒤 시작이니 45분이면 늦지 않아요.',
        viz:{type:'check', rows:[{t:'45분 < 60분', ok:true}]} },
      { t:'3단계 · 확인', d:'지하철로 가면 시간 안에 도착해요.',
        viz:{type:'check', rows:[{t:'지하철', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s10', axis:'solve', diff:'solid', type:'choice', kind:'위험 관리',
    title:'캠핑 중 비가 온다면', scene:'forest',
    story:'캠핑장에 도착했는데 천둥과 번개가 치기 시작했어요.\n텐트는 낮은 곳에 있고, 주변에 큰 나무가 있어요.\n차는 100m 떨어진 주차장에 있어요.',
    prompt:'가장 안전한 행동은?',
    options:[
      {t:'큰 나무에서 떨어진 낮은 곳으로 이동하고 차에 대피한다.'},
      {t:'텐트 안에 그대로 머물며 계속 기다린다.'},
      {t:'큰 나무 아래에 서서 비를 피한다.'},
      {t:'비를 맞으면서 텐트를 다른 곳으로 옮긴다.'}
    ],
    answer:0,
    hint:'번개가 칠 때는 높은 곳과 큰 나무 아래가 위험해.',
    explain:[
      { t:'1단계 · 위험한 곳', d:'큰 나무 아래와 물이 고이는 낮은 곳은 위험해요.',
        viz:{type:'check', rows:[{t:'큰 나무 → 낙뢰 위험', ok:false},{t:'텐트 → 얇은 막', ok:false}]} },
      { t:'2단계 · 안전한 곳', d:'차 안은 번개로부터 비교적 안전해요.',
        viz:{type:'flow', nodes:['나무에서 멀리','낮은 자세','차로 대피']} },
      { t:'3단계 · 확인', d:'비를 맞으며 이동하는 것보다 차로 대피하는 것이 안전해요.',
        viz:{type:'check', rows:[{t:'차로 대피', ok:true}]} }
    ]
  },

  /* ================= 도전 10 ================= */
  {
    id:'g56-solve-c01', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'6시간에 7개 타기', scene:'playground',
    story:'10시에 입장해 16시에 나와요.\n점심은 40분이 필요해요.\n이동 시간은 계산에 넣지 않아요.',
    prompt:'기구 <b>7개 이상</b>을 타면서 16시까지 끝내려면 어떻게 골라야 할까?',
    limit:360, lunch:40, minRides:7,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'꼬마기차', m:25},
      {k:'cup', n:'회전컵', m:25},
      {k:'swing', n:'그네놀이', m:30},
      {k:'bumper', n:'범퍼카', m:35},
      {k:'ghost', n:'유령의집', m:40},
      {k:'coaster', n:'미니코스터', m:50},
      {k:'water', n:'물놀이', m:60}
    ],
    hint:'360 − 40 = 320분. 여덟 개를 다 타면 285분이라 가능해. 다만 점심을 꼭 넣어야 해.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'360 − 40 = 320분이에요.',
        viz:{type:'bar', cap:360, unit:'분', rows:[{label:'전체', v:360},{label:'점심', v:40},{label:'기구', v:320}]} },
      { t:'2단계 · 일곱 개', d:'20+25+25+30+35+40+50 = 225분이에요.',
        viz:{type:'bar', cap:320, unit:'분', rows:[{label:'짧은 7개', v:225}]} },
      { t:'3단계 · 여덟 개', d:'물놀이까지 넣으면 285분으로 320분 안에 들어와요.',
        viz:{type:'check', rows:[{t:'7개 → 225분', ok:true},{t:'8개 → 285분', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c02', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'100분을 세 활동에', scene:'classroom',
    prompt:'행사 준비 100분이에요. 준비·정리에 15분이 필요하고, 남은 85분을 세 활동에 나눠요. (5분 단위)',
    total:85, prep:15, step:5,
    acts:[
      {k:'setup', n:'무대 준비', min:20, max:30, def:20, color:'#2E7D5B'},
      {k:'rehearse', n:'리허설', min:25, max:45, def:25, color:'#4B5FB0'},
      {k:'check', n:'장비 점검', min:15, max:25, def:15, color:'#C0662A'}
    ],
    hint:'20 + 25 + 15 = 60분. 25분이 남아. 리허설에 넣으면 50분이야.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'100 − 15 = 85분이에요.',
        viz:{type:'bar', cap:100, unit:'분', rows:[{label:'준비·정리', v:15},{label:'활동', v:85}]} },
      { t:'2단계 · 최소 시간', d:'20 + 25 + 15 = 60분이에요.',
        viz:{type:'bar', cap:85, unit:'분', rows:[{label:'무대', v:20},{label:'리허설', v:25},{label:'점검', v:15},{label:'남음', v:25}]} },
      { t:'3단계 · 남은 25분', d:'리허설을 45분으로 늘리고 장비 점검을 20분으로 하면 85분이에요.',
        viz:{type:'check', rows:[{t:'무대 20 + 리허설 45 + 점검 20 = 85', ok:true},{t:'리허설 50 → 최대 45분 초과', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-c03', axis:'solve', diff:'challenge', type:'choice', kind:'예산과 인원',
    title:'20,000원으로 네 명 먹이기', scene:'market',
    story:'친구 네 명이 모여요.\n• 피자 12,000원 (네 명이 먹을 수 있음)\n• 음료 1개 800원\n• 케이크 5,000원\n예산은 20,000원이에요.',
    prompt:'네 명이 모두 먹을 수 있는 가장 알맞은 준비는?',
    options:[
      {t:'피자 + 음료 4개'},
      {t:'피자 + 음료 4개 + 케이크'},
      {t:'케이크 + 음료 4개'}
    ],
    answer:0,
    hint:'피자와 음료 4개를 더하면 12,000 + 3,200 = 15,200. 케이크까지 넣으면?',
    explain:[
      { t:'1단계 · 피자 + 음료', d:'12,000 + 3,200 = 15,200원이에요.',
        viz:{type:'bar', cap:20000, unit:'원', rows:[{label:'피자', v:12000},{label:'음료 4', v:3200}]} },
      { t:'2단계 · 케이크까지', d:'15,200 + 5,000 = 20,200원이라 200원 넘어요.',
        viz:{type:'check', rows:[{t:'케이크까지 → 20,200원', ok:false}]} },
      { t:'3단계 · 확인', d:'네 명이 모두 먹으려면 피자가 필요해요. 예산 안에 들어오는 것은 첫 번째예요.',
        viz:{type:'check', rows:[{t:'피자 + 음료 4개', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c04', axis:'solve', diff:'challenge', type:'choice', kind:'최소 비용',
    title:'공항에 가장 싸게 가려면', scene:'bus',
    story:'비행기는 15시에 출발해요.\n공항에는 2시간 전까지 도착해야 해요.\n지금은 10시 30분이에요.\n• 택시: 30,000원, 40분\n• 버스: 2,000원, 80분\n• 지하철: 5,000원, 60분',
    prompt:'가장 저렴하면서 제시간에 도착하는 방법은?',
    options:[
      {t:'택시'}, {t:'버스'}, {t:'지하철'}
    ],
    answer:1,
    hint:'13시까지 도착하면 돼. 지금부터 150분이 있어.',
    explain:[
      { t:'1단계 · 시간 여유', d:'10:30부터 13:00까지 150분이에요.',
        viz:{type:'check', rows:[{t:'150분 여유', ok:true}]} },
      { t:'2단계 · 도착 시간', d:'버스 80분이면 11:50, 지하철 60분이면 11:30, 택시 40분이면 11:10에 도착해요.',
        viz:{type:'bar', cap:150, unit:'분', rows:[{label:'택시', v:40},{label:'지하철', v:60},{label:'버스', v:80}]} },
      { t:'3단계 · 비용 비교', d:'모두 제시간에 도착해요. 가장 싼 것은 버스 2,000원이에요.',
        viz:{type:'check', rows:[{t:'버스 2,000원', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c05', axis:'solve', diff:'challenge', type:'choice', kind:'일정 최적화',
    title:'네 가지 일을 가장 빨리', scene:'kitchen',
    story:'오늘 할 일이에요.\n• 빨래 50분 (기계가 알아서 함)\n• 설거지 20분\n• 숙제 50분\n• 청소 30분\n빨래는 끝난 뒤 널어야 하고, 널기 10분이 필요해요.',
    prompt:'모두 끝내는 가장 짧은 시간은?',
    options:[
      {t:'100분'}, {t:'110분'}, {t:'120분'}
    ],
    answer:1,
    hint:'빨래 50분 동안 설거지와 숙제를 할 수 있어. 남는 일을 더해 봐.',
    explain:[
      { t:'1단계 · 겹칠 수 있는 일', d:'빨래 50분 동안 설거지 20분과 숙제 30분을 할 수 있어요.',
        viz:{type:'bar', cap:110, unit:'분', rows:[{label:'빨래', v:50},{label:'설거지', v:20},{label:'숙제', v:50},{label:'청소', v:30}]} },
      { t:'2단계 · 빨래 후', d:'빨래가 끝나면 널기 10분, 남은 숙제 20분, 청소 30분이 남아요.',
        viz:{type:'flow', nodes:['빨래 50분','널기 10분','숙제 20분','청소 30분']} },
      { t:'3단계 · 합계', d:'50 + 10 + 20 + 30 = 110분이에요.',
        viz:{type:'check', rows:[{t:'110분', ok:true},{t:'100분 → 10분 모자람', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-c06', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'7kg 등산 가방', scene:'forest',
    story:'등산 가방은 7kg까지 들 수 있어요.\n물과 방수 자켓은 꼭 챙겨야 해요.\n먹을 것은 두 개까지 고를 수 있어요.',
    prompt:'7kg을 넘지 않게 가방을 싸 봐.',
    cap:7, base:[], need:['water','jacket'], conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'jacket', t:'방수 자켓 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물 2L', w:2.0, line:'물을 챙겼어요.'},
      {k:'jacket', n:'🧥 방수 자켓', w:1.0, line:'자켓을 챙겼어요.'},
      {k:'food', n:'🍙 주먹밥 2개', w:0.8, line:'주먹밥은 든든해요.'},
      {k:'snack', n:'🍫 초콜릿', w:0.3, line:'초콜릿은 가벼워요.'},
      {k:'tent', n:'⛺ 작은 텐트', w:2.5, line:'텐트는 무거워요.'},
      {k:'camera', n:'📷 카메라', w:0.9, line:'카메라는 조금 무거워요.'}
    ],
    hint:'물 2.0 + 자켓 1.0 = 3.0kg. 7kg까지 4kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'2.0 + 1.0 = 3.0kg이에요.',
        viz:{type:'bar', cap:7, unit:'kg', rows:[{label:'물', v:2.0},{label:'자켓', v:1.0}]} },
      { t:'2단계 · 남은 무게', d:'7 − 3 = 4kg이에요.',
        viz:{type:'bar', cap:7, unit:'kg', rows:[{label:'지금까지', v:3.0},{label:'남은 무게', v:4.0}]} },
      { t:'3단계 · 조합', d:'텐트(2.5)+주먹밥(0.8)+초콜릿(0.3) = 6.6kg이에요. 카메라까지 넣으면 7.5kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'텐트+주먹밥+초콜릿 → 6.6kg', ok:true},{t:'카메라까지 → 7.5kg', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-c07', axis:'solve', diff:'challenge', type:'choice', kind:'비율 혼합',
    title:'주스 1.5L 만들기', scene:'kitchen',
    story:'주스 원액과 물을 2:3으로 섞어 1.5L를 만들려고 해요.',
    prompt:'원액과 물은 각각 얼마씩 필요할까?',
    options:[
      {t:'원액 0.6L, 물 0.9L'},
      {t:'원액 0.5L, 물 1.0L'},
      {t:'원액 0.9L, 물 0.6L'}
    ],
    answer:0,
    hint:'2:3은 모두 5묶음이야. 1.5L를 5로 나누면 한 묶음은 0.3L야.',
    explain:[
      { t:'1단계 · 한 묶음', d:'1.5 ÷ 5 = 0.3L예요.',
        viz:{type:'flow', nodes:['1.5L','5묶음','0.3L']} },
      { t:'2단계 · 나누기', d:'원액 2묶음 = 0.6L, 물 3묶음 = 0.9L예요.',
        viz:{type:'bar', cap:1.5, unit:'L', rows:[{label:'원액', v:0.6},{label:'물', v:0.9}]} },
      { t:'3단계 · 확인', d:'0.6:0.9 = 2:3이고 합은 1.5L예요.',
        viz:{type:'check', rows:[{t:'0.6L와 0.9L', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c08', axis:'solve', diff:'challenge', type:'choice', kind:'위험 판단',
    title:'안전과 목표가 부딪힐 때', scene:'river',
    story:'래프팅 체험을 하려는데 강물이 많이 불었어요.\n안내판에는 “수위 1.5m 이상이면 운행 중단”이라고 적혀 있어요.\n지금 수위는 1.3m이고, 한 시간 뒤 1.6m가 될 것으로 예보됐어요.\n우리 팀은 오늘 꼭 체험을 하고 싶어 해요.',
    prompt:'가장 알맞은 결정은?',
    options:[
      {t:'오늘은 체험을 미루고 안전을 먼저 생각한다.'},
      {t:'지금 바로 타고 빨리 끝내 버린다.'},
      {t:'예보를 무시하고 그냥 기다린다.'},
      {t:'수위를 확인하지 않고 그대로 탄다.'}
    ],
    answer:0,
    hint:'한 시간 뒤 수위가 기준을 넘어. 체험 중에 물이 늘면 어떻게 될까?',
    explain:[
      { t:'1단계 · 기준과 예보', d:'기준은 1.5m, 지금 1.3m, 한 시간 뒤 1.6m예요.',
        viz:{type:'bar', cap:1.6, unit:'m', rows:[{label:'지금', v:1.3},{label:'기준', v:1.5},{label:'한 시간 뒤', v:1.6}]} },
      { t:'2단계 · 위험', d:'체험 중에 수위가 오르면 탈출이 어려워질 수 있어요.',
        viz:{type:'flow', nodes:['수위 상승','기준 초과','위험']} },
      { t:'3단계 · 확인', d:'목표보다 안전이 먼저예요.',
        viz:{type:'check', rows:[{t:'체험을 미룬다', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c09', axis:'solve', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'결정을 보류해야 할까?', scene:'market',
    story:'중고 자전거를 사려고 해요.\n판매자는 “거의 새것”이라고 해요.\n사진에는 자전거 옆면만 나와 있어요.\n가격은 새것의 절반이고, 오늘 안에 결정해야 한다고 해요.',
    prompt:'가장 알맞은 행동은?',
    options:[
      {t:'직접 보고 상태를 확인한 뒤 결정한다.'},
      {t:'사진만 보고 바로 사기로 정한다.'},
      {t:'가격이 싸니까 무조건 사기로 한다.'},
      {t:'판매자의 말만 그대로 믿는다.'}
    ],
    answer:0,
    hint:'“거의 새것”은 판매자의 말이야. 확인할 수 있는 것은 무엇일까?',
    explain:[
      { t:'1단계 · 가진 정보', d:'옆면 사진과 판매자의 말뿐이에요.',
        viz:{type:'check', rows:[{t:'옆면 사진 → 일부만', ok:true},{t:'“거의 새것” → 판매자 말', ok:true}]} },
      { t:'2단계 · 필요한 정보', d:'바퀴, 브레이크, 체인, 프레임 상태를 직접 봐야 해요.',
        viz:{type:'flow', nodes:['직접 확인','상태 점검','가격 비교','결정']} },
      { t:'3단계 · 확인', d:'오늘 안에 결정하라는 말에 쫓기지 말고 확인이 먼저예요.',
        viz:{type:'check', rows:[{t:'직접 확인 후 결정', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c10', axis:'solve', diff:'challenge', type:'open', kind:'계획서 쓰기',
    title:'우리 동네 문제 해결 계획', scene:'map',
    sceneParams:{pins:[{x:100,y:120,label:'놀이터'},{x:200,y:96,label:'가로등'},{x:300,y:70,label:'분리배출'}]},
    prompt:'우리 동네의 한 가지 문제를 골라, 원인과 해결 방법, 필요한 사람과 비용을 정리한 계획을 써 봐.',
    story:'동네 문제 후보예요.\n• 놀이터 시설이 낡아 위험해요.\n• 저녁에 가로등이 어두워요.\n• 분리배출 장소가 지저분해요.\n예산은 100만 원이고, 주민과 학교가 함께 할 수 있어요.',
    guides:['문제: … 원인: …','해결 방법: …','필요한 사람: … 예상 비용: …'],
    min:30, placeholder:'예: 문제는 놀이터 시설이 낡은 것이다. 원인은 오래 방치되었기 때문이다. 해결 방법은…',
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
    id:'g56-solve-b11', axis:'solve', diff:'basic', type:'choice', kind:'할인 계산',
    title:'할인과 쿠폰을 함께 쓰면', scene:'market',
    story:'가방 정가는 25,000원입니다.\n오늘은 30% 할인을 합니다.\n할인 뒤에 쓸 수 있는 2,000원 쿠폰도 있습니다.\n쿠폰은 할인한 가격에서 뺍니다.',
    prompt:'가방을 사는 데 드는 돈은?',
    options:[
      {t:'15,500원'}, {t:'17,500원'}, {t:'15,000원'}, {t:'12,500원'}
    ],
    answer:0,
    hint:'25,000의 30%를 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 할인액', d:'25,000 × 0.3 = 7,500원이에요.',
        viz:{type:'bar', cap:25000, unit:'원', rows:[{label:'정가', v:25000},{label:'할인', v:7500}]} },
      { t:'2단계 · 할인 후', d:'25,000 − 7,500 = 17,500원이에요.',
        viz:{type:'check', rows:[{t:'17,500원', ok:true}]} },
      { t:'3단계 · 쿠폰', d:'17,500 − 2,000 = 15,500원이에요.',
        viz:{type:'numberline', min:0, max:25000, step:2500, marks:[{v:15500,label:'15,500'},{v:17500,label:'17,500'},{v:25000,label:'정가'}]} }
    ]
  },
  {
    id:'g56-solve-b12', axis:'solve', diff:'basic', type:'choice', kind:'평균 구하기',
    title:'네 번의 평균 점수', scene:'classroom',
    story:'받아쓰기를 네 번 보았습니다.\n점수는 80점, 90점, 100점, 70점입니다.\n선생님은 네 번의 평균을 알려 주셨습니다.\n평균은 모두 더해 개수로 나눕니다.',
    prompt:'네 번의 평균 점수는?',
    options:[
      {t:'85점'}, {t:'90점'}, {t:'80점'}, {t:'95점'}
    ],
    answer:0,
    hint:'80 + 90 + 100 + 70을 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 모두 더하기', d:'80 + 90 + 100 + 70 = 340점이에요.',
        viz:{type:'bar', cap:100, unit:'점', rows:[{label:'1회', v:80},{label:'2회', v:90},{label:'3회', v:100},{label:'4회', v:70}]} },
      { t:'2단계 · 나누기', d:'340 ÷ 4 = 85점이에요.',
        viz:{type:'check', rows:[{t:'85점', ok:true}]} },
      { t:'3단계 · 확인', d:'가장 높은 점수와 낮은 점수 사이에 평균이 있어요.',
        viz:{type:'numberline', min:70, max:100, step:5, marks:[{v:70,label:'70'},{v:85,label:'85'},{v:100,label:'100'}]} }
    ]
  },
  {
    id:'g56-solve-b13', axis:'solve', diff:'basic', type:'choice', kind:'시간 계산',
    title:'모두 몇 분이 걸릴까?', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:150,y:112,label:'정류장'},{x:300,y:70,label:'학교'}]},
    story:'집에서 버스 정류장까지 15분 걸립니다.\n버스로 25분, 내려서 학교까지 10분 걸립니다.\n나는 8시까지 학교에 도착해야 합니다.\n지금은 7시입니다.',
    prompt:'모두 몇 분이 걸리고, 몇 분이 남을까?',
    options:[
      {t:'50분 걸리고 10분 남는다'},
      {t:'40분 걸리고 20분 남는다'},
      {t:'50분 걸리고 20분 남는다'}
    ],
    answer:0,
    hint:'15 + 25 + 10을 구하고, 7시부터 8시까지 남은 시간과 견주어 봐.',
    explain:[
      { t:'1단계 · 걸리는 시간', d:'15 + 25 + 10 = 50분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'걷기', v:15},{label:'버스', v:25},{label:'걷기', v:10}]} },
      { t:'2단계 · 남은 시간', d:'7시부터 8시까지 60분이에요.',
        viz:{type:'check', rows:[{t:'남은 시간 60분', ok:true}]} },
      { t:'3단계 · 확인', d:'60 − 50 = 10분이 남아요.',
        viz:{type:'numberline', min:0, max:60, step:10, marks:[{v:0,label:'7:00'},{v:50,label:'7:50'},{v:60,label:'8:00'}]} }
    ]
  },
  {
    id:'g56-solve-b14', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'11kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 접시에는 11kg 추가, 오른쪽에는 4kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려 수평으로 만들어 봐. 2kg·3kg·5kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:11, right:4, weights:[2,3,5], maxAdd:2,
    hint:'11 − 4 = 7kg을 더 올려야 해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'7kg이에요.',
        viz:{type:'bar', cap:11, unit:'kg', rows:[{label:'왼쪽', v:11},{label:'오른쪽', v:4},{label:'더 필요', v:7}]} },
      { t:'2단계 · 조합', d:'2kg + 5kg = 7kg이에요.',
        viz:{type:'check', rows:[{t:'2kg + 5kg', ok:true}]} },
      { t:'3단계 · 확인', d:'3kg + 5kg은 8kg이 되어 넘어요.',
        viz:{type:'check', rows:[{t:'3kg + 5kg → 넘음', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b15', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'수학여행 가방 5kg', scene:'bus',
    story:'수학여행을 하루 다녀옵니다.\n가방은 5kg까지만 들 수 있습니다.\n가방 자체가 0.8kg입니다.\n물, 도시락, 우비는 꼭 챙겨야 합니다.',
    prompt:'5kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:5, base:[{k:'bag', w:0.8}], need:['water','lunch','raincoat'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'},{k:'raincoat', t:'우비 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:1.0, line:'물을 챙겼어요.'},
      {k:'lunch', n:'🍱 도시락', w:0.6, line:'도시락을 챙겼어요.'},
      {k:'raincoat', n:'🧥 우비', w:0.5, line:'우비를 챙겼어요.'},
      {k:'book', n:'📚 책', w:1.2, line:'책은 가볍지 않아요.'},
      {k:'laptop', n:'💻 노트북', w:2.5, line:'노트북은 아주 무거워요.'}
    ],
    hint:'가방 0.8 + 물 1.0 + 도시락 0.6 + 우비 0.5 = 2.9kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'모두 더하면 2.9kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'가방', v:0.8},{label:'물', v:1},{label:'도시락', v:0.6},{label:'우비', v:0.5}]} },
      { t:'2단계 · 남은 무게', d:'5 − 2.9 = 2.1kg이에요.',
        viz:{type:'check', rows:[{t:'2.1kg 남음', ok:true}]} },
      { t:'3단계 · 더 넣을 것', d:'책 1.2kg을 넣으면 4.1kg이에요. 노트북은 5.4kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'책 → 4.1kg', ok:true},{t:'노트북 → 5.4kg', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b16', axis:'solve', diff:'basic', type:'choice', kind:'우선순위',
    title:'무엇부터 해야 할까?', scene:'library',
    story:'시험이 사흘 남았습니다.\n오늘까지 내야 하는 숙제가 있습니다.\n친구가 내일까지 책을 빌려 달라고 했습니다.\n시험 공부는 네 시간이 필요합니다.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'오늘까지 내야 하는 숙제'},
      {t:'시험 공부 네 시간'},
      {t:'친구에게 빌려줄 책 찾기'}
    ],
    answer:0,
    hint:'기한이 가장 짧고 다른 사람이 기다리는 일을 찾아봐.',
    explain:[
      { t:'1단계 · 기한 비교', d:'숙제는 오늘, 책은 내일, 시험은 사흘 뒤예요.',
        viz:{type:'table', head:['일','기한'], rows:[['숙제','오늘'],['책','내일'],['시험','사흘 뒤']]} },
      { t:'2단계 · 미루면 생기는 일', d:'숙제를 미루면 오늘 안에 낼 수 없어요.',
        viz:{type:'check', rows:[{t:'숙제 → 오늘까지', ok:true}]} },
      { t:'3단계 · 확인', d:'기한이 가장 짧은 숙제부터 해요.',
        viz:{type:'flow', nodes:['숙제','책','시험 공부']} }
    ]
  },
  {
    id:'g56-solve-b17', axis:'solve', diff:'basic', type:'choice', kind:'최단 경로',
    title:'무거운 가방, 어느 길로 갈까?', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:190,y:96,label:'공원'},{x:330,y:64,label:'도서관'}]},
    story:'집에서 도서관까지 세 길이 있습니다.\n큰길은 1.2km입니다.\n공원길은 0.9km이지만 계단이 많습니다.\n골목길은 1.0km이고 신호등이 두 개 있습니다.\n나는 무거운 가방을 들고 있습니다.',
    prompt:'가장 알맞은 길은?',
    options:[
      {t:'골목길'}, {t:'큰길'}, {t:'공원길'}
    ],
    answer:0,
    hint:'가장 짧은 길이 항상 가장 좋은 길은 아니야. 가방과 계단을 생각해 봐.',
    explain:[
      { t:'1단계 · 거리 비교', d:'공원길 0.9km, 골목길 1.0km, 큰길 1.2km예요.',
        viz:{type:'bar', cap:1.5, unit:'km', rows:[{label:'공원길', v:0.9},{label:'골목길', v:1},{label:'큰길', v:1.2}]} },
      { t:'2단계 · 조건 더 보기', d:'공원길은 계단이 많아 무거운 가방을 들고 가기 힘들어요.',
        viz:{type:'check', rows:[{t:'계단 → 힘듦', ok:true}]} },
      { t:'3단계 · 확인', d:'계단을 피하면서 짧은 골목길이 알맞아요.',
        viz:{type:'check', rows:[{t:'골목길', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-b18', axis:'solve', diff:'basic', type:'choice', kind:'비율 나누기',
    title:'사탕을 3대 2로 나누면', scene:'classroom',
    story:'사탕이 30개 있습니다.\n가온이와 민서가 3대 2로 나누어 갖기로 했습니다.\n3대 2는 전체를 5묶음으로 보고 3묶음과 2묶음으로 나누는 것입니다.\n남는 사탕은 없습니다.',
    prompt:'민서는 몇 개를 받을까?',
    options:[
      {t:'12개'}, {t:'18개'}, {t:'10개'}, {t:'15개'}
    ],
    answer:0,
    hint:'30을 5묶음으로 나누면 한 묶음이 몇 개일까?',
    explain:[
      { t:'1단계 · 한 묶음', d:'30 ÷ 5 = 6개예요.',
        viz:{type:'check', rows:[{t:'1묶음 = 6개', ok:true}]} },
      { t:'2단계 · 각자의 몫', d:'가온 3묶음 = 18개, 민서 2묶음 = 12개예요.',
        viz:{type:'bar', cap:30, unit:'개', rows:[{label:'가온', v:18},{label:'민서', v:12}]} },
      { t:'3단계 · 확인', d:'18 + 12 = 30개로 딱 맞아요.',
        viz:{type:'check', rows:[{t:'민서 12개', ok:true},{t:'18개 → 가온 몫', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b19', axis:'solve', diff:'basic', type:'choice', kind:'용량 계산',
    title:'주스를 컵에 나누면', scene:'river',
    story:'주스가 1.8L(1,800mL) 있습니다.\n컵은 300mL짜리입니다.\n컵에 가득 담아 나누어 줍니다.\n남기지 않고 모두 담으려고 합니다.',
    prompt:'컵이 몇 개 필요할까?',
    options:[
      {t:'6개'}, {t:'5개'}, {t:'7개'}, {t:'8개'}
    ],
    answer:0,
    hint:'1,800 ÷ 300을 계산해 봐.',
    explain:[
      { t:'1단계 · 단위 확인', d:'1.8L는 1,800mL예요.',
        viz:{type:'check', rows:[{t:'1.8L = 1,800mL', ok:true}]} },
      { t:'2단계 · 나누기', d:'1,800 ÷ 300 = 6개예요.',
        viz:{type:'bar', cap:1800, unit:'mL', rows:[{label:'6컵', v:1800}]} },
      { t:'3단계 · 확인', d:'6개면 1,800mL로 딱 맞아요.',
        viz:{type:'check', rows:[{t:'6개', ok:true},{t:'5개 → 1,500mL만 담김', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-b20', axis:'solve', diff:'basic', type:'choice', kind:'긴급 대응',
    title:'지진이 났을 때', scene:'safety',
    story:'수업 중에 교실이 흔들리기 시작했습니다.\n창문 가까이에 책상이 있습니다.\n복도에는 학생들이 뛰어 나가고 있습니다.\n선생님은 아직 말씀이 없습니다.',
    prompt:'가장 먼저 해야 할 행동은?',
    options:[
      {t:'책상 아래로 들어가 머리를 보호한다'},
      {t:'창문을 열고 밖을 내다본다'},
      {t:'복도로 뛰어 나간다'}
    ],
    answer:0,
    hint:'흔들리는 동안 무엇이 떨어질 수 있는지 생각해 봐.',
    explain:[
      { t:'1단계 · 위험한 것', d:'떨어지는 물건과 깨지는 유리가 위험해요.',
        viz:{type:'check', rows:[{t:'떨어지는 물건', ok:true},{t:'유리창', ok:true}]} },
      { t:'2단계 · 안전한 자세', d:'책상 아래로 들어가 머리를 보호해요. 흔들림이 멈춘 뒤에 이동해요.',
        viz:{type:'flow', nodes:['책상 아래','머리 보호','멈춘 뒤 이동']} },
      { t:'3단계 · 확인', d:'뛰어 나가거나 창문을 여는 것은 더 위험해요.',
        viz:{type:'check', rows:[{t:'책상 아래로', ok:true}]} }
    ]
  },

  /* ================= 탄탄 11~20 ================= */
  {
    id:'g56-solve-s11', axis:'solve', diff:'solid', type:'choice', kind:'조건 따져 계산',
    title:'어린이만 깎아 주는 입장료', scene:'lab',
    story:'과학관에 어른 3명과 어린이 7명이 함께 갑니다.\n어른 입장권은 8,000원, 어린이 입장권은 5,000원입니다.\n10명 이상이면 어린이 입장권만 20% 깎아 줍니다. 어른 입장권은 그대로입니다.\n인터넷으로 미리 예약하면 2,000원을 더 깎아 줍니다.',
    prompt:'인터넷으로 미리 예약했을 때, 입장료는 모두 얼마일까?',
    options:[
      {t:'50,000원'},
      {t:'45,200원'},
      {t:'52,000원'}
    ],
    answer:0,
    hint:'어른 입장권도 20% 깎이는지 규칙을 다시 읽어 봐.',
    explain:[
      { t:'1단계 · 할인 전 입장료', d:'어른 8,000 × 3 = 24,000원, 어린이 5,000 × 7 = 35,000원이라 합계는 59,000원이에요.',
        viz:{type:'table', head:['사람','계산','값'], rows:[['어른 3명','8,000 × 3','24,000원'],['어린이 7명','5,000 × 7','35,000원'],['합계','24,000 + 35,000','59,000원']]} },
      { t:'2단계 · 깎이는 것은 어린이뿐', d:'어린이 35,000원의 20%는 7,000원이라 28,000원이 돼요. 어른은 그대로이니 24,000 + 28,000 = 52,000원이에요.',
        viz:{type:'table', head:['구분','금액'], rows:[['어른 3명','24,000원'],['어린이 7명','28,000원'],['예약 전 합계','52,000원']]} },
      { t:'3단계 · 예약 할인까지', d:'52,000 − 2,000 = 50,000원이에요. 어른까지 깎는다고 보면 45,200원이 되어 규칙과 달라져요.',
        viz:{type:'check', rows:[{t:'어린이만 20% 할인', ok:true},{t:'예약 할인 2,000원 더', ok:true},{t:'어른도 할인된다고 보면 틀림', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-s12', axis:'solve', diff:'solid', type:'choice', kind:'예산 세우기',
    title:'25,000원으로 세 가지', scene:'market',
    story:'생일 준비로 세 가지를 사려고 합니다.\n케이크 15,000원, 초 2,000원, 풍선 3,000원입니다.\n음료수는 4,000원입니다.\n나는 25,000원을 가지고 있습니다.',
    prompt:'25,000원으로 살 수 있는 가장 알맞은 조합은?',
    options:[
      {t:'케이크, 초, 음료수'},
      {t:'케이크, 풍선, 음료수'},
      {t:'케이크, 초, 풍선, 음료수 모두'}
    ],
    answer:2,
    hint:'네 가지를 모두 더한 값과 25,000원을 견주어 봐.',
    explain:[
      { t:'1단계 · 네 가지 합', d:'15,000 + 2,000 + 3,000 + 4,000 = 24,000원이에요.',
        viz:{type:'table', head:['물건','값'], rows:[['케이크','15,000원'],['초','2,000원'],['풍선','3,000원'],['음료수','4,000원']]} },
      { t:'2단계 · 네 가지 모두', d:'24,000원이라 25,000원 안에 들어가요. 남는 돈은 1,000원이에요.',
        viz:{type:'check', rows:[{t:'네 가지 24,000원', ok:true},{t:'남는 돈 1,000원', ok:true}]} },
      { t:'3단계 · 확인', d:'네 가지를 모두 살 수 있어요. 세 가지만 고르면 생일 준비가 덜 돼요.',
        viz:{type:'bar', cap:25000, unit:'원', rows:[{label:'케이크', v:15000},{label:'초', v:2000},{label:'풍선', v:3000},{label:'음료', v:4000}]} }
    ]
  },
  {
    id:'g56-solve-s13', axis:'solve', diff:'solid', type:'booth', kind:'시간 배분',
    title:'90분을 세 활동에', scene:'classroom',
    story:'특별 수업은 90분입니다.\n설명, 실험, 정리 세 활동을 합니다.\n세 활동 합이 꼭 90분이 되어야 합니다.\n5분 단위로 나눕니다.',
    prompt:'90분을 세 활동에 나누어 봐. 5분 단위로 맞춰 봐.',
    total:90, prep:0, step:5,
    acts:[
      {k:'intro', n:'설명', min:10, max:25, def:20, color:'#2E7D5B'},
      {k:'test', n:'실험', min:30, max:50, def:30, color:'#4B5FB0'},
      {k:'clean', n:'정리', min:10, max:20, def:20, color:'#C0662A'}
    ],
    hint:'지금 합은 20 + 30 + 20 = 70분이야. 20분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 70분이에요.',
        viz:{type:'bar', cap:90, unit:'분', rows:[{label:'설명', v:20},{label:'실험', v:30},{label:'정리', v:20}]} },
      { t:'2단계 · 모자란 시간', d:'90 − 70 = 20분이에요.',
        viz:{type:'check', rows:[{t:'20분 더 필요', ok:true}]} },
      { t:'3단계 · 확인', d:'실험을 50분으로 늘리면 20 + 50 + 20 = 90분이에요.',
        viz:{type:'check', rows:[{t:'20, 50, 20', ok:true},{t:'합 90분', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s14', axis:'solve', diff:'solid', type:'choice', kind:'표로 계획',
    title:'방과 후 시간표 짜기', scene:'table',
    sceneParams:{head:['활동','요일','시간'],rows:[['피아노','화·목','3시 60분'],['축구','월·수','4시 90분'],['미술','금','3시 120분']],caption:'집에서 학원까지 20분'},
    story:'방과 후 활동 표입니다.\n피아노 화·목 3시 60분, 축구 월·수 4시 90분, 미술 금 3시 120분입니다.\n나는 피아노와 미술을 모두 배우고 싶습니다.\n집에서 학원까지 20분 걸립니다.',
    prompt:'두 활동을 모두 들으려면 어떻게 해야 할까?',
    options:[
      {t:'요일이 겹치지 않아 그대로 들으면 된다'},
      {t:'피아노를 그만두어야 한다'},
      {t:'미술을 다른 요일로 바꿔야 한다'}
    ],
    answer:0,
    hint:'요일과 시간이 겹치는지 하나씩 확인해 봐.',
    explain:[
      { t:'1단계 · 요일 확인', d:'피아노는 화·목, 미술은 금이에요. 겹치지 않아요.',
        viz:{type:'table', head:['활동','요일'], rows:[['피아노','화·목'],['미술','금'],['축구','월·수']]} },
      { t:'2단계 · 시간 확인', d:'피아노는 3시, 미술은 3시지만 요일이 달라요.',
        viz:{type:'check', rows:[{t:'요일이 다름', ok:true}]} },
      { t:'3단계 · 확인', d:'그대로 들을 수 있어요.',
        viz:{type:'check', rows:[{t:'두 활동 모두 가능', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s15', axis:'solve', diff:'solid', type:'choice', kind:'용량 계산',
    title:'2.4L를 400mL 컵에', scene:'river',
    story:'주스가 2.4L(2,400mL) 있습니다.\n컵은 400mL짜리입니다.\n일곱 명에게 한 컵씩 주려고 합니다.\n컵은 몇 개나 더 있어야 할까요?',
    prompt:'400mL 컵이 몇 개 모자랄까?',
    options:[
      {t:'한 개 모자란다'},
      {t:'두 개 모자란다'},
      {t:'모자라지 않는다'}
    ],
    answer:0,
    hint:'2,400 ÷ 400으로 몇 컵이 나오는지 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 담을 수 있는 컵', d:'2,400 ÷ 400 = 6컵이에요.',
        viz:{type:'bar', cap:2400, unit:'mL', rows:[{label:'6컵', v:2400}]} },
      { t:'2단계 · 필요한 컵', d:'일곱 명에게 한 컵씩이니 7컵이 필요해요.',
        viz:{type:'check', rows:[{t:'6컵 vs 7명', ok:true}]} },
      { t:'3단계 · 확인', d:'7 − 6 = 1컵이 모자라요.',
        viz:{type:'check', rows:[{t:'한 개 모자람', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s16', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'1박 2일 캠핑 가방 6kg', scene:'forest',
    story:'1박 2일 캠핑을 갑니다.\n가방은 6kg까지만 들 수 있습니다.\n가방 자체가 1.2kg입니다.\n물, 침낭, 손전등은 꼭 챙겨야 합니다.',
    prompt:'6kg을 넘지 않게 가방을 싸 봐. 꼭 챙길 것을 모두 넣어야 해.',
    cap:6, base:[{k:'bag', w:1.2}], need:['water','sleep','light'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'sleep', t:'침낭 꼭 챙기기'},{k:'light', t:'손전등 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:1.5, line:'물을 챙겼어요.'},
      {k:'sleep', n:'🛏️ 침낭', w:2.0, line:'침낭을 챙겼어요.'},
      {k:'light', n:'🔦 손전등', w:0.3, line:'손전등을 챙겼어요.'},
      {k:'pot', n:'🍳 냄비', w:1.2, line:'냄비는 요리에 필요해요.'},
      {k:'chair', n:'🪑 의자', w:1.8, line:'의자는 편하지만 무거워요.'}
    ],
    hint:'가방 1.2 + 물 1.5 + 침낭 2.0 + 손전등 0.3 = 5.0kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'모두 더하면 5.0kg이에요.',
        viz:{type:'bar', cap:6, unit:'kg', rows:[{label:'가방', v:1.2},{label:'물', v:1.5},{label:'침낭', v:2},{label:'손전등', v:0.3}]} },
      { t:'2단계 · 남은 무게', d:'6 − 5 = 1kg이에요.',
        viz:{type:'check', rows:[{t:'1kg 남음', ok:true}]} },
      { t:'3단계 · 확인', d:'냄비 1.2kg은 6.2kg이라 넘어요. 남은 1kg에는 넣을 것이 거의 없어요.',
        viz:{type:'check', rows:[{t:'냄비 → 6.2kg 넘음', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-s17', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'14kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 접시에는 14kg 추가, 오른쪽에는 5kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려 수평으로 만들어 봐. 2kg·3kg·4kg·5kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:14, right:5, weights:[2,3,4,5], maxAdd:2,
    hint:'14 − 5 = 9kg을 더 올려야 해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'9kg이에요.',
        viz:{type:'bar', cap:14, unit:'kg', rows:[{label:'왼쪽', v:14},{label:'오른쪽', v:5},{label:'더 필요', v:9}]} },
      { t:'2단계 · 조합', d:'4kg + 5kg = 9kg이에요.',
        viz:{type:'check', rows:[{t:'4kg + 5kg', ok:true}]} },
      { t:'3단계 · 확인', d:'3kg + 5kg은 8kg이라 모자라요.',
        viz:{type:'check', rows:[{t:'3kg + 5kg → 모자람', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-s18', axis:'solve', diff:'solid', type:'choice', kind:'최소 이동',
    title:'배달 경로를 정해 봐', scene:'map',
    sceneParams:{pins:[{x:40,y:128,label:'가게'},{x:100,y:112,label:'A'},{x:170,y:94,label:'B'},{x:250,y:118,label:'C'}]},
    story:'가게에서 세 집에 물건을 배달합니다.\nA집까지 300m, B집까지 500m, C집까지 400m입니다.\nA와 B 사이는 200m, B와 C 사이는 150m입니다.\n배달을 마치면 가게로 돌아와야 합니다.',
    prompt:'가장 짧게 도는 경로는?',
    options:[
      {t:'가게-A-B-C-가게'},
      {t:'가게-B-A-C-가게'},
      {t:'가게-C-B-A-가게'}
    ],
    answer:0,
    hint:'이웃한 집끼리 이어진 거리를 활용해 봐.',
    explain:[
      { t:'1단계 · 이어진 거리', d:'A-B 200m, B-C 150m로 이어져 있어요.',
        viz:{type:'map', pins:[{x:30,y:150,label:'가게'},{x:80,y:110,label:'A'},{x:140,y:90,label:'B'},{x:190,y:120,label:'C'}]} },
      { t:'2단계 · 경로 계산', d:'가게-A 300 + 200 + 150 + C-가게 400 = 1,050m예요.',
        viz:{type:'table', head:['구간','거리'], rows:[['가게-A','300m'],['A-B','200m'],['B-C','150m'],['C-가게','400m']]} },
      { t:'3단계 · 확인', d:'집을 거꾸로 돌면 먼 구간을 두 번 지나 더 멀어져요.',
        viz:{type:'check', rows:[{t:'가게-A-B-C-가게', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-s19', axis:'solve', diff:'solid', type:'choice', kind:'재계획',
    title:'공사로 길이 막히면', scene:'bus',
    story:'내일 아침 9시에 병원 예약이 있습니다.\n평소에는 버스로 30분 걸립니다.\n내일은 큰길 공사로 버스가 20분 더 걸립니다.\n지하철로 가면 35분이고 역까지 10분 걸어야 합니다.',
    prompt:'예약에 늦지 않으려면 어떻게 해야 할까?',
    options:[
      {t:'지하철로 가되 8시 10분에 집을 나선다'},
      {t:'버스를 타고 8시 30분에 나선다'},
      {t:'버스를 타고 8시 50분에 나선다'}
    ],
    answer:0,
    hint:'두 방법의 걸리는 시간을 각각 계산해 봐.',
    explain:[
      { t:'1단계 · 걸리는 시간', d:'버스는 50분, 지하철은 45분이에요.',
        viz:{type:'table', head:['방법','걸리는 시간'], rows:[['버스','50분'],['지하철','45분']]} },
      { t:'2단계 · 출발 시각', d:'지하철은 8시 10분에 나서면 8시 55분에 닿아요. 버스는 8시 20분에 나서야 해요.',
        viz:{type:'check', rows:[{t:'지하철 8:10 → 8:55', ok:true}]} },
      { t:'3단계 · 확인', d:'8시 30분 버스는 9시 20분에 닿아 늦어요.',
        viz:{type:'check', rows:[{t:'지하철 8:10 출발', ok:true},{t:'버스 8:30 → 늦음', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-s20', axis:'solve', diff:'solid', type:'choice', kind:'역할 나누기',
    title:'여섯 명이 네 역할 맡기', scene:'classroom',
    story:'모둠은 여섯 명이고 역할은 네 가지입니다.\n역할은 진행, 기록, 자료, 발표입니다.\n발표는 두 명이 나누어 맡습니다.\n나머지 역할은 한 명씩 맡습니다.',
    prompt:'역할을 나누는 방법으로 알맞은 것은?',
    options:[
      {t:'발표 둘, 나머지 역할 하나씩'},
      {t:'모든 역할을 둘씩 맡는다'},
      {t:'한 사람이 두 역할을 맡는다'}
    ],
    answer:0,
    hint:'2 + 1 + 1 + 1이 몇 명인지 세어 봐.',
    explain:[
      { t:'1단계 · 사람 수', d:'여섯 명이에요.',
        viz:{type:'check', rows:[{t:'6명', ok:true}]} },
      { t:'2단계 · 역할 수 세기', d:'발표 2명 + 진행 1 + 기록 1 + 자료 1 = 5명이에요. 한 명이 남아요.',
        viz:{type:'table', head:['역할','사람 수'], rows:[['발표','2명'],['진행','1명'],['기록','1명'],['자료','1명']]} },
      { t:'3단계 · 확인', d:'한 명이 더 발표를 도우면 6명이 모두 일을 맡아요.',
        viz:{type:'check', rows:[{t:'발표 2명, 나머지 1명씩', ok:true}]} }
    ]
  },

  /* ================= 도전 11~20 ================= */
  {
    id:'g56-solve-c11', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'7시간에 8개 타기', scene:'playground',
    story:'놀이공원에서 7시간을 쓸 수 있습니다.\n점심과 간식에 40분을 써야 합니다.\n기구는 여덟 개 이상 타야 합니다.\n아홉 개 중에서 골라야 합니다.',
    prompt:'7시간 안에 8개를 타려면 무엇을 골라야 할까?',
    limit:420, lunch:40, minRides:8,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'기차', m:25},
      {k:'cup', n:'컵회전', m:30},
      {k:'swing', n:'그네', m:35},
      {k:'slide', n:'미끄럼틀', m:40},
      {k:'boat', n:'보트', m:45},
      {k:'coaster', n:'롤러코스터', m:70},
      {k:'drop', n:'자이로드롭', m:60},
      {k:'water', n:'물놀이', m:90}
    ],
    hint:'점심 40분을 빼면 기구에 380분을 쓸 수 있어.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'420 − 40 = 380분이에요.',
        viz:{type:'bar', cap:420, unit:'분', rows:[{label:'전체', v:420},{label:'점심', v:40},{label:'기구', v:380}]} },
      { t:'2단계 · 짧은 것부터 여덟 개', d:'20+25+30+35+40+45+60+70 = 325분이에요.',
        viz:{type:'table', head:['기구','시간'], rows:[['회전목마','20분'],['기차','25분'],['컵회전','30분'],['그네','35분'],['미끄럼틀','40분'],['보트','45분'],['자이로드롭','60분'],['롤러코스터','70분']]} },
      { t:'3단계 · 확인', d:'물놀이 90분까지 넣으면 여덟 개를 채우기 어려워요. 325분이면 넉넉해요.',
        viz:{type:'check', rows:[{t:'여덟 개 = 325분', ok:true},{t:'점심 포함 365분 ≤ 420분', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c12', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'150분을 세 활동에', scene:'classroom',
    story:'발표 준비 시간은 150분입니다.\n자료 찾기, 발표문 쓰기, 연습을 합니다.\n세 활동 합이 꼭 150분이 되어야 합니다.\n10분 단위로 나눕니다.',
    prompt:'150분을 세 활동에 나누어 봐. 10분 단위로 맞춰 봐.',
    total:150, prep:0, step:10,
    acts:[
      {k:'find', n:'자료 찾기', min:30, max:50, def:30, color:'#2E7D5B'},
      {k:'write', n:'발표문 쓰기', min:50, max:70, def:50, color:'#4B5FB0'},
      {k:'practice', n:'연습', min:20, max:40, def:30, color:'#C0662A'}
    ],
    hint:'지금 합은 30 + 50 + 30 = 110분이야. 40분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 110분이에요.',
        viz:{type:'bar', cap:150, unit:'분', rows:[{label:'자료', v:30},{label:'쓰기', v:50},{label:'연습', v:30}]} },
      { t:'2단계 · 모자란 시간', d:'150 − 110 = 40분이에요.',
        viz:{type:'check', rows:[{t:'40분 더 필요', ok:true}]} },
      { t:'3단계 · 확인', d:'자료 40, 쓰기 70, 연습 40으로 나누면 150분이에요.',
        viz:{type:'check', rows:[{t:'40 + 70 + 40 = 150', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c13', axis:'solve', diff:'challenge', type:'choice', kind:'예산과 인원',
    title:'30,000원으로 다섯 명 먹이기', scene:'market',
    story:'나는 30,000원을 가지고 있습니다.\n다섯 명이 한 가지씩 먹으려고 합니다.\n김밥 4,000원, 라면 5,000원, 만두 3,000원입니다.\n음료는 1,500원씩 따로 삽니다.',
    prompt:'다섯 명이 먹고 음료까지 사려면 어떻게 해야 할까?',
    options:[
      {t:'김밥 셋과 만두 둘, 음료 다섯을 산다'},
      {t:'김밥 다섯 개만 사서 나눠 먹는다'},
      {t:'라면 다섯 개를 사서 나눠 먹는다'}
    ],
    answer:0,
    hint:'음료 다섯 개 값을 먼저 빼 봐.',
    explain:[
      { t:'1단계 · 음료 값', d:'1,500 × 5 = 7,500원이에요. 남는 돈은 22,500원이에요.',
        viz:{type:'check', rows:[{t:'30,000 − 7,500 = 22,500', ok:true}]} },
      { t:'2단계 · 보기별 음식 값', d:'김밥3+만두2 = 18,000원, 김밥5 = 20,000원, 라면5 = 25,000원이에요.',
        viz:{type:'table', head:['조합','값'], rows:[['김밥3+만두2','18,000원'],['김밥5','20,000원'],['라면5','25,000원']]} },
      { t:'3단계 · 확인', d:'라면 다섯은 25,000원이라 음료까지 사면 넘어요. 김밥 셋과 만두 둘은 18,000원으로 여유가 있어요.',
        viz:{type:'bar', cap:30000, unit:'원', rows:[{label:'음식', v:18000},{label:'음료', v:7500}]} }
    ]
  },
  {
    id:'g56-solve-c14', axis:'solve', diff:'challenge', type:'choice', kind:'최소 비용',
    title:'가장 싸게 보내는 방법', scene:'market',
    story:'상자를 다른 도시로 보내려고 합니다.\n무게는 6kg입니다.\nA 택배는 4,000원에 1kg당 500원을 더 받습니다.\nB 택배는 무게와 상관없이 8,000원입니다.\nC 택배는 3,000원에 1kg당 1,000원을 더 받습니다.',
    prompt:'가장 싼 방법은?',
    options:[
      {t:'B 택배, 8,000원'},
      {t:'A 택배, 7,000원'},
      {t:'C 택배, 9,000원'}
    ],
    answer:1,
    hint:'세 곳의 값을 모두 계산해 가장 작은 것을 골라.',
    explain:[
      { t:'1단계 · A 택배', d:'4,000 + (500 × 6) = 7,000원이에요.',
        viz:{type:'check', rows:[{t:'A: 7,000원', ok:true}]} },
      { t:'2단계 · C 택배', d:'3,000 + (1,000 × 6) = 9,000원이에요.',
        viz:{type:'table', head:['택배','값'], rows:[['A','7,000원'],['B','8,000원'],['C','9,000원']]} },
      { t:'3단계 · 확인', d:'가장 싼 것은 A 택배 7,000원이에요.',
        viz:{type:'bar', cap:9000, unit:'원', rows:[{label:'A', v:7000},{label:'B', v:8000},{label:'C', v:9000}]} }
    ]
  },
  {
    id:'g56-solve-c15', axis:'solve', diff:'challenge', type:'choice', kind:'일정 최적화',
    title:'네 가지 집안일을 가장 빨리', scene:'kitchen',
    story:'세탁기 50분, 밥솥 30분, 청소 25분, 설거지 20분이 걸립니다.\n세탁기와 밥솥은 켜 두면 혼자 돌아갑니다.\n청소와 설거지는 내가 직접 해야 합니다.\n세탁기는 끝나면 빨래를 널어야 하고 10분 걸립니다.',
    prompt:'모두 끝내는 데 가장 짧게 걸리는 시간은?',
    options:[
      {t:'60분'}, {t:'75분'}, {t:'105분'}, {t:'135분'}
    ],
    answer:0,
    hint:'내가 직접 해야 하는 시간은 45분이야. 기계가 도는 동안 할 수 있어.',
    explain:[
      { t:'1단계 · 내가 하는 일', d:'청소 25 + 설거지 20 = 45분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'청소', v:25},{label:'설거지', v:20},{label:'빨래 널기', v:10}]} },
      { t:'2단계 · 기계가 도는 시간', d:'세탁기 50분, 밥솥 30분은 그동안 함께 돌아가요.',
        viz:{type:'flow', nodes:['세탁기 50분','밥솥 30분','그 사이 청소·설거지']} },
      { t:'3단계 · 확인', d:'세탁기 50분 뒤 빨래 10분을 넣으면 60분이에요.',
        viz:{type:'check', rows:[{t:'50 + 10 = 60분', ok:true},{t:'105분 → 모두 더한 값', ok:false}]} }
    ]
  },
  {
    id:'g56-solve-c16', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'등산 가방 8kg', scene:'forest',
    story:'당일 등산을 갑니다.\n가방은 8kg까지 들 수 있습니다.\n가방 자체가 1.5kg입니다.\n물, 간식, 우비, 구급약은 꼭 챙겨야 합니다.\n정상까지 3시간 걸립니다.',
    prompt:'8kg을 넘지 않게 가방을 싸 봐. 꼭 챙길 것을 모두 넣어야 해.',
    cap:8, base:[{k:'bag', w:1.5}], need:['water','snack','coat','kit'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'snack', t:'간식 꼭 챙기기'},{k:'coat', t:'우비 꼭 챙기기'},{k:'kit', t:'구급약 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:2.0, line:'물을 넉넉히 챙겼어요.'},
      {k:'snack', n:'🍫 간식', w:0.7, line:'간식을 챙겼어요.'},
      {k:'coat', n:'🧥 우비', w:0.6, line:'우비를 챙겼어요.'},
      {k:'kit', n:'🩹 구급약', w:0.4, line:'구급약을 챙겼어요.'},
      {k:'camera', n:'📷 사진기', w:1.6, line:'사진기는 값지고 무거워요.'},
      {k:'stool', n:'🪑 의자', w:2.2, line:'의자는 아주 무거워요.'}
    ],
    hint:'가방 1.5 + 물 2.0 + 간식 0.7 + 우비 0.6 + 구급약 0.4 = 5.2kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'모두 더하면 5.2kg이에요.',
        viz:{type:'bar', cap:8, unit:'kg', rows:[{label:'가방', v:1.5},{label:'물', v:2},{label:'간식', v:0.7},{label:'우비', v:0.6},{label:'구급약', v:0.4}]} },
      { t:'2단계 · 남은 무게', d:'8 − 5.2 = 2.8kg이에요.',
        viz:{type:'check', rows:[{t:'2.8kg 남음', ok:true}]} },
      { t:'3단계 · 확인', d:'사진기 1.6kg은 6.8kg이라 괜찮아요. 의자 2.2kg은 7.4kg이라 딱 맞아요.',
        viz:{type:'check', rows:[{t:'사진기 → 6.8kg', ok:true},{t:'의자 → 7.4kg', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c17', axis:'solve', diff:'challenge', type:'choice', kind:'비율 혼합',
    title:'주스 2L를 만들려면', scene:'kitchen',
    story:'농축액과 물을 1대 3으로 섞어 주스를 만듭니다.\n완성된 주스는 2L(2,000mL)입니다.\n농축액과 물의 양을 구해야 합니다.\n비율은 부피로 계산합니다.',
    prompt:'농축액과 물은 각각 얼마일까?',
    options:[
      {t:'농축액 500mL, 물 1,500mL'},
      {t:'농축액 400mL, 물 1,600mL'},
      {t:'농축액 1,000mL, 물 1,000mL'}
    ],
    answer:0,
    hint:'1대 3이면 전체 4묶음 중 1묶음이 농축액이야.',
    explain:[
      { t:'1단계 · 묶음 수', d:'1 + 3 = 4묶음이에요.',
        viz:{type:'check', rows:[{t:'전체 4묶음', ok:true}]} },
      { t:'2단계 · 한 묶음', d:'2,000 ÷ 4 = 500mL예요.',
        viz:{type:'bar', cap:2000, unit:'mL', rows:[{label:'농축액', v:500},{label:'물', v:1500}]} },
      { t:'3단계 · 확인', d:'농축액 500mL, 물 1,500mL면 1대 3이에요.',
        viz:{type:'check', rows:[{t:'500 : 1,500 = 1 : 3', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c18', axis:'solve', diff:'challenge', type:'choice', kind:'위험 판단',
    title:'파도가 높아진 날의 결정', scene:'sea',
    story:'바다 체험 학습에서 파도가 높아졌습니다.\n일정에는 보트 체험이 들어 있습니다.\n안전 요원은 “보트는 취소”라고 알렸습니다.\n아이들은 “여기까지 왔는데 아쉽다”고 합니다.',
    prompt:'가장 알맞은 결정은?',
    options:[
      {t:'보트를 취소하고 안전한 체험으로 바꾼다'},
      {t:'아이들이 원하니 보트를 진행한다'},
      {t:'일정을 지키려고 짧게라도 탄다'}
    ],
    answer:0,
    hint:'되돌릴 수 없는 사고와 아쉬움 중 무엇이 더 큰가?',
    explain:[
      { t:'1단계 · 위험 요소', d:'파도가 높아 보트는 위험해요. 안전 요원도 취소라고 했어요.',
        viz:{type:'check', rows:[{t:'파도 높음', ok:true},{t:'안전 요원 취소', ok:true}]} },
      { t:'2단계 · 대안 찾기', d:'같은 시간에 할 수 있는 안전한 체험을 골라요.',
        viz:{type:'flow', nodes:['보트 취소','대체 체험','안전 유지']} },
      { t:'3단계 · 확인', d:'아쉬움은 나중에 풀 수 있지만 사고는 되돌릴 수 없어요.',
        viz:{type:'check', rows:[{t:'취소하고 대체 체험', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c19', axis:'solve', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'중고 자전거, 사진만 보고 살까?', scene:'market',
    story:'중고 자전거를 사려고 합니다.\n판매자는 “거의 새것”이라고 합니다.\n사진에는 자전거 앞부분만 나와 있습니다.\n오늘 안에 사면 3만 원을 깎아 준다고 합니다.',
    prompt:'가장 알맞은 결정은?',
    options:[
      {t:'전체 사진과 상태를 확인한 뒤 정한다'},
      {t:'깎아 준다니 바로 산다'},
      {t:'사진이 있으니 상태를 믿는다'}
    ],
    answer:0,
    hint:'사진에 빠진 부분이 무엇인지 찾아봐.',
    explain:[
      { t:'1단계 · 확인된 것', d:'앞부분 사진만 있고 상태 설명은 판매자의 말뿐이에요.',
        viz:{type:'check', rows:[{t:'앞부분만 사진', ok:true},{t:'상태 확인 안 됨', ok:true}]} },
      { t:'2단계 · 빠진 정보', d:'바퀴, 기어, 브레이크 상태를 알아야 해요.',
        viz:{type:'flow', nodes:['빠진 부분','확인 필요','결정']} },
      { t:'3단계 · 확인', d:'값을 깎아 주는 것은 상태를 확인한 뒤에도 이야기할 수 있어요.',
        viz:{type:'check', rows:[{t:'확인 뒤 결정', ok:true}]} }
    ]
  },
  {
    id:'g56-solve-c20', axis:'solve', diff:'challenge', type:'open', kind:'계획서 쓰기',
    title:'우리 동네 문제 해결 계획서', scene:'map',
    sceneParams:{pins:[{x:90,y:128,label:'횡단보도'},{x:200,y:96,label:'주민센터'},{x:310,y:68,label:'학교'}]},
    prompt:'우리 동네 문제 하나를 골라 해결 계획서를 써 봐. 문제, 까닭, 할 일, 필요한 사람과 돈, 예상되는 어려움을 모두 넣어 봐.',
    story:'우리 동네 횡단보도는 신호가 짧아 아이들이 뛰어 건넙니다.\n주민센터는 신호 시간을 늘리는 일을 맡습니다.\n예산은 한 해 동안 나누어 씁니다.\n주민 의견을 모으는 절차가 필요합니다.',
    guides:['“문제는 ○○입니다. 왜냐하면 …”','“할 일은 ○○이고, 필요한 사람은 ○○입니다.”'],
    min:40, placeholder:'예: 문제는 횡단보도 신호가 15초로 짧다는 것입니다. 왜냐하면 아이들이 뛰어 건너다 넘어지는 일이 있었기 때문입니다. 할 일은 신호를 25초로 늘리는 것이고, 필요한 사람은 주민센터 담당자와 주민 대표입니다. 예상되는 어려움은 예산이 부족할 수 있다는 점입니다.',
    explain:[
      { t:'1단계 · 문제와 까닭', d:'무엇이 문제이고 왜 문제인지 적어요.',
        viz:{type:'flow', nodes:['문제','까닭','영향']} },
      { t:'2단계 · 할 일과 사람', d:'누가 무엇을 할지, 무엇이 필요한지 적어요.',
        viz:{type:'check', rows:[{t:'할 일을 적음', ok:true},{t:'필요한 사람을 적음', ok:true}]} },
      { t:'3단계 · 어려움 예상', d:'예산이나 절차에서 생길 어려움을 미리 써요.',
        viz:{type:'check', rows:[{t:'어려움을 예상함', ok:true}]} }
    ]
  }
  ]
};
})();
