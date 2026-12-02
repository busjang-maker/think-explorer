/* ============================================================
   생각탐험대 v4 · 나무(초3·4) 문제해결력 뱅크 — 60문항
   기본 20 · 탄탄 20 · 도전 20 / 100% 오리지널 창작
   ============================================================ */
(function(){
window.TE_BANKS = window.TE_BANKS || {};
window.TE_BANKS['g34-solve'] = {
  key:'g34-solve', track:'g34', axis:'solve', grade:'초3·4', stage:'나무',
  title:'나무 문제해결력',
  items:[

  /* ================= 기본 10 ================= */
  {
    id:'g34-solve-b01', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'소풍 가방 3kg', scene:'park',
    story:'소풍 가방은 3kg까지 들 수 있어요.\n물과 도시락은 꼭 챙겨야 해요.',
    prompt:'3kg을 넘지 않게 가방을 싸 봐.',
    cap:3, base:[], need:['water','lunch'], conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물 1L', w:1.0, line:'물을 챙겼어요. 목마를 때 마셔요.'},
      {k:'lunch', n:'🍱 도시락', w:0.8, line:'도시락을 챙겼어요.'},
      {k:'snack', n:'🍪 과자', w:0.3, line:'과자는 가볍고 좋아요.'},
      {k:'book', n:'📚 책', w:0.7, line:'책은 재미있지만 조금 무거워요.'},
      {k:'ball', n:'⚽ 공', w:0.6, line:'공은 놀기 좋아요.'},
      {k:'mat', n:'🧺 돗자리', w:1.2, line:'돗자리는 넓게 펼 수 있어요.'}
    ],
    hint:'물 1.0 + 도시락 0.8 = 1.8kg. 3kg까지 1.2kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'물 1.0 + 도시락 0.8 = 1.8kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'물', v:1.0},{label:'도시락', v:0.8}]} },
      { t:'2단계 · 남은 무게', d:'3 − 1.8 = 1.2kg이에요.',
        viz:{type:'bar', cap:3, unit:'kg', rows:[{label:'지금까지', v:1.8},{label:'남은 무게', v:1.2}]} },
      { t:'3단계 · 더 넣기', d:'돗자리 1.2kg을 넣으면 딱 3kg이에요. 책과 공까지 넣으면 넘어요.',
        viz:{type:'check', rows:[{t:'돗자리까지 → 3.0kg', ok:true},{t:'책+공까지 → 3.1kg', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b02', axis:'solve', diff:'basic', type:'choice', kind:'거스름돈',
    title:'거스름돈은 얼마?', scene:'market',
    story:'문구점에서 공책 1,200원, 연필 800원, 지우개 500원을 샀어요.\n5,000원을 냈어요.',
    prompt:'거스름돈은 얼마일까?',
    options:[
      {t:'2,500원'}, {t:'2,800원'}, {t:'3,000원'}
    ],
    answer:0,
    hint:'먼저 쓴 돈을 모두 더해 봐. 1,200 + 800 + 500.',
    explain:[
      { t:'1단계 · 쓴 돈', d:'1,200 + 800 + 500 = 2,500원이에요.',
        viz:{type:'bar', cap:5000, unit:'원', rows:[{label:'공책', v:1200},{label:'연필', v:800},{label:'지우개', v:500}]} },
      { t:'2단계 · 거스름돈', d:'5,000 − 2,500 = 2,500원이에요.',
        viz:{type:'check', rows:[{t:'2,500원', ok:true}]} },
      { t:'3단계 · 확인', d:'쓴 돈과 거스름돈을 더하면 5,000원이 되어야 해요.',
        viz:{type:'check', rows:[{t:'2,500 + 2,500 = 5,000', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b03', axis:'solve', diff:'basic', type:'choice', kind:'시간 계산',
    title:'몇 시에 집에 도착할까?', scene:'bus',
    story:'3시 40분에 친구 집을 나섰어요.\n걸어서 버스 정류장까지 10분, 버스로 25분, 내려서 집까지 15분 걸려요.',
    prompt:'집에 도착하는 시각은?',
    options:[
      {t:'4시 20분'}, {t:'4시 30분'}, {t:'4시 40분'}
    ],
    answer:1,
    hint:'10 + 25 + 15 = 50분. 3시 40분에 50분을 더해 봐.',
    explain:[
      { t:'1단계 · 걸린 시간', d:'10 + 25 + 15 = 50분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'정류장까지', v:10},{label:'버스', v:25},{label:'집까지', v:15}]} },
      { t:'2단계 · 시각 더하기', d:'3시 40분 + 50분 = 4시 30분이에요.',
        viz:{type:'numberline', min:0, max:60, step:10, marks:[{v:40,label:'3:40'},{v:50,label:'4:30',color:'#C0662A'}]} },
      { t:'3단계 · 확인', d:'50분은 1시간이 안 되므로 4시 30분이 맞아요.',
        viz:{type:'check', rows:[{t:'4시 30분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b04', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'5kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽에 5kg, 오른쪽에 1kg이 있어. <b>오른쪽에만</b> 1kg·2kg·3kg 추를 올려 수평으로 만들어 봐. 한 번에 두 개까지 올릴 수 있어.',
    left:5, right:1, weights:[1,2,3], maxAdd:2,
    hint:'5 − 1 = 4kg이 더 필요해. 4kg을 만들 수 있는 조합을 찾아봐.',
    explain:[
      { t:'1단계 · 수평의 뜻', d:'왼쪽과 오른쪽 무게가 같아야 해요.',
        viz:{type:'check', rows:[{t:'왼쪽 = 오른쪽', ok:true}]} },
      { t:'2단계 · 더 필요한 무게', d:'5 − 1 = 4kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'왼쪽', v:5},{label:'오른쪽', v:1},{label:'더 필요', v:4}]} },
      { t:'3단계 · 조합', d:'3kg + 1kg = 4kg이에요. 2kg + 2kg은 2kg 추가가 하나뿐이라 안 돼요.',
        viz:{type:'check', rows:[{t:'3kg + 1kg', ok:true},{t:'2kg + 2kg', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b05', axis:'solve', diff:'basic', type:'choice', kind:'순서 정하기',
    title:'아침에 가장 바쁜 순서', scene:'kitchen',
    story:'아침에 할 일이 있어요.\n• 밥 먹기 20분\n• 세수 5분\n• 옷 입기 10분\n• 가방 챙기기 5분\n• 강아지 밥 주기 5분\n학교는 8시 30분에 가야 하고 지금은 7시 45분이에요.',
    prompt:'가장 알맞은 순서는?',
    options:[
      {t:'강아지 밥 → 세수 → 밥 → 옷 → 가방'},
      {t:'밥 → 옷 → 세수 → 가방 → 강아지 밥'},
      {t:'옷 → 밥 → 강아지 밥 → 세수 → 가방'}
    ],
    answer:0,
    hint:'모두 하는 데 걸리는 시간을 먼저 더해 봐. 45분이야.',
    explain:[
      { t:'1단계 · 전체 시간', d:'20 + 5 + 10 + 5 + 5 = 45분이에요.',
        viz:{type:'bar', cap:45, unit:'분', rows:[{label:'밥', v:20},{label:'세수', v:5},{label:'옷', v:10},{label:'가방', v:5},{label:'강아지', v:5}]} },
      { t:'2단계 · 시간 계산', d:'7시 45분 + 45분 = 8시 30분이에요. 딱 맞아요.',
        viz:{type:'check', rows:[{t:'45분 → 8:30', ok:true}]} },
      { t:'3단계 · 알맞은 순서', d:'세수 → 밥 → 옷 → 가방 순서가 자연스러워요. 밥을 먹은 뒤 옷을 입으면 옷에 음식이 묻을 일이 적고, 가방은 마지막에 챙겨요. 강아지 밥은 어느 때 해도 괜찮아요.',
        viz:{type:'flow', nodes:['세수','밥','옷','가방']} }
    ]
  },
  {
    id:'g34-solve-b06', axis:'solve', diff:'basic', type:'choice', kind:'똑같이 나누기',
    title:'쿠키를 상자에 담으면?', scene:'kitchen',
    story:'쿠키가 24개 있어요.\n상자 4개에 똑같이 담으려고 해요.',
    prompt:'상자 한 개에 몇 개씩 담아야 할까?',
    options:[
      {t:'5개'}, {t:'6개'}, {t:'8개'}
    ],
    answer:1,
    hint:'6 × 4 = 24인지 확인해 봐.',
    explain:[
      { t:'1단계 · 나누기', d:'24 ÷ 4 = 6이에요.',
        viz:{type:'bar', cap:8, unit:'개', rows:[{label:'6개씩 4상자', v:6}]} },
      { t:'2단계 · 확인', d:'6 + 6 + 6 + 6 = 24개예요.',
        viz:{type:'flow', nodes:['6','6','6','6']} },
      { t:'3단계 · 확인', d:'5개씩이면 20개, 8개씩이면 32개라 24개가 안 맞아요.',
        viz:{type:'check', rows:[{t:'6개씩', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b07', axis:'solve', diff:'basic', type:'choice', kind:'길 고르기',
    title:'도서관에 가는 길', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:330,y:64,label:'도서관'}]},
    story:'집에서 도서관까지 세 길이 있어요.\n• A: 1.2km, 횡단보도 2개\n• B: 0.9km, 공사 중\n• C: 1.0km, 횡단보도 1개\n공사 중인 길은 지금 지나갈 수 없어요.',
    prompt:'가장 알맞은 길은?',
    options:[
      {t:'A'}, {t:'B'}, {t:'C'}
    ],
    answer:2,
    hint:'B는 갈 수 없어. A와 C 중 거리가 짧고 신호가 적은 쪽을 골라.',
    explain:[
      { t:'1단계 · 갈 수 없는 길', d:'B는 공사 중이라 지나갈 수 없어요.',
        viz:{type:'check', rows:[{t:'B → 공사 중', ok:false}]} },
      { t:'2단계 · 남은 길 비교', d:'A 1.2km, C 1.0km예요. C가 200m 짧아요.',
        viz:{type:'bar', cap:1200, unit:'m', rows:[{label:'A', v:1200},{label:'C', v:1000}]} },
      { t:'3단계 · 확인', d:'C는 신호도 1개라 더 알맞아요.',
        viz:{type:'check', rows:[{t:'C 1.0km', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b08', axis:'solve', diff:'basic', type:'choice', kind:'준비물 확인',
    title:'빠진 준비물 찾기', scene:'classroom',
    story:'미술 시간 준비물은 앞치마, 물감, 붓, 스케치북, 물통이에요.\n내 가방에는 앞치마, 물감, 붓, 스케치북이 들어 있어요.',
    prompt:'더 챙겨야 하는 준비물은?',
    options:[
      {t:'물통'}, {t:'가위'}, {t:'풀'}
    ],
    answer:0,
    hint:'준비물 목록과 가방 속 물건을 하나씩 맞춰 봐.',
    explain:[
      { t:'1단계 · 목록과 비교', d:'앞치마, 물감, 붓, 스케치북은 있어요. 물통이 없어요.',
        viz:{type:'check', rows:[{t:'물감 → 있음', ok:true},{t:'물통 → 없음', ok:false}]} },
      { t:'2단계 · 더 챙길 것', d:'물통이 빠졌어요. 가위와 풀은 준비물 목록에 없어요.',
        viz:{type:'check', rows:[{t:'물통', ok:true}]} },
      { t:'3단계 · 확인', d:'목록을 하나씩 지워 보면 빠진 것을 쉽게 찾을 수 있어요.',
        viz:{type:'check', rows:[{t:'물통이 빠져 있음 → 더 챙김', ok:true},{t:'가위·풀은 준비물 아님', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b09', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'미술 준비물 가방 2kg', scene:'stationery',
    story:'미술 학원에 갈 거예요.\n가방은 2kg까지 들 수 있어요.\n앞치마와 물감은 꼭 챙겨야 해요.',
    prompt:'2kg을 넘지 않게 준비물을 챙겨 봐.',
    cap:2, base:[], need:['apron','paint'], conditions:[{k:'apron', t:'앞치마 꼭 챙기기'},{k:'paint', t:'물감 꼭 챙기기'}],
    items:[
      {k:'apron', n:'🥼 앞치마', w:0.4, line:'앞치마를 챙겼어요.'},
      {k:'paint', n:'🎨 물감', w:0.6, line:'물감을 챙겼어요.'},
      {k:'brush', n:'🖌️ 붓', w:0.2, line:'붓은 가벼워요.'},
      {k:'water', n:'🥤 물통', w:0.5, line:'물통은 무거워요.'},
      {k:'book', n:'📕 두꺼운 책', w:0.8, line:'책은 필요 없고 무거워요.'}
    ],
    hint:'앞치마 0.4 + 물감 0.6 = 1.0kg. 2kg까지 1.0kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'0.4 + 0.6 = 1.0kg이에요.',
        viz:{type:'bar', cap:2, unit:'kg', rows:[{label:'앞치마', v:0.4},{label:'물감', v:0.6}]} },
      { t:'2단계 · 남은 무게', d:'2 − 1.0 = 1.0kg이에요.',
        viz:{type:'bar', cap:2, unit:'kg', rows:[{label:'지금까지', v:1.0},{label:'남은 무게', v:1.0}]} },
      { t:'3단계 · 더 넣기', d:'붓과 물통을 넣으면 1.7kg이에요. 책까지 넣으면 2.5kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'붓+물통 → 1.7kg', ok:true},{t:'책까지 → 2.5kg', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b10', axis:'solve', diff:'basic', type:'choice', kind:'도움 요청',
    title:'휴대전화를 잃어버렸다면', scene:'bus',
    story:'버스에서 내린 뒤 휴대전화가 없는 것을 알았어요.\n버스는 이미 떠났고, 나는 정류장에 서 있어요.\n가방에는 교통카드와 집 열쇠가 있어요.',
    prompt:'가장 먼저 할 일은?',
    options:[
      {t:'버스 회사에 전화해 분실물을 문의한다.'},
      {t:'아무 버스나 타고 뒤쫓아가서 찾는다.'},
      {t:'그냥 집에 가서 기다린다.'}
    ],
    answer:0,
    hint:'먼저 버스를 찾을 수 있는 곳에 알려야 해.',
    explain:[
      { t:'1단계 · 상황 정리', d:'버스는 떠났고, 나는 정류장에 있어요. 교통카드가 있어요.',
        viz:{type:'check', rows:[{t:'버스 → 떠남', ok:true},{t:'교통카드 → 있음', ok:true}]} },
      { t:'2단계 · 할 수 있는 일', d:'버스 회사에 전화해 몇 번 버스인지, 몇 시에 탔는지 알려요.',
        viz:{type:'flow', nodes:['버스 회사 연락','버스 번호 알림','분실물 확인']} },
      { t:'3단계 · 확인', d:'아무 버스를 쫓거나 그냥 가면 찾기 어려워요.',
        viz:{type:'check', rows:[{t:'버스 회사에 문의', ok:true}]} }
    ]
  },

  /* ================= 탄탄 10 ================= */
  {
    id:'g34-solve-s01', axis:'solve', diff:'solid', type:'park', kind:'시간 계획',
    title:'놀이공원 3시간에 4개 타기', scene:'playground',
    story:'10시에 입장해 13시에 나와요.\n점심은 25분이 필요해요.\n이동 시간은 계산에 넣지 않아요.',
    prompt:'기구 <b>4개 이상</b>을 타면서 13시까지 끝내려면 어떻게 골라야 할까?',
    limit:180, lunch:25, minRides:4,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'꼬마기차', m:25},
      {k:'cup', n:'회전컵', m:30},
      {k:'bumper', n:'범퍼카', m:35},
      {k:'coaster', n:'미니코스터', m:45},
      {k:'water', n:'물놀이', m:55}
    ],
    hint:'180 − 25 = 155분. 네 개를 고르면 대부분 들어와. 다섯 개는 길이에 따라 달라.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'180 − 25 = 155분이에요.',
        viz:{type:'bar', cap:180, unit:'분', rows:[{label:'전체', v:180},{label:'점심', v:25},{label:'기구', v:155}]} },
      { t:'2단계 · 네 개', d:'20 + 25 + 30 + 35 = 110분이에요.',
        viz:{type:'bar', cap:155, unit:'분', rows:[{label:'회전목마', v:20},{label:'기차', v:25},{label:'회전컵', v:30},{label:'범퍼카', v:35}]} },
      { t:'3단계 · 다섯 개', d:'코스터(45)까지 넣으면 155분으로 딱 맞고, 물놀이(55)까지 넣으면 165분이라 넘어요.',
        viz:{type:'check', rows:[{t:'4개 → 110분', ok:true},{t:'5개 + 코스터 → 155분', ok:true},{t:'5개 + 물놀이 → 165분', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-s02', axis:'solve', diff:'solid', type:'choice', kind:'예산 맞추기',
    title:'4,000원으로 세 가지 사기', scene:'stationery',
    story:'준비물을 사야 해요.\n• 공책 1,500원\n• 연필 3자루 900원\n• 지우개 600원\n• 색연필 2,800원\n• 파일 1,200원\n4,000원으로 세 가지를 사려고 해요.',
    prompt:'4,000원으로 살 수 있는 세 가지는?',
    options:[
      {t:'공책 + 연필 + 색연필'},
      {t:'공책 + 연필 + 지우개'},
      {t:'색연필 + 파일 + 지우개'}
    ],
    answer:1,
    hint:'각 묶음의 값을 더해 4,000원과 비교해 봐.',
    explain:[
      { t:'1단계 · 첫 번째 묶음', d:'1,500 + 900 + 2,800 = 5,200원이라 1,200원 넘어요.',
        viz:{type:'bar', cap:4000, unit:'원', rows:[{label:'공책', v:1500},{label:'연필', v:900},{label:'색연필', v:2800}]} },
      { t:'2단계 · 두 번째 묶음', d:'1,500 + 900 + 600 = 3,000원으로 4,000원 안에 들어와요.',
        viz:{type:'check', rows:[{t:'3,000원 ≤ 4,000원', ok:true}]} },
      { t:'3단계 · 세 번째 묶음', d:'2,800 + 1,200 + 600 = 4,600원이라 600원 넘어요.',
        viz:{type:'table', head:['묶음','합계','4,000원 이하'], rows:[['공책+연필+색연필','5,200원','아니오'],['공책+연필+지우개','3,000원','예'],['색연필+파일+지우개','4,600원','아니오']], hi:[1,2]} }
    ]
  },
  {
    id:'g34-solve-s03', axis:'solve', diff:'solid', type:'booth', kind:'시간 나누기',
    title:'60분을 세 활동에', scene:'classroom',
    prompt:'모둠 활동 60분 중 준비·정리에 15분이 필요해요. 남은 45분을 세 활동에 나눠 봐. (5분 단위)',
    total:45, prep:15, step:5,
    acts:[
      {k:'read', n:'자료 읽기', min:10, max:20, def:10, color:'#2E7D5B'},
      {k:'talk', n:'의견 나누기', min:15, max:25, def:15, color:'#4B5FB0'},
      {k:'make', n:'정리하기', min:10, max:20, def:10, color:'#C0662A'}
    ],
    hint:'10 + 15 + 10 = 35분. 10분이 남아. 어디에 넣을까?',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'60 − 15 = 45분이에요.',
        viz:{type:'bar', cap:60, unit:'분', rows:[{label:'준비·정리', v:15},{label:'활동', v:45}]} },
      { t:'2단계 · 최소 시간', d:'10 + 15 + 10 = 35분이에요.',
        viz:{type:'bar', cap:45, unit:'분', rows:[{label:'자료', v:10},{label:'의견', v:15},{label:'정리', v:10},{label:'남음', v:10}]} },
      { t:'3단계 · 남은 10분', d:'자료에 5분, 정리에 5분을 더하면 45분이에요.',
        viz:{type:'check', rows:[{t:'자료 15 + 의견 15 + 정리 15 = 45', ok:true},{t:'의견 25 + 자료 10 + 정리 10 = 45', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s04', axis:'solve', diff:'solid', type:'choice', kind:'표 보고 계획',
    title:'표를 보고 시간표 짜기', scene:'table',
    sceneParams:{head:['시간','학원'],rows:[['10:00~11:30','수학'],['13:00~14:00','영어'],['15:00~16:00','태권도']],caption:'이동: 수학→영어 20분 · 영어→태권도 40분'},
    story:'토요일 학원 시간표예요.\n• 수학 10:00~11:30\n• 영어 13:00~14:00\n• 태권도 15:00~16:00\n집에서 수학 학원까지 30분, 수학에서 영어까지 20분, 영어에서 태권도까지 40분 걸려요.',
    prompt:'점심을 먹으려면 몇 분이 남을까?',
    options:[
      {t:'60분'}, {t:'70분'}, {t:'80분'}
    ],
    answer:1,
    hint:'수학이 끝난 11:30에 영어 학원까지 20분 가면 11:50. 영어는 13시 시작이야.',
    explain:[
      { t:'1단계 · 수학 후 이동', d:'11:30 + 20분 = 11:50에 영어 학원 근처에 도착해요.',
        viz:{type:'flow', nodes:['11:30 수학 끝','11:50 영어 도착','13:00 영어 시작']} },
      { t:'2단계 · 남은 시간', d:'11:50부터 13:00까지 70분이에요.',
        viz:{type:'bar', cap:70, unit:'분', rows:[{label:'점심 시간', v:70}]} },
      { t:'3단계 · 확인', d:'이동 시간 20분은 이미 빠졌으니 점심에 쓸 수 있는 시간은 70분이에요.',
        viz:{type:'check', rows:[{t:'70분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s05', axis:'solve', diff:'solid', type:'choice', kind:'용량 비교',
    title:'물병을 골라 봐', scene:'river',
    story:'물 1.5L를 담아야 해요.\n• 병 A: 500mL짜리 3개\n• 병 B: 1L짜리 2개\n• 병 C: 2L짜리 1개\n가방은 무게를 견뎌야 하고, 물 1L는 1kg이에요. 병 무게는 생각하지 않아요.',
    prompt:'1.5L를 병에 가득 채워 담을 수 있는 것은?',
    options:[
      {t:'A만 가능'}, {t:'A와 C 가능'}, {t:'B만 가능'}
    ],
    answer:0,
    hint:'각 병의 합을 계산해 1.5L와 같은지 봐.',
    explain:[
      { t:'1단계 · 합 계산', d:'A는 500 × 3 = 1.5L, B는 1 × 2 = 2L, C는 2L예요.',
        viz:{type:'table', head:['병','합'], rows:[['A 500mL×3','1.5L'],['B 1L×2','2L'],['C 2L×1','2L']]} },
      { t:'2단계 · 1.5L 찾기', d:'A가 정확히 1.5L예요. C는 2L라 넘쳐요.',
        viz:{type:'check', rows:[{t:'A → 1.5L', ok:true},{t:'B → 2L', ok:false}]} },
      { t:'3단계 · 확인', d:'보기 중 “A만 가능”이 맞아요. C는 2L라 1.5L를 넘겨요.',
        viz:{type:'check', rows:[{t:'A만 가능', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s06', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'피크닉 가방 4kg', scene:'park',
    story:'가족 피크닉 가방은 4kg까지 들 수 있어요.\n돗자리와 도시락은 꼭 챙겨야 해요.',
    prompt:'4kg을 넘지 않게 가방을 싸 봐.',
    cap:4, base:[], need:['mat','lunch'], conditions:[{k:'mat', t:'돗자리 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'mat', n:'🧺 돗자리', w:1.2, line:'돗자리를 챙겼어요.'},
      {k:'lunch', n:'🍱 도시락', w:1.0, line:'도시락을 챙겼어요.'},
      {k:'water', n:'💧 물 1L', w:1.0, line:'물은 꼭 필요해요.'},
      {k:'ball', n:'⚽ 공', w:0.5, line:'공은 가볍고 재미있어요.'},
      {k:'chair', n:'🪑 의자', w:1.8, line:'의자는 편하지만 무거워요.'}
    ],
    hint:'돗자리 1.2 + 도시락 1.0 = 2.2kg. 4kg까지 1.8kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'1.2 + 1.0 = 2.2kg이에요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'돗자리', v:1.2},{label:'도시락', v:1.0}]} },
      { t:'2단계 · 남은 무게', d:'4 − 2.2 = 1.8kg이에요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'지금까지', v:2.2},{label:'남은 무게', v:1.8}]} },
      { t:'3단계 · 더 넣기', d:'물과 공을 넣으면 3.7kg이에요. 의자까지 넣으면 5.5kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'물+공 → 3.7kg', ok:true},{t:'의자까지 → 5.5kg', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-s07', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'8kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽에 8kg, 오른쪽에 3kg이 있어. <b>오른쪽에만</b> 1kg·2kg·5kg 추를 올려 수평으로 만들어 봐. 한 번에 두 개까지 올릴 수 있어.',
    left:8, right:3, weights:[1,2,5], maxAdd:2,
    hint:'8 − 3 = 5kg이 더 필요해. 5kg 하나로도, 2kg + 1kg으로도 만들 수 있을까?',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'8 − 3 = 5kg이에요.',
        viz:{type:'bar', cap:8, unit:'kg', rows:[{label:'왼쪽', v:8},{label:'오른쪽', v:3},{label:'더 필요', v:5}]} },
      { t:'2단계 · 조합', d:'5kg 하나를 올리면 8kg이 돼요.',
        viz:{type:'check', rows:[{t:'5kg 하나', ok:true}]} },
      { t:'3단계 · 다른 조합', d:'2kg + 1kg은 3kg이라 모자라요. 5kg 하나가 정답이에요.',
        viz:{type:'check', rows:[{t:'2kg + 1kg → 6kg, 모자람', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-s08', axis:'solve', diff:'solid', type:'choice', kind:'최소 이동',
    title:'가장 짧게 도는 길', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:120,y:116,label:'은행'},{x:200,y:96,label:'마트'},{x:300,y:70,label:'우체국'}]},
    story:'집에서 은행, 마트, 우체국을 들렀다 집으로 돌아오려 해요.\n• 집→은행 400m\n• 은행→마트 200m\n• 마트→우체국 300m\n• 우체국→집 700m\n• 은행→우체국 600m\n• 마트→집 500m',
    prompt:'세 곳을 모두 들르는 가장 짧은 길은?',
    options:[
      {t:'집→은행→마트→우체국→집'},
      {t:'집→은행→우체국→마트→집'},
      {t:'집→마트→은행→우체국→집'}
    ],
    answer:0,
    hint:'각 길의 거리를 더해 세 가지를 비교해 봐.',
    explain:[
      { t:'1단계 · 첫 길', d:'400 + 200 + 300 + 700 = 1,600m예요.',
        viz:{type:'flow', nodes:['집','은행 400','마트 200','우체국 300','집 700']} },
      { t:'2단계 · 다른 길', d:'두 번째는 400+600+300+500 = 1,800m, 세 번째는 500+200+600+700 = 2,000m예요.',
        viz:{type:'bar', cap:2000, unit:'m', rows:[{label:'첫 길', v:1600},{label:'둘째 길', v:1800},{label:'셋째 길', v:2000}]} },
      { t:'3단계 · 확인', d:'가장 짧은 길은 1,600m예요.',
        viz:{type:'check', rows:[{t:'집→은행→마트→우체국→집', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s09', axis:'solve', diff:'solid', type:'choice', kind:'재계획',
    title:'계획이 바뀌면', scene:'weather',
    story:'오후에 소풍을 갈 계획이에요.\n• 공원까지 20분\n• 놀이 60분\n• 간식 20분\n오후 3시에 비가 온다는 예보가 있어요.\n지금은 오후 1시예요.',
    prompt:'비를 피하면서 계획을 지키려면 어떻게 해야 할까?',
    options:[
      {t:'1시에 출발해 2시 40분까지 놀고 돌아온다.'},
      {t:'3시까지 공원에서 계속 기다린다.'},
      {t:'오늘은 포기하고 집에 돌아간다.'}
    ],
    answer:0,
    hint:'비가 오기 전에 집에 돌아오려면 몇 시에 출발해야 할까?',
    explain:[
      { t:'1단계 · 필요한 시간', d:'20 + 60 + 20 + 20(돌아오는 길) = 120분이에요.',
        viz:{type:'bar', cap:120, unit:'분', rows:[{label:'가기', v:20},{label:'놀이', v:60},{label:'간식', v:20},{label:'오기', v:20}]} },
      { t:'2단계 · 출발 시각', d:'3시에 비가 오니 1시에 출발해야 3시 전에 돌아와요.',
        viz:{type:'check', rows:[{t:'1시 출발 → 3시 도착', ok:true}]} },
      { t:'3단계 · 확인', d:'비를 맞으며 기다리는 것보다 시간을 맞춰 다녀오는 것이 좋아요.',
        viz:{type:'check', rows:[{t:'1시 출발', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s10', axis:'solve', diff:'solid', type:'choice', kind:'역할 나누기',
    title:'모둠 역할 정하기', scene:'classroom',
    story:'모둠 발표를 준비해요. 할 일은 자료 찾기, 그림 그리기, 발표하기, 시간 지키기예요.\n• 가온이는 그림을 잘 그려요.\n• 하람이는 말을 잘해요.\n• 지안이는 자료를 찾는 것을 좋아해요.\n• 나는 시간을 잘 지켜요.',
    prompt:'가장 알맞은 역할 나누기는?',
    options:[
      {t:'가온-그림, 하람-발표, 지안-자료, 나-시간'},
      {t:'가온-발표, 하람-자료, 지안-시간, 나-그림'},
      {t:'모두 자료 찾기를 한다.'}
    ],
    answer:0,
    hint:'각자 잘하는 것과 역할을 맞춰 봐.',
    explain:[
      { t:'1단계 · 잘하는 것', d:'가온 그림, 하람 말, 지안 자료, 나 시간이에요.',
        viz:{type:'table', head:['사람','잘하는 것'], rows:[['가온','그림'],['하람','말'],['지안','자료'],['나','시간']]} },
      { t:'2단계 · 역할 맞추기', d:'잘하는 것을 역할로 이어 주면 일이 빨라져요.',
        viz:{type:'flow', nodes:['그림-가온','발표-하람','자료-지안','시간-나']} },
      { t:'3단계 · 확인', d:'모두 같은 일을 하면 역할이 겹쳐요.',
        viz:{type:'check', rows:[{t:'각자 잘하는 역할', ok:true}]} }
    ]
  },

  /* ================= 도전 10 ================= */
  {
    id:'g34-solve-c01', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'5시간에 6개 타기', scene:'playground',
    story:'11시에 입장해 16시에 나와요.\n점심은 30분이 필요해요.\n이동 시간은 계산에 넣지 않아요.',
    prompt:'기구 <b>6개 이상</b>을 타면서 16시까지 끝내려면 어떻게 골라야 할까?',
    limit:300, lunch:30, minRides:6,
    rides:[
      {k:'carousel', n:'회전목마', m:20},
      {k:'train', n:'꼬마기차', m:25},
      {k:'cup', n:'회전컵', m:25},
      {k:'swing', n:'그네놀이', m:30},
      {k:'bumper', n:'범퍼카', m:35},
      {k:'coaster', n:'미니코스터', m:50},
      {k:'water', n:'물놀이', m:60}
    ],
    hint:'300 − 30 = 270분. 여섯 개를 고르는데 가장 긴 것까지 넣으면 넘칠 수 있어.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'300 − 30 = 270분이에요.',
        viz:{type:'bar', cap:300, unit:'분', rows:[{label:'전체', v:300},{label:'점심', v:30},{label:'기구', v:270}]} },
      { t:'2단계 · 짧은 여섯 개', d:'20+25+25+30+35+50 = 185분이에요.',
        viz:{type:'bar', cap:270, unit:'분', rows:[{label:'회전목마', v:20},{label:'기차', v:25},{label:'회전컵', v:25},{label:'그네', v:30},{label:'범퍼카', v:35},{label:'코스터', v:50}]} },
      { t:'3단계 · 일곱 개', d:'물놀이까지 넣으면 245분으로 270분 안에 들어와요. 일곱 개도 가능해요.',
        viz:{type:'check', rows:[{t:'6개 → 185분', ok:true},{t:'7개 → 245분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c02', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'90분을 세 활동에 나누기', scene:'classroom',
    prompt:'부스를 90분 운영해요. 준비와 정리에 10분이 필요하고, 남은 80분을 세 활동에 나눠요. (5분 단위)',
    total:80, prep:10, step:5,
    acts:[
      {k:'quiz', n:'퀴즈', min:20, max:25, def:20, color:'#2E7D5B'},
      {k:'poster', n:'포스터', min:20, max:60, def:20, color:'#4B5FB0'},
      {k:'promo', n:'홍보', min:30, max:60, def:30, color:'#C0662A'}
    ],
    hint:'20 + 20 + 30 = 70분. 10분이 남아. 퀴즈는 25분을 넘기면 집중이 떨어져.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'90 − 10 = 80분이에요.',
        viz:{type:'bar', cap:90, unit:'분', rows:[{label:'준비·정리', v:10},{label:'활동', v:80}]} },
      { t:'2단계 · 최소 시간', d:'20 + 20 + 30 = 70분이에요.',
        viz:{type:'bar', cap:80, unit:'분', rows:[{label:'퀴즈', v:20},{label:'포스터', v:20},{label:'홍보', v:30},{label:'남음', v:10}]} },
      { t:'3단계 · 남은 10분', d:'퀴즈를 25분으로 늘리고 포스터를 25분으로 하면 80분이에요.',
        viz:{type:'check', rows:[{t:'퀴즈 25 + 포스터 25 + 홍보 30 = 80', ok:true},{t:'퀴즈 30 → 최대 25분 초과', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-c03', axis:'solve', diff:'challenge', type:'choice', kind:'여러 조건',
    title:'생일 준비 예산', scene:'market',
    story:'친구 생일 준비를 해요.\n• 예산 10,000원\n• 케이크 6,000원은 꼭 사야 해요.\n• 친구 4명이 먹을 음료가 필요해요. 음료 1개 800원.\n• 풍선은 800원, 초는 500원이에요.',
    prompt:'예산 안에서 가장 알맞은 준비는?',
    options:[
      {t:'케이크 + 음료 4개 + 풍선'},
      {t:'케이크 + 음료 4개 + 풍선 + 초'},
      {t:'케이크만 산다.'}
    ],
    answer:0,
    hint:'케이크 6,000 + 음료 3,200 = 9,200. 남은 800원으로 살 수 있는 것을 봐.',
    explain:[
      { t:'1단계 · 꼭 필요한 것', d:'케이크 6,000 + 음료 4개 3,200 = 9,200원이에요.',
        viz:{type:'bar', cap:10000, unit:'원', rows:[{label:'케이크', v:6000},{label:'음료 4', v:3200}]} },
      { t:'2단계 · 남은 돈', d:'10,000 − 9,200 = 800원이에요.',
        viz:{type:'check', rows:[{t:'800원 남음', ok:true}]} },
      { t:'3단계 · 더 살 수 있는 것', d:'풍선 800원을 사면 딱 10,000원이에요. 초 500원까지 사면 10,500원이라 넘어요.',
        viz:{type:'check', rows:[{t:'케이크 + 음료 4개 + 풍선 = 10,000원', ok:true},{t:'초까지 → 10,500원', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-c04', axis:'solve', diff:'challenge', type:'choice', kind:'일정 최적화',
    title:'가장 짧게 끝내는 순서', scene:'kitchen',
    story:'저녁 준비를 해요.\n• 밥 짓기 30분 (기다리는 동안 다른 일 가능)\n• 국 끓이기 15분 (불 앞을 떠나면 안 됨)\n• 상 차리기 10분\n• 설거지 25분',
    prompt:'모두 끝내는 가장 짧은 시간은?',
    options:[
      {t:'55분'}, {t:'60분'}, {t:'70분'}
    ],
    answer:0,
    hint:'밥이 되는 30분 동안 국을 끓이고 상을 차릴 수 있어.',
    explain:[
      { t:'1단계 · 겹칠 수 있는 일', d:'밥 30분 동안 국 15분과 상 차리기 10분을 할 수 있어요.',
        viz:{type:'bar', cap:55, unit:'분', rows:[{label:'밥', v:30},{label:'국', v:15},{label:'상', v:10}]} },
      { t:'2단계 · 겹치기', d:'밥을 먼저 켜고, 그동안 국과 상을 준비해요.',
        viz:{type:'flow', nodes:['밥 켜기','국 끓이기','상 차리기','설거지']} },
      { t:'3단계 · 합계', d:'밥 30분 + 설거지 25분 = 55분이에요. 국과 상은 밥이 되는 동안 끝나요.',
        viz:{type:'check', rows:[{t:'30 + 25 = 55분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c05', axis:'solve', diff:'challenge', type:'choice', kind:'자료로 고르기',
    title:'가장 좋은 체험 학습', scene:'park',
    story:'체험 학습 장소를 고르려고 해요.\n• A 박물관: 입장료 3,000원, 이동 40분, 비 오는 날에도 가능\n• B 농장: 입장료 5,000원, 이동 30분, 비가 오면 체험 취소\n• C 숲 체험: 입장료 2,000원, 이동 50분, 비 오는 날 미끄러움\n오늘 오후에 비가 온다고 해요. 예산은 4,000원이에요.',
    prompt:'오늘 가장 알맞은 장소는?',
    options:[
      {t:'A 박물관'}, {t:'B 농장'}, {t:'C 숲 체험'}
    ],
    answer:0,
    hint:'비, 예산, 이동 시간을 모두 만족하는 곳을 찾아.',
    explain:[
      { t:'1단계 · 예산', d:'4,000원 이하는 A와 C예요. B는 5,000원이라 넘어요.',
        viz:{type:'table', head:['장소','입장료','비 오는 날'], rows:[['A','3,000원','가능'],['B','5,000원','취소'],['C','2,000원','미끄러움']], hi:[0,2]} },
      { t:'2단계 · 비 조건', d:'B는 비가 오면 취소되고, C는 미끄러워요. A는 실내라 괜찮아요.',
        viz:{type:'check', rows:[{t:'A → 비에도 가능', ok:true},{t:'C → 미끄러움', ok:false}]} },
      { t:'3단계 · 확인', d:'예산과 날씨를 모두 만족하는 곳은 A예요.',
        viz:{type:'check', rows:[{t:'A 박물관', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c06', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'캠핑 가방 6kg', scene:'forest',
    story:'캠핑 가방은 6kg까지 들 수 있어요.\n텐트와 물, 주먹밥은 꼭 챙겨야 해요.',
    prompt:'6kg을 넘지 않게 가방을 싸 봐.',
    cap:6, base:[], need:['tent','water','food'], conditions:[{k:'tent', t:'텐트 꼭 챙기기'},{k:'water', t:'물 꼭 챙기기'},{k:'food', t:'주먹밥 꼭 챙기기'}],
    items:[
      {k:'tent', n:'⛺ 텐트', w:2.5, line:'텐트를 챙겼어요.'},
      {k:'water', n:'💧 물 2L', w:2.0, line:'물은 꼭 필요해요.'},
      {k:'food', n:'🍙 주먹밥', w:0.6, line:'주먹밥은 든든해요.'},
      {k:'choc', n:'🍫 초콜릿', w:0.4, line:'초콜릿은 가벼워요.'},
      {k:'chair', n:'🪑 의자', w:1.5, line:'의자는 무거워요.'}
    ],
    hint:'텐트 2.5 + 물 2.0 = 4.5kg. 6kg까지 1.5kg이 남았어.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'2.5 + 2.0 + 0.6 = 5.1kg이에요.',
        viz:{type:'bar', cap:6, unit:'kg', rows:[{label:'텐트', v:2.5},{label:'물', v:2.0},{label:'주먹밥', v:0.6}]} },
      { t:'2단계 · 남은 무게', d:'6 − 5.1 = 0.9kg이에요.',
        viz:{type:'bar', cap:6, unit:'kg', rows:[{label:'지금까지', v:5.1},{label:'남은 무게', v:0.9}]} },
      { t:'3단계 · 더 넣기', d:'초콜릿 0.4kg을 넣으면 5.5kg으로 괜찮아요. 의자 1.5kg까지 넣으면 6.6kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'초콜릿까지 → 5.5kg', ok:true},{t:'의자까지 → 6.6kg', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-c07', axis:'solve', diff:'challenge', type:'choice', kind:'용량 나누기',
    title:'물을 정확히 나누려면', scene:'river',
    story:'5L 통에 물이 가득 있어요.\n3L 통과 2L 통이 있어요.\n세 통에 물을 나눠 담아 5L를 정확히 3L와 2L로 나누려고 해요.',
    prompt:'가장 간단한 방법은?',
    options:[
      {t:'5L 통에서 3L 통을 가득 채우면 2L가 남는다.'},
      {t:'2L 통을 두 번 채워서 4L를 만든다.'},
      {t:'물을 모두 버리고 처음부터 다시 받는다.'}
    ],
    answer:0,
    hint:'5L에서 3L를 덜어내면 얼마가 남을까?',
    explain:[
      { t:'1단계 · 통의 크기', d:'5L, 3L, 2L 통이 있어요.',
        viz:{type:'table', head:['통','크기'], rows:[['큰 통','5L'],['중간 통','3L'],['작은 통','2L']]} },
      { t:'2단계 · 덜어내기', d:'5L 통에서 3L 통을 가득 채우면 5 − 3 = 2L가 남아요.',
        viz:{type:'flow', nodes:['5L','3L 통 채움','2L 남음']} },
      { t:'3단계 · 확인', d:'3L와 2L로 정확히 나뉘었어요.',
        viz:{type:'check', rows:[{t:'3L + 2L = 5L', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c08', axis:'solve', diff:'challenge', type:'choice', kind:'긴급 상황',
    title:'가스 냄새가 났다면', scene:'kitchen',
    story:'부엌에서 가스 냄새가 나요.\n불은 꺼져 있고, 창문은 닫혀 있어요.\n나는 혼자 집에 있어요.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'창문을 열고 밖으로 나가 어른에게 알린다.'},
      {t:'불을 켜서 방을 밝게 한다.'},
      {t:'가스레인지를 손으로 만져 본다.'},
      {t:'방에 들어가서 문을 꼭 닫는다.'}
    ],
    answer:0,
    hint:'가스는 불꽃이나 전기 스파크에 위험해. 무엇을 하면 안 될까?',
    explain:[
      { t:'1단계 · 위험한 행동', d:'불을 켜거나 전기 스위치를 만지면 스파크가 생길 수 있어요.',
        viz:{type:'check', rows:[{t:'불 켜기 → 매우 위험', ok:false},{t:'레인지 만지기 → 위험', ok:false}]} },
      { t:'2단계 · 안전한 행동', d:'창문을 열어 공기를 통하게 하고, 밖으로 나가 어른에게 알려요.',
        viz:{type:'flow', nodes:['창문 열기','밖으로 나가기','어른에게 알리기','119']} },
      { t:'3단계 · 확인', d:'먼저 안전한 곳으로 이동하는 것이 가장 중요해요.',
        viz:{type:'check', rows:[{t:'창문 열고 밖으로', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c09', axis:'solve', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'결정을 미뤄야 할까?', scene:'market',
    story:'친구가 “이 신발이 좋아”라고 해서 사려고 해요.\n신발 가격은 30,000원이에요.\n내가 가진 돈은 25,000원이에요.\n친구는 “다음 주에 세일한대”라고 말해요.',
    prompt:'지금 가장 알맞은 결정은?',
    options:[
      {t:'세일 가격을 확인한 뒤 결정한다.'},
      {t:'지금 바로 산다.'},
      {t:'친구에게 돈을 빌려 산다.'},
      {t:'신발을 포기한다.'}
    ],
    answer:0,
    hint:'지금 사면 돈이 모자라. 세일 가격을 모르는 상태에서 결정해도 될까?',
    explain:[
      { t:'1단계 · 지금 상황', d:'가격 30,000원, 가진 돈 25,000원이라 지금은 살 수 없어요.',
        viz:{type:'bar', cap:30000, unit:'원', rows:[{label:'가진 돈', v:25000},{label:'가격', v:30000}]} },
      { t:'2단계 · 필요한 정보', d:'다음 주 세일 가격을 모르면 결정하기 어려워요.',
        viz:{type:'flow', nodes:['세일 가격 확인','예산 비교','결정']} },
      { t:'3단계 · 확인', d:'모르는 정보를 먼저 확인하는 것이 바른 결정이에요.',
        viz:{type:'check', rows:[{t:'세일 가격 확인 후 결정', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c10', axis:'solve', diff:'challenge', type:'open', kind:'계획 세우기',
    title:'우리 반 체험 학습 계획', scene:'map',
    sceneParams:{pins:[{x:110,y:120,label:'박물관'},{x:200,y:96,label:'수목원'},{x:300,y:70,label:'과학관'}]},
    prompt:'우리 반 30명이 체험 학습을 갑니다. 장소, 이동 방법, 예산, 준비물을 정하고 그렇게 정한 까닭을 써 봐.',
    story:'체험 학습 조건이 있어요.\n• 예산은 한 사람당 15,000원\n• 이동 시간은 1시간 이내\n• 비가 와도 할 수 있는 곳\n• 30명이 함께 할 수 있는 곳\n후보: 박물관(10,000원, 30분), 수목원(8,000원, 50분), 과학관(12,000원, 40분)',
    guides:['나는 ○○를 고른다. 왜냐하면…','예산은… 이동 시간은…'],
    min:20, placeholder:'예: 나는 과학관을 고른다. 왜냐하면 비가 와도 실내에서 할 수 있고, 예산 15,000원 안에 들어오기 때문이다.',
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
    id:'g34-solve-b11', axis:'solve', diff:'basic', type:'choice', kind:'할인 계산',
    title:'할인하면 얼마일까?', scene:'market',
    story:'운동화 정가는 40,000원입니다.\n오늘은 25% 할인을 합니다.\n나는 40,000원을 가지고 있습니다.\n할인은 정가에서 계산합니다.',
    prompt:'할인한 가격은 얼마일까?',
    options:[
      {t:'30,000원'}, {t:'35,000원'}, {t:'10,000원'}, {t:'25,000원'}
    ],
    answer:0,
    hint:'25%는 4분의 1이야. 40,000원의 4분의 1을 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 할인액', d:'40,000 ÷ 4 = 10,000원이에요.',
        viz:{type:'bar', cap:40000, unit:'원', rows:[{label:'정가', v:40000}]} },
      { t:'2단계 · 할인 후', d:'40,000 − 10,000 = 30,000원이에요.',
        viz:{type:'numberline', min:0, max:40000, step:10000, marks:[{v:10000,label:'할인'},{v:30000,label:'30,000'},{v:40000,label:'정가'}]} },
      { t:'3단계 · 확인', d:'25% 할인은 4분의 1을 빼는 것과 같아요.',
        viz:{type:'check', rows:[{t:'30,000원', ok:true},{t:'10,000원 → 할인액만', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b12', axis:'solve', diff:'basic', type:'choice', kind:'똑같이 나누기',
    title:'초콜릿을 똑같이 나누면', scene:'classroom',
    story:'초콜릿이 24개 있습니다.\n우리 모둠은 6명입니다.\n한 사람에게 똑같이 나누어 주려고 합니다.\n남는 초콜릿은 없게 하려고 합니다.',
    prompt:'한 사람이 몇 개씩 받을까?',
    options:[
      {t:'4개'}, {t:'3개'}, {t:'5개'}, {t:'6개'}
    ],
    answer:0,
    hint:'6 × 4가 24가 되는지 확인해 봐.',
    explain:[
      { t:'1단계 · 나누기', d:'24 ÷ 6 = 4예요.',
        viz:{type:'table', head:['사람','초콜릿'], rows:[['1','4개'],['2','4개'],['3','4개']]} },
      { t:'2단계 · 확인 계산', d:'4개씩 6명이면 24개로 딱 맞아요.',
        viz:{type:'flow', nodes:['4개','×6명','24개']} },
      { t:'3단계 · 확인', d:'5개씩이면 30개가 필요해 모자라요.',
        viz:{type:'check', rows:[{t:'4개씩', ok:true},{t:'5개씩 → 30개 필요', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b13', axis:'solve', diff:'basic', type:'choice', kind:'시간 계산',
    title:'몇 시에 도착할까?', scene:'bus',
    story:'나는 9시 40분에 집에서 나섰습니다.\n버스를 기다리는 데 10분, 타고 가는 데 25분 걸렸습니다.\n도서관까지 걷는 데 5분이 더 걸립니다.\n약속은 10시 30분입니다.',
    prompt:'도서관에 몇 시에 도착할까?',
    options:[
      {t:'10시 20분'}, {t:'10시 30분'}, {t:'10시 10분'}, {t:'10시 40분'}
    ],
    answer:0,
    hint:'10 + 25 + 5를 먼저 구해 봐.',
    explain:[
      { t:'1단계 · 걸린 시간', d:'10 + 25 + 5 = 40분이에요.',
        viz:{type:'bar', cap:40, unit:'분', rows:[{label:'기다림', v:10},{label:'버스', v:25},{label:'걷기', v:5}]} },
      { t:'2단계 · 도착 시각', d:'9시 40분 + 40분 = 10시 20분이에요.',
        viz:{type:'numberline', min:40, max:90, step:10, marks:[{v:40,label:'9:40'},{v:60,label:'10:00'},{v:80,label:'10:20'}]} },
      { t:'3단계 · 확인', d:'약속보다 10분 일찍 도착해요.',
        viz:{type:'check', rows:[{t:'10시 20분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b14', axis:'solve', diff:'basic', type:'scale', kind:'저울 맞추기',
    title:'4kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 접시에는 4kg 추가, 오른쪽에는 1kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려 수평으로 만들어 봐. 1kg·2kg·3kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:4, right:1, weights:[1,2,3], maxAdd:2,
    hint:'오른쪽도 4kg이 되어야 해. 지금 1kg이니 3kg을 더 채워야 해.',
    explain:[
      { t:'1단계 · 수평의 약속', d:'양쪽 무게가 같아야 해요.',
        viz:{type:'check', rows:[{t:'왼쪽 = 오른쪽', ok:true}]} },
      { t:'2단계 · 더 필요한 무게', d:'4 − 1 = 3kg이에요.',
        viz:{type:'bar', cap:4, unit:'kg', rows:[{label:'왼쪽', v:4},{label:'오른쪽', v:1},{label:'더 필요', v:3}]} },
      { t:'3단계 · 조합', d:'3kg 하나 또는 1kg + 2kg을 올려요.',
        viz:{type:'check', rows:[{t:'3kg 하나', ok:true},{t:'1kg + 2kg', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b15', axis:'solve', diff:'basic', type:'bag', kind:'골라 담기',
    title:'현장 학습 가방 2.5kg', scene:'bus',
    story:'내일 현장 학습을 갑니다.\n가방은 2.5kg까지만 들 수 있어요.\n물과 도시락은 꼭 챙겨야 합니다.\n오후에 비가 올 수 있습니다.',
    prompt:'2.5kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:2.5, base:[], need:['water','lunch'], conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'lunch', t:'도시락 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:0.5, line:'물을 챙겼어요.'},
      {k:'lunch', n:'🍱 도시락', w:0.6, line:'도시락을 챙겼어요.'},
      {k:'raincoat', n:'🧥 우비', w:0.5, line:'우비를 챙겼어요. 비가 와도 걱정 없어요.'},
      {k:'book', n:'📚 두꺼운 책', w:0.9, line:'책은 무거워요.'},
      {k:'speaker', n:'🔊 스피커', w:1.4, line:'스피커는 아주 무거워요.'}
    ],
    hint:'물 0.5 + 도시락 0.6 = 1.1kg. 2.5kg까지 1.4kg이 남아.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'물과 도시락은 1.1kg이에요.',
        viz:{type:'bar', cap:2.5, unit:'kg', rows:[{label:'물', v:0.5},{label:'도시락', v:0.6}]} },
      { t:'2단계 · 남은 무게', d:'2.5 − 1.1 = 1.4kg이에요.',
        viz:{type:'check', rows:[{t:'1.4kg 남음', ok:true}]} },
      { t:'3단계 · 더 넣을 것', d:'우비 0.5kg을 넣으면 1.6kg이에요. 책을 넣으면 2.0kg, 스피커는 2.5kg으로 딱 맞아요.',
        viz:{type:'check', rows:[{t:'우비 → 1.6kg', ok:true},{t:'스피커 → 2.5kg', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b16', axis:'solve', diff:'basic', type:'choice', kind:'순서 정하기',
    title:'볶음밥을 만드는 순서', scene:'kitchen',
    story:'볶음밥을 만들려고 합니다.\n재료를 썰고, 밥과 함께 볶고, 마지막에 간을 맞춥니다.\n썰지 않은 재료는 익지 않습니다.\n간은 볶은 뒤에 맞춰야 합니다.',
    prompt:'가장 알맞은 순서는?',
    options:[
      {t:'재료 썰기 → 볶기 → 간 맞추기'},
      {t:'볶기 → 재료 썰기 → 간 맞추기'},
      {t:'간 맞추기 → 볶기 → 재료 썰기'}
    ],
    answer:0,
    hint:'익지 않은 재료와 간 맞추는 때를 생각해 봐.',
    explain:[
      { t:'1단계 · 조건 두 가지', d:'썬 뒤에 볶고, 볶은 뒤에 간을 맞춰요.',
        viz:{type:'flow', nodes:['썰기','볶기','간 맞추기']} },
      { t:'2단계 · 순서를 바꾸면', d:'볶은 뒤에 썰면 재료가 고르게 익지 않아요.',
        viz:{type:'check', rows:[{t:'썰기 먼저', ok:true},{t:'볶기 먼저 → 고르지 않음', ok:false}]} },
      { t:'3단계 · 확인', d:'썰기 → 볶기 → 간 맞추기가 알맞아요.',
        viz:{type:'table', head:['차례','일'], rows:[['1','재료 썰기'],['2','볶기'],['3','간 맞추기']]} }
    ]
  },
  {
    id:'g34-solve-b17', axis:'solve', diff:'basic', type:'choice', kind:'길 고르기',
    title:'도서관에 가는 가장 짧은 길', scene:'map',
    sceneParams:{pins:[{x:48,y:128,label:'집'},{x:140,y:112,label:'공원'},{x:225,y:96,label:'시장'},{x:330,y:64,label:'도서관'}]},
    story:'집에서 도서관까지 두 길이 있습니다.\n큰길은 500m이고 공원을 지나 300m 더 갑니다.\n골목길은 400m이고 시장을 지나 250m 더 갑니다.\n두 길 모두 걸어서 갑니다.',
    prompt:'더 짧은 길은 어느 쪽일까?',
    options:[
      {t:'골목길, 650m'}, {t:'큰길, 800m'}, {t:'두 길이 같다'}
    ],
    answer:0,
    hint:'두 길의 거리를 각각 더해 봐.',
    explain:[
      { t:'1단계 · 큰길', d:'500 + 300 = 800m예요.',
        viz:{type:'check', rows:[{t:'큰길 800m', ok:true}]} },
      { t:'2단계 · 골목길', d:'400 + 250 = 650m예요.',
        viz:{type:'map', pins:[{x:30,y:150,label:'집'},{x:110,y:110,label:'시장'},{x:190,y:130,label:'도서관'}]} },
      { t:'3단계 · 확인', d:'650m가 800m보다 150m 짧아요.',
        viz:{type:'bar', cap:900, unit:'m', rows:[{label:'골목길', v:650},{label:'큰길', v:800}]} }
    ]
  },
  {
    id:'g34-solve-b18', axis:'solve', diff:'basic', type:'choice', kind:'안전 확인',
    title:'실험 전에 해야 할 일', scene:'lab',
    story:'오늘 과학 실험에서 뜨거운 물을 씁니다.⏎나는 머리가 길어 앞으로 자주 흘러내립니다.⏎책상 위에는 물병과 간식이 놓여 있습니다.⏎선생님은 실험 전에 확인하라고 하셨습니다.',
    prompt:'실험 전에 가장 먼저 해야 할 일은?',
    options:[
      {t:'머리를 묶고 책상을 정리한다'},
      {t:'간식을 먹으며 기다린다'},
      {t:'물병을 열어 미리 만져 본다'}
    ],
    answer:0,
    hint:'뜨거운 물을 다룰 때 위험해질 수 있는 것을 찾아봐.',
    explain:[
      { t:'1단계 · 위험한 것', d:'긴 머리가 불이나 뜨거운 물에 닿으면 위험해요.',
        viz:{type:'check', rows:[{t:'긴 머리 → 위험', ok:true},{t:'책상 위 물건 → 방해', ok:true}]} },
      { t:'2단계 · 정리하기', d:'머리를 묶고 책상을 치우면 사고를 줄일 수 있어요.',
        viz:{type:'flow', nodes:['머리 묶기','책상 정리','실험 시작']} },
      { t:'3단계 · 확인', d:'간식을 먹거나 뜨거운 물을 손으로 만지는 것은 위험해요.',
        viz:{type:'check', rows:[{t:'머리 묶고 정리', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-b19', axis:'solve', diff:'basic', type:'choice', kind:'용량 계산',
    title:'물을 몇 병에 담을까?', scene:'river',
    story:'주전자에 물이 2L(2,000mL) 있습니다.\n빈 병은 500mL짜리입니다.\n물을 병에 가득 담으려고 합니다.\n남기지 않고 모두 담으려고 합니다.',
    prompt:'병이 몇 개 필요할까?',
    options:[
      {t:'4개'}, {t:'3개'}, {t:'5개'}, {t:'2개'}
    ],
    answer:0,
    hint:'500mL가 몇 번 들어가는지 세어 봐.',
    explain:[
      { t:'1단계 · 한 병의 양', d:'한 병에 500mL가 들어요.',
        viz:{type:'check', rows:[{t:'1병 = 500mL', ok:true}]} },
      { t:'2단계 · 나누기', d:'2,000 ÷ 500 = 4예요.',
        viz:{type:'bar', cap:2000, unit:'mL', rows:[{label:'1병', v:500},{label:'2병', v:1000},{label:'4병', v:2000}]} },
      { t:'3단계 · 확인', d:'4병이면 2,000mL로 딱 맞아요.',
        viz:{type:'check', rows:[{t:'4개', ok:true},{t:'3개 → 1,500mL만 담김', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-b20', axis:'solve', diff:'basic', type:'choice', kind:'도움 요청',
    title:'손을 데었을 때', scene:'health',
    story:'주전자에서 뜨거운 물이 쏟아져 손등을 데었습니다.\n손등이 빨개지고 따갑습니다.\n부엌에는 찬물이 나오는 수도가 있습니다.\n보호자는 밖에 나가 있습니다.',
    prompt:'가장 먼저 해야 할 일은?',
    options:[
      {t:'흐르는 찬물에 손을 식힌다'},
      {t:'손등에 기름을 바른다'},
      {t:'물집이 생길 때까지 기다린다'}
    ],
    answer:0,
    hint:'데었을 때 가장 급한 것은 열을 빼는 일이야.',
    explain:[
      { t:'1단계 · 지금 급한 것', d:'데인 곳의 열을 빨리 식혀야 해요.',
        viz:{type:'check', rows:[{t:'열을 식히기', ok:true}]} },
      { t:'2단계 · 할 수 있는 일', d:'찬물에 10분 이상 식히고 어른께 알려요.',
        viz:{type:'flow', nodes:['찬물에 식힘','어른께 알림','병원 확인']} },
      { t:'3단계 · 확인', d:'기름을 바르거나 기다리는 것은 피부를 더 상하게 해요.',
        viz:{type:'check', rows:[{t:'찬물에 식히기', ok:true},{t:'기름 바르기 → 나쁨', ok:false}]} }
    ]
  },

  /* ================= 탄탄 11~20 ================= */
  {
    id:'g34-solve-s11', axis:'solve', diff:'solid', type:'park', kind:'시간 계획',
    title:'4시간에 4개 타기', scene:'playground',
    story:'놀이공원에서 4시간을 쓸 수 있습니다.\n점심 먹는 데 30분이 필요합니다.\n기구는 네 개 이상 타야 합니다.\n기구마다 기다리는 시간이 다릅니다.',
    prompt:'4시간 안에 점심을 먹고 기구 4개를 타려면 무엇을 골라야 할까?',
    limit:240, lunch:30, minRides:4,
    rides:[
      {k:'carousel', n:'회전목마', m:30},
      {k:'cup', n:'컵회전', m:40},
      {k:'train', n:'기차', m:50},
      {k:'swing', n:'그네', m:60},
      {k:'coaster', n:'롤러코스터', m:90}
    ],
    hint:'점심 30분을 빼면 기구에 210분을 쓸 수 있어.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'240 − 30 = 210분이에요.',
        viz:{type:'bar', cap:240, unit:'분', rows:[{label:'전체', v:240},{label:'점심', v:30},{label:'기구', v:210}]} },
      { t:'2단계 · 짧은 것부터', d:'30 + 40 + 50 + 60 = 180분이에요.',
        viz:{type:'table', head:['기구','시간'], rows:[['회전목마','30분'],['컵회전','40분'],['기차','50분'],['그네','60분']]} },
      { t:'3단계 · 확인', d:'180분에 점심 30분을 더해도 210분이라 4시간 안에 들어요.',
        viz:{type:'check', rows:[{t:'4개 = 180분', ok:true},{t:'점심 포함 210분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s12', axis:'solve', diff:'solid', type:'choice', kind:'예산 맞추기',
    title:'8,000원으로 세 가지 사기', scene:'stationery',
    story:'미술 준비물을 사려고 합니다.\n가위 2,500원, 풀 1,500원, 색종이 3,000원, 붓 4,000원입니다.\n나는 8,000원을 가지고 있습니다.\n세 가지를 사고 남는 돈도 있어야 합니다.',
    prompt:'세 가지를 사고 돈이 남는 조합은?',
    options:[
      {t:'가위, 풀, 색종이'},
      {t:'가위, 풀, 붓'},
      {t:'가위, 색종이, 붓'}
    ],
    answer:0,
    hint:'세 보기의 합계를 각각 구해 8,000원과 견주어 봐.',
    explain:[
      { t:'1단계 · 보기별 합계', d:'가위+풀+색종이 = 7,000원, 가위+풀+붓 = 8,000원, 가위+색종이+붓 = 9,500원이에요.',
        viz:{type:'table', head:['조합','합계'], rows:[['가위·풀·색종이','7,000원'],['가위·풀·붓','8,000원'],['가위·색종이·붓','9,500원']]} },
      { t:'2단계 · 남는 돈이 있어야', d:'8,000원을 다 쓰면 남는 돈이 없어요. 9,500원은 넘어요.',
        viz:{type:'check', rows:[{t:'8,000원 → 남는 돈 없음', ok:false},{t:'9,500원 → 넘음', ok:false}]} },
      { t:'3단계 · 확인', d:'7,000원을 쓰면 1,000원이 남아요.',
        viz:{type:'bar', cap:8000, unit:'원', rows:[{label:'가위', v:2500},{label:'풀', v:1500},{label:'색종이', v:3000}]} }
    ]
  },
  {
    id:'g34-solve-s13', axis:'solve', diff:'solid', type:'booth', kind:'시간 나누기',
    title:'45분을 세 활동에', scene:'classroom',
    story:'모둠 활동 시간은 45분입니다.\n설명 듣기, 만들기, 발표하기를 합니다.\n세 활동 시간을 더하면 꼭 45분이 되어야 합니다.\n5분 단위로 나눕니다.',
    prompt:'45분을 세 활동에 나누어 봐. 5분 단위로 맞춰 봐.',
    total:45, prep:0, step:5,
    acts:[
      {k:'intro', n:'설명 듣기', min:5, max:10, def:10, color:'#2E7D5B'},
      {k:'make', n:'만들기', min:20, max:30, def:20, color:'#4B5FB0'},
      {k:'show', n:'발표하기', min:5, max:15, def:10, color:'#C0662A'}
    ],
    hint:'지금 합은 10 + 20 + 10 = 40분이야. 5분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 40분이에요.',
        viz:{type:'bar', cap:45, unit:'분', rows:[{label:'설명', v:10},{label:'만들기', v:20},{label:'발표', v:10}]} },
      { t:'2단계 · 모자란 시간', d:'45 − 40 = 5분이에요.',
        viz:{type:'check', rows:[{t:'5분 더 필요', ok:true}]} },
      { t:'3단계 · 확인', d:'만들기를 25분으로 늘리면 10 + 25 + 10 = 45분이에요.',
        viz:{type:'check', rows:[{t:'10, 25, 10', ok:true},{t:'합 45분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s14', axis:'solve', diff:'solid', type:'choice', kind:'표 보고 계획',
    title:'도서관 프로그램 시간표', scene:'table',
    sceneParams:{head:['프로그램','시간'],rows:[['그림책 읽기','10:00'],['만들기','11:00~12:30'],['영화 보기','13:00~14:40']],caption:'만들기 90분 · 영화 100분'},
    story:'도서관 특별 프로그램 시간표입니다.\n그림책 읽기 10시, 만들기 11시, 영화 보기 1시입니다.\n만들기는 90분, 영화는 100분 걸립니다.\n나는 만들기와 영화를 모두 듣고 싶습니다.',
    prompt:'만들기와 영화를 모두 들으려면 어떻게 해야 할까?',
    options:[
      {t:'만들기를 듣고 점심을 먹은 뒤 영화를 본다'},
      {t:'영화를 먼저 보고 만들기를 듣는다'},
      {t:'두 프로그램을 함께 들을 수 있다'}
    ],
    answer:0,
    hint:'만들기가 끝나는 시각과 영화가 시작하는 시각을 계산해 봐.',
    explain:[
      { t:'1단계 · 끝나는 시각', d:'만들기는 11시에 시작해 12시 30분에 끝나요.',
        viz:{type:'table', head:['프로그램','시간'], rows:[['만들기','11:00~12:30'],['영화','13:00~14:40']]} },
      { t:'2단계 · 겹치는가', d:'영화는 1시에 시작해 겹치지 않아요. 12시 30분부터 1시까지 점심 시간이에요.',
        viz:{type:'check', rows:[{t:'겹치지 않음', ok:true}]} },
      { t:'3단계 · 확인', d:'만들기 후 점심을 먹고 영화를 보면 모두 들을 수 있어요.',
        viz:{type:'flow', nodes:['만들기','점심','영화']} }
    ]
  },
  {
    id:'g34-solve-s15', axis:'solve', diff:'solid', type:'choice', kind:'용량 비교',
    title:'어느 쪽이 더 많을까?', scene:'river',
    story:'큰 병에는 주스가 1.5L 들어 있습니다.\n작은 병 세 개에는 각각 500mL씩 들어 있습니다.\n나는 두 양이 같은지 비교하려고 합니다.\n1L는 1,000mL입니다.',
    prompt:'두 양을 비교하면?',
    options:[
      {t:'두 양이 같다'}, {t:'큰 병이 더 많다'}, {t:'작은 병이 더 많다'}
    ],
    answer:0,
    hint:'500mL 세 개를 mL로 모두 더해 봐.',
    explain:[
      { t:'1단계 · 단위 바꾸기', d:'1.5L는 1,500mL예요.',
        viz:{type:'check', rows:[{t:'1.5L = 1,500mL', ok:true}]} },
      { t:'2단계 · 작은 병 합', d:'500 × 3 = 1,500mL예요.',
        viz:{type:'flow', nodes:['500mL','×3','1,500mL']} },
      { t:'3단계 · 확인', d:'1,500mL로 두 양이 같아요.',
        viz:{type:'bar', cap:1500, unit:'mL', rows:[{label:'큰 병', v:1500},{label:'작은 병', v:1500}]} }
    ]
  },
  {
    id:'g34-solve-s16', axis:'solve', diff:'solid', type:'bag', kind:'골라 담기',
    title:'숲 체험 가방 5kg', scene:'forest',
    story:'숲 체험을 하루 다녀옵니다.\n가방은 5kg까지만 들 수 있습니다.\n가방 자체가 1kg입니다.\n물과 간식과 방수 옷은 꼭 챙겨야 합니다.',
    prompt:'5kg을 넘지 않게 가방을 싸 봐. 무엇을 넣을까?',
    cap:5, base:[{k:'bag', w:1}], need:['water','snack','coat'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'snack', t:'간식 꼭 챙기기'},{k:'coat', t:'방수 옷 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:1.2, line:'물을 챙겼어요.'},
      {k:'snack', n:'🍫 간식', w:0.6, line:'간식을 챙겼어요.'},
      {k:'coat', n:'🧥 방수 옷', w:1.0, line:'방수 옷을 챙겼어요.'},
      {k:'mat', n:'🧺 돗자리', w:0.8, line:'돗자리는 쉴 때 좋아요.'},
      {k:'book', n:'📚 두꺼운 책', w:1.5, line:'책은 무거워요.'}
    ],
    hint:'가방 1 + 물 1.2 + 간식 0.6 + 방수 옷 1.0 = 3.8kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'가방까지 더하면 3.8kg이에요.',
        viz:{type:'bar', cap:5, unit:'kg', rows:[{label:'가방', v:1},{label:'물', v:1.2},{label:'간식', v:0.6},{label:'옷', v:1}]} },
      { t:'2단계 · 남은 무게', d:'5 − 3.8 = 1.2kg이 남아요.',
        viz:{type:'check', rows:[{t:'1.2kg 남음', ok:true}]} },
      { t:'3단계 · 하나 더', d:'돗자리 0.8kg을 넣으면 4.6kg이에요. 책 1.5kg은 5.3kg이라 넘어요.',
        viz:{type:'check', rows:[{t:'돗자리 → 4.6kg', ok:true},{t:'책 → 5.3kg 넘음', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-s17', axis:'solve', diff:'solid', type:'scale', kind:'저울 맞추기',
    title:'9kg 저울 수평 만들기', scene:'market',
    prompt:'왼쪽 접시에는 9kg 추가, 오른쪽에는 3kg 추가 있어. <b>오른쪽에만</b> 추를 더 올려 수평으로 만들어 봐. 1kg·2kg·3kg·5kg 추가 하나씩, 한 번에 두 개까지 올릴 수 있어.',
    left:9, right:3, weights:[1,2,3,5], maxAdd:2,
    hint:'9 − 3 = 6kg을 더 올려야 해.',
    explain:[
      { t:'1단계 · 더 필요한 무게', d:'6kg이 필요해요.',
        viz:{type:'bar', cap:9, unit:'kg', rows:[{label:'왼쪽', v:9},{label:'오른쪽', v:3},{label:'더 필요', v:6}]} },
      { t:'2단계 · 조합 찾기', d:'5kg + 1kg = 6kg이에요.',
        viz:{type:'check', rows:[{t:'5kg + 1kg', ok:true}]} },
      { t:'3단계 · 확인', d:'3kg을 두 번 쓰고 싶지만 3kg 추가는 하나뿐이에요.',
        viz:{type:'check', rows:[{t:'3kg + 3kg → 불가', ok:false},{t:'5kg + 1kg', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s18', axis:'solve', diff:'solid', type:'choice', kind:'시간 계산',
    title:'왕복 시간은 얼마일까?', scene:'bus',
    story:'할머니 댁까지 버스로 40분 걸립니다.\n할머니 댁에서 2시간 30분을 머뭅니다.\n돌아오는 버스도 40분 걸립니다.\n아침 10시에 집에서 나섰습니다.',
    prompt:'집에 돌아오는 시각은?',
    options:[
      {t:'오후 1시 50분'}, {t:'오후 1시 30분'}, {t:'오후 2시 10분'}, {t:'오후 12시 50분'}
    ],
    answer:0,
    hint:'가는 시간, 머문 시간, 오는 시간을 모두 더해 봐.',
    explain:[
      { t:'1단계 · 버스 시간 합', d:'40 + 40 = 80분이에요.',
        viz:{type:'bar', cap:180, unit:'분', rows:[{label:'가는 길', v:40},{label:'머문 시간', v:150},{label:'오는 길', v:40}]} },
      { t:'2단계 · 모두 더하기', d:'80분 + 2시간 30분 = 3시간 50분이에요.',
        viz:{type:'check', rows:[{t:'3시간 50분', ok:true}]} },
      { t:'3단계 · 확인', d:'10시 + 3시간 50분 = 오후 1시 50분이에요.',
        viz:{type:'numberline', min:600, max:850, step:60, marks:[{v:600,label:'10:00'},{v:830,label:'13:50'}]} }
    ]
  },
  {
    id:'g34-solve-s19', axis:'solve', diff:'solid', type:'choice', kind:'재계획',
    title:'비가 와서 계획이 바뀌면', scene:'weather',
    story:'오후에 운동장에서 줄넘기 대회가 있습니다.\n오전부터 비가 내리고 있습니다.\n체육관은 오후에 비어 있습니다.\n줄넘기는 좁은 곳에서도 할 수 있습니다.',
    prompt:'가장 알맞은 바뀐 계획은?',
    options:[
      {t:'체육관으로 옮겨 대회를 연다'},
      {t:'대회를 그대로 운동장에서 연다'},
      {t:'대회를 없애고 아무것도 하지 않는다'}
    ],
    answer:0,
    hint:'바뀐 조건에서도 할 수 있는지, 다른 장소가 있는지 살펴봐.',
    explain:[
      { t:'1단계 · 막힌 조건', d:'비가 오면 운동장은 미끄럽고 위험해요.',
        viz:{type:'check', rows:[{t:'운동장 → 위험', ok:true}]} },
      { t:'2단계 · 다른 방법', d:'체육관이 비어 있고 줄넘기는 좁은 곳에서도 할 수 있어요.',
        viz:{type:'flow', nodes:['비','장소 변경','체육관']} },
      { t:'3단계 · 확인', d:'대회를 살리면서 안전한 방법은 장소를 옮기는 것이에요.',
        viz:{type:'check', rows:[{t:'체육관으로 옮긴다', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-s20', axis:'solve', diff:'solid', type:'choice', kind:'역할 나누기',
    title:'다섯 명이 네 역할 맡기', scene:'classroom',
    story:'모둠은 다섯 명이고 역할은 네 가지입니다.\n역할은 발표, 기록, 준비물, 정리입니다.\n모든 역할은 꼭 한 사람이 맡아야 합니다.\n준비물은 일이 많아 두 사람이 맡기로 했습니다.',
    prompt:'역할을 나누는 방법으로 알맞은 것은?',
    options:[
      {t:'준비물만 두 명이 맡고 나머지는 한 명씩'},
      {t:'모든 역할을 한 사람이 다 맡는다'},
      {t:'아무도 역할을 맡지 않는다'}
    ],
    answer:0,
    hint:'다섯 명이 네 역할을 맡으려면 한 역할만 두 명이어야 해.',
    explain:[
      { t:'1단계 · 사람과 역할 수', d:'사람 5명, 역할 4가지예요.',
        viz:{type:'check', rows:[{t:'5명 - 4역할 = 1명 더', ok:true}]} },
      { t:'2단계 · 두 명이 맡을 역할', d:'준비물이 일이 많다고 했으니 준비물을 두 명이 맡아요.',
        viz:{type:'table', head:['역할','사람 수'], rows:[['발표','1명'],['기록','1명'],['준비물','2명'],['정리','1명']]} },
      { t:'3단계 · 확인', d:'모든 역할을 채우고 사람도 모두 일을 맡았어요.',
        viz:{type:'check', rows:[{t:'1+1+2+1 = 5명', ok:true}]} }
    ]
  },

  /* ================= 도전 11~20 ================= */
  {
    id:'g34-solve-c11', axis:'solve', diff:'challenge', type:'choice', kind:'용돈 계획',
    title:'20,000원 용돈 계획', scene:'stationery',
    story:'나는 20,000원을 받았습니다.\n책 9,000원, 필통 4,500원, 간식 3,000원을 사고 싶습니다.\n저축도 3,000원은 해야 합니다.\n남는 돈은 다음 주까지 써야 합니다.',
    prompt:'저축까지 하려면 어떻게 해야 할까?',
    options:[
      {t:'간식을 빼고 사면 저축할 수 있다'},
      {t:'세 가지를 다 사도 저축할 수 있다'},
      {t:'책을 빼야만 저축할 수 있다'}
    ],
    answer:1,
    hint:'세 가지를 다 산 값과 저축할 돈을 더해 20,000원과 견주어 봐.',
    explain:[
      { t:'1단계 · 세 가지 합', d:'9,000 + 4,500 + 3,000 = 16,500원이에요.',
        viz:{type:'table', head:['물건','값'], rows:[['책','9,000원'],['필통','4,500원'],['간식','3,000원']]} },
      { t:'2단계 · 저축까지 더하면', d:'16,500 + 3,000 = 19,500원이에요. 20,000원 안에 들어가요.',
        viz:{type:'check', rows:[{t:'19,500원 ≤ 20,000원', ok:true}]} },
      { t:'3단계 · 확인', d:'세 가지를 다 사도 500원이 남아 저축할 수 있어요.',
        viz:{type:'bar', cap:20000, unit:'원', rows:[{label:'책', v:9000},{label:'필통', v:4500},{label:'간식', v:3000},{label:'저축', v:3000}]} }
    ]
  },
  {
    id:'g34-solve-c12', axis:'solve', diff:'challenge', type:'choice', kind:'일정 최적화',
    title:'집안일을 가장 빨리 끝내려면', scene:'kitchen',
    story:'세탁기는 50분, 건조기는 30분이 걸립니다.\n건조기는 세탁이 끝난 뒤에만 돌릴 수 있습니다.\n청소는 25분 걸리고 언제든 할 수 있습니다.\n나는 혼자 일합니다.',
    prompt:'모두 끝내는 데 가장 짧게 걸리는 시간은?',
    options:[
      {t:'80분'}, {t:'105분'}, {t:'55분'}, {t:'50분'}
    ],
    answer:0,
    hint:'세탁기와 건조기는 겹칠 수 없지만, 청소는 그 사이에 할 수 있어.',
    explain:[
      { t:'1단계 · 겹칠 수 없는 일', d:'세탁 50분 + 건조 30분 = 80분은 반드시 이어져요.',
        viz:{type:'bar', cap:80, unit:'분', rows:[{label:'세탁', v:50},{label:'건조', v:30}]} },
      { t:'2단계 · 청소는 어디에', d:'청소 25분은 세탁이나 건조 시간 안에 넣을 수 있어요.',
        viz:{type:'flow', nodes:['세탁 50분','건조 30분','그 사이 청소']} },
      { t:'3단계 · 확인', d:'청소를 따로 더하면 105분이지만, 겹치면 80분이면 돼요.',
        viz:{type:'check', rows:[{t:'80분', ok:true},{t:'105분 → 두 번 셈', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-c13', axis:'solve', diff:'challenge', type:'choice', kind:'자료로 고르기',
    title:'도서관 프로그램 고르기', scene:'library',
    story:'방학 프로그램 안내입니다.\nA: 그림책 읽기, 화·목 오전 10시, 60분\nB: 만들기 교실, 수 오후 2시, 120분\nC: 영화 감상, 목 오후 2시, 90분\n나는 화·목 오전에는 수영을 배웁니다.',
    prompt:'내가 들을 수 있는 프로그램은?',
    options:[
      {t:'B와 C'}, {t:'A와 B'}, {t:'A와 C'}, {t:'A, B, C 모두'}
    ],
    answer:0,
    hint:'수영 시간과 겹치지 않는 요일과 시간을 찾아봐.',
    explain:[
      { t:'1단계 · 내가 비는 때', d:'화·목 오전은 수영이라 비어 있지 않아요. 수·목 오후는 비어 있어요.',
        viz:{type:'check', rows:[{t:'화 오전 → 수영', ok:false},{t:'수 오후 → 비어 있음', ok:true}]} },
      { t:'2단계 · 프로그램 시간', d:'A는 화·목 오전이라 겹쳐요. B는 수 오후, C는 목 오후예요.',
        viz:{type:'table', head:['프로그램','시간','가능'], rows:[['A','화·목 오전','불가'],['B','수 오후','가능'],['C','목 오후','가능']]} },
      { t:'3단계 · 확인', d:'B와 C를 들을 수 있어요.',
        viz:{type:'check', rows:[{t:'B와 C', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c14', axis:'solve', diff:'challenge', type:'bag', kind:'여러 조건',
    title:'봉사 활동 가방 7kg', scene:'river',
    story:'강가 봉사 활동을 갑니다.\n가방은 7kg까지 들 수 있습니다.\n가방 자체가 1.2kg입니다.\n물, 장갑, 모자, 간식은 꼭 챙겨야 합니다.',
    prompt:'7kg을 넘지 않게 가방을 싸 봐. 꼭 챙길 것을 모두 넣어야 해.',
    cap:7, base:[{k:'bag', w:1.2}], need:['water','glove','hat','snack'],
    conditions:[{k:'water', t:'물 꼭 챙기기'},{k:'glove', t:'장갑 꼭 챙기기'},{k:'hat', t:'모자 꼭 챙기기'},{k:'snack', t:'간식 꼭 챙기기'}],
    items:[
      {k:'water', n:'💧 물', w:1.5, line:'물을 챙겼어요.'},
      {k:'glove', n:'🧤 장갑', w:0.5, line:'장갑을 챙겼어요.'},
      {k:'hat', n:'🧢 모자', w:0.4, line:'모자를 챙겼어요.'},
      {k:'snack', n:'🍫 간식', w:0.8, line:'간식을 챙겼어요.'},
      {k:'box', n:'📦 큰 상자', w:2.5, line:'상자는 무거워요.'}
    ],
    hint:'가방 1.2 + 물 1.5 + 장갑 0.5 + 모자 0.4 + 간식 0.8 = 4.4kg이야.',
    explain:[
      { t:'1단계 · 꼭 챙길 것', d:'모두 더하면 4.4kg이에요.',
        viz:{type:'bar', cap:7, unit:'kg', rows:[{label:'가방', v:1.2},{label:'물', v:1.5},{label:'장갑', v:0.5},{label:'모자', v:0.4},{label:'간식', v:0.8}]} },
      { t:'2단계 · 남은 무게', d:'7 − 4.4 = 2.6kg이에요.',
        viz:{type:'check', rows:[{t:'2.6kg 남음', ok:true}]} },
      { t:'3단계 · 확인', d:'상자 2.5kg을 넣으면 6.9kg으로 괜찮아요. 딱 0.1kg이 남아요.',
        viz:{type:'check', rows:[{t:'상자 → 6.9kg', ok:true},{t:'7kg 넘지 않음', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c15', axis:'solve', diff:'challenge', type:'choice', kind:'용량 나누기',
    title:'주스를 컵에 담으면', scene:'river',
    story:'주스가 2L(2,000mL) 있습니다.\n컵은 300mL짜리입니다.\n컵에 가득 담아 나누어 주려고 합니다.\n남는 주스도 확인해야 합니다.',
    prompt:'컵에 가득 담으면 몇 컵이고 얼마가 남을까?',
    options:[
      {t:'6컵, 200mL 남음'},
      {t:'7컵, 100mL 남음'},
      {t:'6컵, 20mL 남음'}
    ],
    answer:0,
    hint:'300 × 6을 먼저 계산해 봐.',
    explain:[
      { t:'1단계 · 6컵의 양', d:'300 × 6 = 1,800mL예요.',
        viz:{type:'bar', cap:2000, unit:'mL', rows:[{label:'6컵', v:1800}]} },
      { t:'2단계 · 남는 양', d:'2,000 − 1,800 = 200mL예요.',
        viz:{type:'check', rows:[{t:'200mL 남음', ok:true}]} },
      { t:'3단계 · 확인', d:'한 컵을 더 담기에는 100mL가 모자라요.',
        viz:{type:'check', rows:[{t:'6컵 + 200mL', ok:true},{t:'7컵 → 100mL 모자람', ok:false}]} }
    ]
  },
  {
    id:'g34-solve-c16', axis:'solve', diff:'challenge', type:'choice', kind:'긴급 상황',
    title:'집에 전기가 나갔다면', scene:'kitchen',
    story:'저녁에 집 전체의 전기가 나갔습니다.\n밖은 이미 어둡고 휴대전화 배터리는 20%입니다.\n냉장고에는 먹을 것이 가득합니다.\n현관에는 손전등이 있습니다.',
    prompt:'가장 알맞은 행동은?',
    options:[
      {t:'손전등을 켜고 냉장고 문을 닫아 둔다'},
      {t:'촛불을 여러 개 켜 방을 밝힌다'},
      {t:'냉장고 문을 열어 두고 확인한다'}
    ],
    answer:0,
    hint:'불이 났을 위험과 음식이 상할 위험을 함께 생각해 봐.',
    explain:[
      { t:'1단계 · 위험 두 가지', d:'촛불은 넘어지면 불이 날 수 있고, 냉장고 문을 열면 음식이 상해요.',
        viz:{type:'check', rows:[{t:'촛불 → 불 위험', ok:false},{t:'냉장고 열기 → 음식 상함', ok:false}]} },
      { t:'2단계 · 안전한 선택', d:'손전등을 쓰고 냉장고는 닫아 두어요.',
        viz:{type:'flow', nodes:['손전등','냉장고 닫기','어른께 알림']} },
      { t:'3단계 · 확인', d:'손전등이 가장 안전해요.',
        viz:{type:'check', rows:[{t:'손전등 + 냉장고 닫기', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c17', axis:'solve', diff:'challenge', type:'choice', kind:'정보 부족',
    title:'싼 신발, 바로 사도 될까?', scene:'market',
    story:'친구가 “지금 사면 30% 싸다”며 신발을 같이 사자고 합니다.\n광고에는 오늘까지만 할인이라고 적혀 있습니다.\n나는 그 신발이 발에 맞는지 아직 신어 보지 않았습니다.\n내일 매장에 갈 시간은 있습니다.',
    prompt:'가장 알맞은 결정은?',
    options:[
      {t:'신어 보고 결정하기 위해 내일 다시 온다'},
      {t:'할인이라고 하니 바로 산다'},
      {t:'친구가 사니 나도 똑같이 산다'}
    ],
    answer:0,
    hint:'값이 싼 것보다 먼저 확인해야 할 것이 있어.',
    explain:[
      { t:'1단계 · 확인되지 않은 것', d:'발에 맞는지 모르는 채로 사면 쓸 수 없을 수도 있어요.',
        viz:{type:'check', rows:[{t:'사이즈 확인 안 됨', ok:false}]} },
      { t:'2단계 · 할인과 손해', d:'안 맞는 신발을 사면 할인보다 손해가 커요.',
        viz:{type:'flow', nodes:['할인','맞지 않음','더 큰 손해']} },
      { t:'3단계 · 확인', d:'신어 보고 결정하는 것이 가장 알맞아요.',
        viz:{type:'check', rows:[{t:'신어 보고 결정', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c18', axis:'solve', diff:'challenge', type:'park', kind:'동선 최적화',
    title:'5시간에 여섯 기구 타기', scene:'playground',
    story:'놀이공원에서 5시간을 쓸 수 있습니다.\n점심 먹는 데 40분이 필요합니다.\n기구는 여섯 개 이상 타야 합니다.\n기다리는 시간이 긴 기구도 있습니다.',
    prompt:'5시간 안에 점심을 먹고 기구 6개를 타려면 무엇을 골라야 할까?',
    limit:300, lunch:40, minRides:6,
    rides:[
      {k:'carousel', n:'회전목마', m:25},
      {k:'train', n:'기차', m:30},
      {k:'cup', n:'컵회전', m:35},
      {k:'swing', n:'그네', m:40},
      {k:'slide', n:'미끄럼틀', m:45},
      {k:'coaster', n:'롤러코스터', m:80}
    ],
    hint:'점심 40분을 빼면 기구에 260분을 쓸 수 있어.',
    explain:[
      { t:'1단계 · 쓸 수 있는 시간', d:'300 − 40 = 260분이에요.',
        viz:{type:'bar', cap:300, unit:'분', rows:[{label:'전체', v:300},{label:'점심', v:40},{label:'기구', v:260}]} },
      { t:'2단계 · 짧은 것부터', d:'25 + 30 + 35 + 40 + 45 + 80 = 255분이에요.',
        viz:{type:'table', head:['기구','시간'], rows:[['회전목마','25분'],['기차','30분'],['컵회전','35분'],['그네','40분'],['미끄럼틀','45분'],['롤러코스터','80분']]} },
      { t:'3단계 · 확인', d:'여섯 개를 다 타도 255분이라 260분 안에 들어요.',
        viz:{type:'check', rows:[{t:'6개 = 255분', ok:true},{t:'점심 포함 295분 ≤ 300분', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c19', axis:'solve', diff:'challenge', type:'booth', kind:'시간 배분',
    title:'120분을 세 활동에', scene:'classroom',
    story:'특별 활동 시간은 120분입니다.\n조사하기와 만들기와 정리하기를 합니다.\n세 활동 시간을 더하면 꼭 120분이 되어야 합니다.\n10분 단위로 나눕니다.',
    prompt:'120분을 세 활동에 나누어 봐. 10분 단위로 맞춰 봐.',
    total:120, prep:0, step:10,
    acts:[
      {k:'research', n:'조사하기', min:20, max:40, def:20, color:'#2E7D5B'},
      {k:'make', n:'만들기', min:50, max:70, def:50, color:'#4B5FB0'},
      {k:'clean', n:'정리하기', min:10, max:20, def:10, color:'#C0662A'}
    ],
    hint:'지금 합은 20 + 50 + 10 = 80분이야. 40분이 모자라.',
    explain:[
      { t:'1단계 · 지금 합', d:'기본값으로는 80분이에요.',
        viz:{type:'bar', cap:120, unit:'분', rows:[{label:'조사', v:20},{label:'만들기', v:50},{label:'정리', v:10}]} },
      { t:'2단계 · 모자란 시간', d:'120 − 80 = 40분이에요.',
        viz:{type:'check', rows:[{t:'40분 더 필요', ok:true}]} },
      { t:'3단계 · 확인', d:'조사 40, 만들기 70, 정리 10으로 나누면 120분이에요.',
        viz:{type:'check', rows:[{t:'40 + 70 + 10 = 120', ok:true}]} }
    ]
  },
  {
    id:'g34-solve-c20', axis:'solve', diff:'challenge', type:'open', kind:'계획 세우기',
    title:'급식 만족도 조사 계획', scene:'classroom',
    prompt:'급식 만족도를 조사하는 계획을 세워 봐. 무엇을 물을지, 누구에게 물을지, 결과를 어떻게 쓸지 써 봐.',
    story:'우리 학교는 급식 만족도를 조사하려고 합니다.\n작년에는 3학년에게만 물어서 결과가 치우쳤습니다.\n올해는 모든 학년의 의견을 모으려고 합니다.\n조사 결과는 다음 달 급식 개선에 쓸 예정입니다.',
    guides:['“학년별로 ○명씩 물어볼 거예요. 왜냐하면…”','“결과는 ○○에 알려 줄 거예요.”'],
    min:30, placeholder:'예: 학년별로 20명씩 물어볼 거예요. 왜냐하면 한 학년만 물으면 의견이 치우치기 때문이에요. 질문은 “가장 좋아하는 메뉴”와 “바꾸고 싶은 점”으로 하고, 결과는 급식 선생님께 표로 정리해 드릴 거예요.',
    explain:[
      { t:'1단계 · 물을 내용 정하기', d:'무엇을 알고 싶은지 먼저 정해요.',
        viz:{type:'check', rows:[{t:'질문을 정함', ok:true}]} },
      { t:'2단계 · 누구에게 물을지', d:'작년처럼 한 학년만 묻지 않게 골고루 정해요.',
        viz:{type:'flow', nodes:['학년별','고르게','의견 모음']} },
      { t:'3단계 · 결과 쓰기', d:'결과를 누구에게 어떤 모양으로 줄지 정해요.',
        viz:{type:'check', rows:[{t:'결과를 쓸 곳을 정함', ok:true}]} }
    ]
  }
  ]
};
})();
