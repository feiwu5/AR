// ===== 飛牛蝶影｜設定檔（只要改這裡）=====
// 每個「區」在地圖上是一個圈，裡面有一或多個「任務」（一張提示照片＝一個任務＝一支 Lens）。
// 任務欄位：
//   title 任務名稱（可留空，預設「任務 1、2…」）
//   img   提示照片（遊客要找的地方或動物）
//   tip   提示文字（可留空）
//   lens  你在 Lens Studio 發布後的網址（貼在這裡，例如 'https://lens.snap.com/...'）
//   pose  紀念合照姿勢說明（可留空；填了，領花蜜後會邀請遊客用一般相機拍照）
//   photo 合照任務文字（可留空；填了，遊客要勾選「我拍好了」才能領花蜜）
// 區的 x、y：圈在地圖上的位置（%）。在網址後面加 ?edit，點地圖就會顯示座標。
const ZONES=[
 {id:'z17',num:17,name:'牛奶屋',x:31.5,y:46.5,tasks:[
  {img:'images/hint-6.jpg',tip:'找找乳牛雕像',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=62fb6aac-d907-46d8-8576-6134d66e2f9c',photo:''}]},
 {id:'z27',num:27,name:'乳牛生態區',x:57,y:38.2,tasks:[
  {img:'images/hint-9.jpg',tip:'找找黃頭鷺立牌',lens:'https://lens.snap.com/experience/9c770c0c-8cd1-4d71-a0a6-048cf5fa187c',photo:''},
  {img:'images/hint-14.jpg',tip:'找找荷仕登乳牛和娟姍乳牛',lens:'https://lens.snap.com/experience/c789dfe4-13b5-415b-84b4-9780b8b8f4cf',photo:''}]},
 {id:'z24',num:24,name:'兔寶寶的家',x:64,y:38.2,tasks:[
  {img:'images/hint-19.jpg',tip:'找找天竺鼠',lens:'https://lens.snap.com/experience/50d36505-e6de-4375-8b0a-5ab70206f39a',photo:''}]},
 {id:'z25',num:25,name:'黑山羊生態區',x:74,y:45.7,tasks:[
  {title:'黑山羊 1',img:'images/hint-18.jpg',tip:'找找台灣黑山羊',lens:'https://lens.snap.com/experience/b16cf6af-441c-43dc-84f8-c2daae028212',photo:''},
  {title:'黑山羊 2',img:'images/hint-18.jpg',tip:'找找台灣黑山羊',lens:'https://lens.snap.com/experience/ae54dba3-2238-461b-aaba-d560a9892097',photo:''}]},
 {id:'z28',num:28,name:'綿羊生態區',x:79.5,y:31,tasks:[
  {img:'images/hint-24.jpg',tip:'找找巴貝多黑肚綿羊',lens:'https://lens.snap.com/experience/12a13993-b01f-4f67-9708-d77f35575b7f',photo:'',
   pose:'雙手握拳，只伸出食指與中指（或小指），將手背貼在頭頂兩側，模仿彎曲的羊角。'}]},
 {id:'z29',num:29,name:'蝴蝶生態區',x:87,y:35.5,tasks:[
  {img:'images/hint-23.jpg',tip:'找找紫斑蝶',lens:'https://lens.snap.com/experience/b5b35e2e-d6c4-4b42-aca1-c1930d138f03',photo:''},
  {title:'延伸小發現',img:'images/hint-1.jpg',tip:'找找「不同動物走不同的路」看板，石虎也住在後山',lens:'https://lens.snap.com/experience/20664873-8547-4e34-9ea9-b22f550bc46f',photo:''}]},
];

