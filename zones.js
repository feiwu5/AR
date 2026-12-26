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
  {img:'images/hint-6.jpg',tip:'找找乳牛雕像',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=62fb6aac-d907-46d8-8576-6134d66e2f9c',photo:'',poseTitle:'大家一起合照一張吧！'}]},
 {id:'z27',num:27,name:'乳牛生態區',x:57,y:38.2,tasks:[
  {img:'images/hint-9.jpg',tip:'找找黃頭鷺立牌',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=3d16ffb1-ab88-4406-9a2e-43a72368b296',photo:''},
  {img:'images/hint-14.jpg',tip:'找找荷仕登乳牛和娟姍乳牛',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=150667fe-0d4e-4094-8ff9-c11b29c4db4e&facing=user',photo:'',before:'挑戰題目需開啟前置鏡頭並擺頭回答',poseTitle:'跟牛群們一起拍張照吧'}]},
 {id:'z24',num:24,name:'兔寶寶的家',x:64,y:38.2,tasks:[
  {img:'images/hint-19.jpg',tip:'找找天竺鼠',lens:'https://lens.snap.com/experience/50d36505-e6de-4375-8b0a-5ab70206f39a',photo:'',pose:'食指與中指比出 V 字放頭頂側邊。'}]},
 {id:'z25',num:25,name:'黑山羊生態區',x:74,y:45.7,
  onePlace:'找找台灣黑山羊', // 同一個地點、多個任務時填寫
  lead:'找到台灣黑山羊後，完成「介紹」和「挑戰」兩個任務吧！',tasks:[
  {title:'黑山羊的介紹',sub:'認識台灣黑山羊',img:'images/hint-18.jpg',tip:'找找台灣黑山羊',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=438fab7d-a512-485b-b57e-f1f175f9c17b',photo:'',poseTitle:'留下一張紀念合照吧'},
  {title:'黑山羊題目挑戰',sub:'擺頭回答問題',img:'images/hint-18.jpg',tip:'找找台灣黑山羊',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=f0e165fe-50e9-48b8-8a7e-2b61a34f8b2f&facing=user',photo:'',before:'開啟前置鏡頭並擺頭回答問題',poseTitle:'留下一張紀念合照吧'}]},
 {id:'z28',num:28,name:'綿羊生態區',x:79.5,y:31,tasks:[
  {img:'images/hint-24.jpg',tip:'找找巴貝多黑肚綿羊',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=24116614-24b0-4d8b-9b8f-c8ab4f81beda',photo:'',
   pose:'雙手握拳，只伸出食指與中指（或小指），將手背貼在頭頂兩側，模仿彎曲的羊角。'}]},
 {id:'z29',num:29,name:'蝴蝶生態區',x:87,y:35.5,tasks:[
  {img:'images/hint-23.jpg',tip:'找找紫斑蝶',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=571a3e3d-5bfe-4ed6-be07-d9f6ac72eed8',photo:''},
  {title:'延伸小發現',img:'images/hint-1.jpg',tip:'找找「不同動物走不同的路」看板，石虎也住在後山',lens:'camera.html?group=d13a591d-e801-47e2-b6d6-ae5134a2a0d4&lens=149066bf-98f5-4125-9d47-5c975b4ef8f1',photo:''}]},
];

