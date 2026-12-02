# 문항 스키마 (v4.0)

뱅크 파일 하나는 아래 형태의 IIFE입니다. 파일 이름과 `key`는 `index.html`의 `BANK_DEFS`와 맞춰야 합니다.

```js
(function(){
window.TE_BANKS = window.TE_BANKS || {};
window.TE_BANKS['g12-lit'] = {
  key:'g12-lit', track:'g12', axis:'lit', grade:'초1·2', stage:'새싹',
  title:'새싹 문해력',
  items:[ /* 60개 */ ]
};
})();
```

- `track`: `g12`(초1·2) · `g34`(초3·4) · `g56`(초5·6)
- `axis`: `lit`(문해력) · `think`(사고력) · `solve`(문제해결력)
- `key`: `{track}-{axis}` (think는 `think`로 씀)

## 문항 공통 필드

| 필드 | 필수 | 설명 |
|---|---|---|
| `id` | ✅ | 전체에서 유일. `g12-lit-b01`처럼 `학년-영역-난이도+번호` |
| `axis` | ✅ | `lit` / `think` / `solve` (뱅크와 같아야 함) |
| `diff` | ✅ | `basic` / `solid` / `challenge` — 뱅크마다 각 20개 |
| `type` | ✅ | `choice` `highlight` `open` `scale` `bag` `park` `booth` |
| `kind` | ✅ | 화면에 보이는 유형 이름 (예: `까닭 찾기`, `골라 담기`) |
| `title` | ✅ | 문항 제목 (전체에서 유일하게) |
| `prompt` | ✅ | 질문 문장. `<b>`만 허용 |
| `scene` | ✅ | 아래 장면 ID 중 하나 |
| `sceneParams` | – | 수직선·표·그래프·달력·도형·지도용 자료 |
| `hint` | ✅* | 1차 힌트 (*open 제외) |
| `explain` | ✅* | 3단계 해설 (*open 제외) |
| `passage` | – | 문장 배열. 읽어주기·문장 고르기에 쓰임 |
| `story` | – | 줄바꿈(`\n`)으로 나눈 짧은 글 |
| `reason` | – | 답과 함께 ‘까닭’을 고르게 함 (`{prompt, options, answer}`) |

## 유형별 필드

### choice
```js
type:'choice', options:[{t:'...'},{t:'...'},{t:'...'}], answer:0
```
- 선택지 3~4개, 정답은 0부터 시작하는 번호.
- 선택지 글자는 서로 달라야 합니다.

### highlight (지문에서 문장 고르기)
```js
type:'highlight', passage:['...','...','...'], need:1, answer:[2]
```
- `need`: 고를 문장 수, `answer`: 정답 문장 번호 배열.

### open (정답 없는 질문 만들기/생각 쓰기)
```js
type:'open', guides:['이렇게 시작해도 좋아요'], min:12, placeholder:'예: ...'
```
- `min`: 저장에 필요한 최소 글자 수. 채점에는 포함되지 않습니다.

### scale (저울)
```js
type:'scale', left:5, right:1, weights:[1,2,3], maxAdd:2
```
- 오른쪽에만 추를 올려 `left`와 같게 만드는 문제. `weights`는 추 하나씩의 무게.

### bag (가방 싸기)
```js
type:'bag', cap:3, base:[], need:['water','lunch'],
conditions:[{k:'water',t:'물 꼭 챙기기'}],
items:[{k:'water', n:'💧 물', w:1.0, line:'챙겼어요.'}]
```
- `base`: 처음부터 들어 있는 물건(무게 합계에 포함), `need`: 꼭 넣어야 하는 키.

### park (놀이공원 시간 계획)
```js
type:'park', limit:180, lunch:25, minRides:4,
rides:[{k:'carousel', n:'회전목마', m:20}]
```
- 고른 기구 시간 합 + 점심 ≤ `limit`, 기구 수 ≥ `minRides`.

### booth (시간 배분)
```js
type:'booth', total:80, prep:10, step:5,
acts:[{k:'quiz', n:'퀴즈', min:20, max:25, def:20, color:'#2E7D5B'}]
```
- 세 활동 합이 정확히 `total`, 각 활동은 `min`~`max`, `step` 단위.

## 해설(explain) 3단계

```js
explain:[
  { t:'1단계 · 무엇을 묻는지',  d:'설명', viz:{...} },
  { t:'2단계 · 근거 찾기',      d:'설명', viz:{...} },
  { t:'3단계 · 스스로 확인하기', d:'설명', viz:{...} }
]
```

`viz` 종류:

| type | 쓰는 법 |
|---|---|
| `check` | `{type:'check', rows:[{t:'문장', ok:true}]}` |
| `flow` | `{type:'flow', nodes:['①','②','③']}` |
| `bar` | `{type:'bar', cap:10, unit:'kg', rows:[{label:'A', v:3}]}` |
| `scene` | `{type:'scene', id:'market', caption:'그림 설명'}` |
| `table` | `{type:'table', head:['이름','시간'], rows:[['가온','20분']], hi:[0,1]}` |
| `numberline` | `{type:'numberline', min:0, max:100, step:20, marks:[{v:40,label:'40'}]}` |
| `graph` | `{type:'graph', rows:[{label:'A', v:12}], cap:20, unit:'명'}` |
| `shapes` | `{type:'shapes', list:[{s:'circle',color:'#2E7D5B',label:'동그라미'}]}` |
| `calendar` | `{type:'calendar', month:'12월', marks:[1,7]}` |
| `map` | `{type:'map', pins:[{x:60,y:140,label:'집'}]}` |

## 장면 ID (25종)

`classroom` `library` `market` `park` `kitchen` `lab` `space` `history` `safety`
`weather` `forest` `river` `bus` `health` `recycle` `farm` `sea` `playground`
`numberline` `shapes` `table` `graph` `calendar` `map` `stationery`

## 새 문항을 넣을 때

1. 같은 뱅크 파일의 `items` 배열에 10문항 단위(기본·탄탄·도전)로 추가합니다.
2. `id`는 기존 번호 뒤에 이어 붙입니다. (예: `g12-lit-b21`)
3. `diff`별 20개를 맞춥니다(한 회차는 영역별 10문항씩 30문항만 골라 씀).
4. `node --check`(또는 `python verify.py`)로 구문·중복·정답 경로를 확인합니다.
5. 정답이 여러 개로 해석될 수 있는 문항은 선택지를 고쳐 하나만 남깁니다.
6. 지문·문제·해설은 100% 직접 창작합니다. 기존 교과서·문제집·다른 앱의 문장을 옮기지 않습니다.

## 회차 구성 규칙 (v4.1)

- 한 회차는 선택한 난이도의 **영역별 10문항 = 30문항**입니다. (`index.html`의 `SESSION_PER_AXIS`)
- 영역별 20문항 중 10문항을 고를 때 **아직 정답으로 마치지 않은 문항을 먼저** 씁니다.
- 회차를 시작하면 그 묶음이 진행 기록(`state.progress[key].ids`)에 저장되어, 이어하기·다시 열기에서도
  같은 30문항이 나옵니다.
- 한 영역의 20문항을 모두 마치면 회차 수에 따라 10문항씩 돌려 가며 복습합니다.
- 오답노트에서 다시 풀면 그 문항이 회차 목록에 포함됩니다.
- 새 뱅크를 추가할 때도 `BANK_DEFS`에 한 줄만 넣으면 회차 구성이 자동으로 맞춰집니다.
