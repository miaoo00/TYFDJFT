const beaches={
  해운대:{name:'해운대해수욕장',lat:35.1587,lng:129.1604},
  송정:{name:'송정해수욕장',lat:35.1798,lng:129.1992},
  광안리:{name:'광안리해수욕장',lat:35.1532,lng:129.1186},
  송도:{name:'송도해수욕장',lat:35.0767,lng:129.0176},
  다대포:{name:'다대포해수욕장',lat:35.0465,lng:128.9665},
  일광:{name:'일광해수욕장',lat:35.2593,lng:129.2338},
  임랑:{name:'임랑해수욕장',lat:35.3181,lng:129.2643}
};

const lots=[
  {id:'haeundae-plaza',beach:'해운대',name:'해운대광장 공영주차장',address:'부산 해운대구 우1동 622-4',feeText:'6~9월 500원/10분 · 1일 15,000원',per10:500,dailyMax:15000,capacity:120,lat:35.1588,lng:129.1588},
  {id:'mipo',beach:'해운대',name:'미포 공영주차장',address:'부산 해운대구 중1동 1778-2',feeText:'300원/10분 · 1일 8,000원',per10:300,dailyMax:8000,capacity:97,lat:35.1603,lng:129.1671},
  {id:'dongbaek',beach:'해운대',name:'동백공원 공영주차장',address:'부산 해운대구 우1동 721',feeText:'성수기·주말 500원/10분',per10:500,dailyMax:15000,capacity:129,lat:35.1542,lng:129.1516},
  {id:'songjeong-center',beach:'송정',name:'송정중앙 공영주차장',address:'부산 해운대구 송정동 711-5',feeText:'300원/10분 · 1일 8,000원',per10:300,dailyMax:8000,capacity:144,lat:35.1806,lng:129.1990},
  {id:'jukdo',beach:'송정',name:'죽도공원 공영주차장',address:'부산 해운대구 송정동 288-2',feeText:'300원/10분',per10:300,dailyMax:8000,capacity:46,lat:35.1768,lng:129.1985},
  {id:'songjeong-road',beach:'송정',name:'송정 호안도로 노상 공영주차장',address:'부산 해운대구 송정해변로 일원',feeText:'300원/10분',per10:300,dailyMax:8000,capacity:168,lat:35.1788,lng:129.2010},
  {id:'gwangalli',beach:'광안리',name:'광안리해수욕장 공영주차장',address:'부산 수영구 광안동 198-3',feeText:'500원/10분 · 1일 최대 15,000원',per10:500,dailyMax:15000,capacity:54,lat:35.1530,lng:129.1186},
  {id:'millak-beach',beach:'광안리',name:'민락해변공원 공영주차장',address:'부산 수영구 민락동 181-78',feeText:'300원/10분 · 1일 최대 8,000원',per10:300,dailyMax:8000,capacity:26,lat:35.1549,lng:129.1300},
  {id:'waterfront',beach:'광안리',name:'수변공원 공영주차장',address:'부산 수영구 민락수변로 95',feeText:'300원/10분',per10:300,dailyMax:8000,capacity:null,lat:35.1555,lng:129.1276},
  {id:'waterfront-kids',beach:'광안리',name:'수변어린이공원 공영주차장',address:'부산 수영구 광안해변로370번길',feeText:'300원/10분',per10:300,dailyMax:8000,capacity:null,lat:35.1563,lng:129.1250},
  {id:'songdo',beach:'송도',name:'송도해수욕장 공영주차장',address:'부산 서구 암남동 송도해수욕장 인근',feeText:'현장 요금표 확인',per10:null,dailyMax:null,capacity:null,lat:35.0767,lng:129.0176},
  {id:'dadaepo-center',beach:'다대포',name:'다대포 중앙 공영주차장',address:'부산 사하구 다대동 다대포해수욕장 인근',feeText:'200원/10분 · 1일 4,700원',per10:200,dailyMax:4700,capacity:null,lat:35.0473,lng:128.9666},
  {id:'molundae',beach:'다대포',name:'몰운대 공영주차장',address:'부산 사하구 다대동 몰운대 인근',feeText:'200원/10분 · 1일 4,700원',per10:200,dailyMax:4700,capacity:null,lat:35.0470,lng:128.9619},
  {id:'sunset-fountain',beach:'다대포',name:'다대포 꿈의 낙조분수 공영주차장',address:'부산 사하구 다대포해수욕장 인근',feeText:'현장 요금표 확인',per10:null,dailyMax:null,capacity:null,lat:35.0489,lng:128.9679},
  {id:'ilgwang',beach:'일광',name:'일광해수욕장 공영주차장',address:'부산 기장군 일광읍 일광해수욕장 인근',feeText:'현장 요금표 확인',per10:null,dailyMax:null,capacity:null,lat:35.2593,lng:129.2338},
  {id:'imrang-office',beach:'임랑',name:'임랑행정봉사실 맞은편 공영주차장',address:'부산 기장군 장안읍 임랑해안길 51 맞은편',feeText:'무료',per10:0,dailyMax:0,capacity:51,lat:35.3181,lng:129.2643},
  {id:'imrang',beach:'임랑',name:'임랑해수욕장 공영주차장',address:'부산 기장군 장안읍 임랑해수욕장 인근',feeText:'무료',per10:0,dailyMax:0,capacity:null,lat:35.3169,lng:129.2646}
];

const variableGradeLots=new Set(['haeundae-plaza','dongbaek','gwangalli']);
const operatingHours={
  'haeundae-plaza':{text:'24시간',alwaysOpen:true,note:'공개 안내 기준'},
  'dadaepo-center':{text:'24시간',alwaysOpen:true,note:'공개 안내 기준'}
};

function koreaDateParts(){
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Seoul',month:'numeric',weekday:'short'}).formatToParts(new Date());
  return {month:Number(parts.find(part=>part.type==='month').value),weekday:parts.find(part=>part.type==='weekday').value};
}

function feeSchedule(lot){
  if(variableGradeLots.has(lot.id))return {
    regular:'10~5월 평일 · 300원/10분 · 1일 최대 8,000원',
    peak:'6~9월 · 500원/10분 · 1일 최대 15,000원',
    weekend:'10~5월 주말·공휴일 · 500원/10분 · 1일 최대 15,000원'
  };
  if(lot.per10===null)return {regular:'공개 요금 없음 · 현장 확인',peak:'현장 확인',weekend:'현장 확인'};
  if(lot.per10===0)return {regular:'무료 · 현장 표지 우선',peak:'무료 · 현장 표지 우선',weekend:'무료 · 현장 표지 우선'};
  return {regular:lot.feeText,peak:'별도 차등 공개정보 없음 · 기본요금 기준',weekend:'별도 차등 공개정보 없음 · 기본요금 기준'};
}

function currentRate(lot){
  if(variableGradeLots.has(lot.id)){
    const {month,weekday}=koreaDateParts();
    const isPeak=month>=6&&month<=9;
    const isWeekend=weekday==='Sat'||weekday==='Sun';
    if(isPeak)return {per10:500,dailyMax:15000,basis:'성수기 요금',text:'500원/10분 · 1일 최대 15,000원'};
    if(isWeekend)return {per10:500,dailyMax:15000,basis:'주말 요금',text:'500원/10분 · 1일 최대 15,000원'};
    return {per10:300,dailyMax:8000,basis:'일반 평일 요금',text:'300원/10분 · 1일 최대 8,000원'};
  }
  if(lot.per10===null)return {per10:null,dailyMax:null,basis:'현장 확인',text:lot.feeText};
  if(lot.per10===0)return {per10:0,dailyMax:0,basis:'무료',text:'무료'};
  return {per10:lot.per10,dailyMax:lot.dailyMax,basis:'기본요금',text:lot.feeText};
}

function operatingStatus(lot){
  const hours=operatingHours[lot.id];
  if(hours?.alwaysOpen)return {hours:hours.text,label:'현재 영업 중',className:'open',note:hours.note};
  return {hours:'공개 운영시간 미확인',label:'현재 영업 여부 확인 필요',className:'unknown',note:'방문 전 현장 확인'};
}

let selectedBeach='전체';
let userLocation=null;
let userMarker=null;
let activeRoute=null;
let activeRouteMarkers=[];
const routeCache=new Map();
const selectedCompare=new Set();
const markers=new Map();

const map=L.map('map',{maxBounds:[[34.95,128.90],[35.37,129.31]],maxBoundsViscosity:1,minZoom:10}).setView([35.18,129.10],11);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(map);

Object.values(beaches).forEach(beach=>{
  L.circleMarker([beach.lat,beach.lng],{radius:6,color:'#fff',weight:2,fillColor:'#25a56f',fillOpacity:1}).addTo(map).bindTooltip(beach.name,{direction:'top'});
});

function won(value){return value.toLocaleString('ko-KR')+'원'}

function estimatedFee(lot,hours=Number(document.getElementById('duration')?.value||4)){
  const rate=currentRate(lot);
  if(rate.per10===null)return null;
  if(rate.per10===0)return 0;
  const fee=Math.ceil(hours*60/10)*rate.per10;
  return rate.dailyMax?Math.min(fee,rate.dailyMax):fee;
}

function popupHtml(lot,extra=''){
  const fee=estimatedFee(lot),rate=currentRate(lot),status=operatingStatus(lot);
  return `<b class="popup-title">${lot.name}</b><br>📍 ${lot.address}<br>₩ ${rate.basis}: ${rate.text}<br>🧾 ${document.getElementById('duration')?.value||4}시간 예상 ${fee===null?'계산 불가':won(fee)}<br>🕒 ${status.hours} · ${status.label}${extra}`;
}

lots.forEach((lot,index)=>{
  const marker=L.circleMarker([lot.lat,lot.lng],{radius:8,color:'#fff',weight:2,fillColor:'#e65d45',fillOpacity:1}).addTo(map).bindPopup(popupHtml(lot),{maxWidth:310});
  marker.on('click',()=>walkRoute(index,true));
  markers.set(lot.id,marker);
});

function decodePolyline(encoded,precision=6){
  let index=0,lat=0,lng=0;
  const coordinates=[],factor=10**precision;
  while(index<encoded.length){
    let result=0,shift=0,byte;
    do{byte=encoded.charCodeAt(index++)-63;result|=(byte&31)<<shift;shift+=5}while(byte>=32);
    lat+=(result&1)?~(result>>1):(result>>1);
    result=0;shift=0;
    do{byte=encoded.charCodeAt(index++)-63;result|=(byte&31)<<shift;shift+=5}while(byte>=32);
    lng+=(result&1)?~(result>>1):(result>>1);
    coordinates.push([lat/factor,lng/factor]);
  }
  return coordinates;
}

function formatRoute(summary){
  return {distance:summary.length<1?Math.round(summary.length*1000)+'m':summary.length.toFixed(1)+'km',minutes:Math.max(1,Math.round(summary.time/60))};
}

async function requestRoute(start,end,costing){
  const key=`${costing}:${start.lat.toFixed(5)},${start.lng.toFixed(5)}:${end.lat.toFixed(5)},${end.lng.toFixed(5)}`;
  if(routeCache.has(key))return routeCache.get(key);
  const request={locations:[{lat:start.lat,lon:start.lng},{lat:end.lat,lon:end.lng}],costing,units:'kilometers',language:'ko-KR'};
  const servers=['https://valhalla1.openstreetmap.de/route?json=','https://valhalla.openstreetmap.de/route?json='];
  for(const server of servers){
    try{
      const response=await fetch(server+encodeURIComponent(JSON.stringify(request)));
      if(!response.ok)continue;
      const result=await response.json();
      if(!result.trip?.summary||!result.trip?.legs?.[0]?.shape)continue;
      const route={detail:formatRoute(result.trip.summary),shape:result.trip.legs[0].shape};
      routeCache.set(key,route);
      return route;
    }catch(error){}
  }
  throw new Error('경로를 불러오지 못했습니다');
}

function clearRoute(){
  if(activeRoute){map.removeLayer(activeRoute);activeRoute=null}
  activeRouteMarkers.forEach(marker=>map.removeLayer(marker));
  activeRouteMarkers=[];
}

function drawRoute(route,color,start,end){
  clearRoute();
  activeRoute=L.polyline(decodePolyline(route.shape),{color,weight:5,opacity:.88}).addTo(map);
  activeRouteMarkers=[L.circleMarker([start.lat,start.lng],{radius:5,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(map),L.circleMarker([end.lat,end.lng],{radius:5,color:'#fff',weight:2,fillColor:color,fillOpacity:1}).addTo(map)];
  map.fitBounds(activeRoute.getBounds(),{padding:[35,35],maxZoom:16});
}

function setRouteStatus(text,isError=false){
  const el=document.getElementById('routeStatus');
  el.textContent=text;
  el.style.background=isError?'#fff0eb':'#edf7f8';
  el.style.color=isError?'#a34b37':'#315f71';
}

function setCardRoute(index,text){
  const el=document.querySelector(`[data-route-result="${index}"]`);
  if(el)el.textContent=text;
}

async function walkRoute(index,fromMarker=false){
  const lot=lots[index],beach=beaches[lot.beach],marker=markers.get(lot.id);
  setRouteStatus(`${lot.name}에서 ${beach.name}까지 실제 도보 경로를 계산 중입니다…`);
  setCardRoute(index,'도보 경로 계산 중…');
  if(fromMarker)marker.setPopupContent(popupHtml(lot,'<div class="popup-distance">⏳ 실제 도보 경로 계산 중…</div>')).openPopup();
  try{
    const route=await requestRoute({lat:lot.lat,lng:lot.lng},{lat:beach.lat,lng:beach.lng},'pedestrian');
    drawRoute(route,'#087db7',{lat:lot.lat,lng:lot.lng},{lat:beach.lat,lng:beach.lng});
    const text=`${beach.name}까지 실제 도보 ${route.detail.distance} · 약 ${route.detail.minutes}분`;
    setRouteStatus(text);
    setCardRoute(index,'🏖️ '+text);
    marker.setPopupContent(popupHtml(lot,`<div class="popup-distance">🏖️ 실제 도보 ${route.detail.distance}<br>🚶 약 ${route.detail.minutes}분</div>`)).openPopup();
  }catch(error){
    setRouteStatus('도보 경로를 불러오지 못했습니다. 인터넷 연결 후 다시 시도해 주세요.',true);
    setCardRoute(index,'도보 경로를 불러오지 못했습니다.');
  }
}

function getUserLocation(){
  if(userLocation)return Promise.resolve(userLocation);
  return new Promise((resolve,reject)=>{
    if(!navigator.geolocation){reject(new Error('위치 기능 미지원'));return}
    navigator.geolocation.getCurrentPosition(position=>{
      userLocation={lat:position.coords.latitude,lng:position.coords.longitude,accuracy:position.coords.accuracy};
      if(userMarker)map.removeLayer(userMarker);
      userMarker=L.circleMarker([userLocation.lat,userLocation.lng],{radius:8,color:'#fff',weight:3,fillColor:'#25a56f',fillOpacity:1}).addTo(map).bindPopup('내 현재 위치');
      renderLots();
      resolve(userLocation);
    },reject,{enableHighAccuracy:true,timeout:10000,maximumAge:30000});
  });
}

async function locateMe(){
  setRouteStatus('현재 위치를 확인하고 있습니다…');
  try{
    const location=await getUserLocation();
    if(location.lat>=34.95&&location.lat<=35.37&&location.lng>=128.90&&location.lng<=129.31)map.setView([location.lat,location.lng],14);
    userMarker.openPopup();
    setRouteStatus(`현재 위치를 확인했습니다. 정확도 약 ${Math.round(location.accuracy)}m. 주차장 카드에서 운전 경로를 선택하세요.`);
  }catch(error){setRouteStatus('브라우저에서 위치 권한을 허용한 뒤 다시 눌러 주세요.',true)}
}

function straightDistanceKm(start,end){
  const r=Math.PI/180;
  const a=Math.sin((end.lat-start.lat)*r/2)**2+Math.cos(start.lat*r)*Math.cos(end.lat*r)*Math.sin((end.lng-start.lng)*r/2)**2;
  return 6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
}

function closestLotIds(rows){
  const result=new Set();
  if(!rows.length)return result;
  if(userLocation){
    const closest=rows.map(item=>({...item,distance:straightDistanceKm(userLocation,{lat:item.lot.lat,lng:item.lot.lng})})).sort((a,b)=>a.distance-b.distance)[0];
    result.add(closest.lot.id);
    return result;
  }
  const closestByBeach=new Map();
  rows.forEach(item=>{
    const beach=beaches[item.lot.beach];
    const distance=straightDistanceKm({lat:item.lot.lat,lng:item.lot.lng},beach);
    const previous=closestByBeach.get(item.lot.beach);
    if(!previous||distance<previous.distance)closestByBeach.set(item.lot.beach,{id:item.lot.id,distance});
  });
  closestByBeach.forEach(item=>result.add(item.id));
  return result;
}

async function recommendParking(){
  const panel=document.getElementById('recommendation');
  panel.textContent='현재 위치와 추천 주차장을 연결할 실제 운전 경로를 계산 중입니다…';
  setRouteStatus('현재 위치를 확인하고 추천 주차장을 찾는 중입니다…');
  try{
    const start=await getUserLocation();
    const candidates=filteredLots();
    if(!candidates.length)throw new Error('현재 필터 조건에 맞는 주차장이 없습니다.');
    const recommended=candidates.map(item=>({...item,distance:straightDistanceKm(start,{lat:item.lot.lat,lng:item.lot.lng})})).sort((a,b)=>a.distance-b.distance)[0];
    const {lot,index}=recommended;
    const end={lat:lot.lat,lng:lot.lng};
    const route=await requestRoute(start,end,'auto');
    drawRoute(route,'#073e63',start,end);
    const fee=estimatedFee(lot);
    panel.innerHTML=`<strong>추천: ${lot.name}</strong><div>${lot.beach}해수욕장 주변 · 현재 조건에서 내 위치와 가장 가까운 주차장입니다.</div><div class="recommend-meta"><span>🚗 ${route.detail.distance}</span><span>약 ${route.detail.minutes}분</span><span>${document.getElementById('duration').value}시간 ${fee===null?'요금 확인 필요':won(fee)}</span></div>`;
    setRouteStatus(`내 위치에서 ${lot.name}까지 실제 운전 ${route.detail.distance} · 약 ${route.detail.minutes}분 (실시간 교통 미반영)`);
    setCardRoute(index,`🚗 추천 경로 ${route.detail.distance} · 약 ${route.detail.minutes}분 · 교통 미반영`);
    markers.get(lot.id).setPopupContent(popupHtml(lot,`<div class="popup-distance">⭐ 내 위치에서 추천<br>🚗 실제 운전 ${route.detail.distance} · 약 ${route.detail.minutes}분</div>`)).openPopup();
  }catch(error){
    panel.textContent=error.message||'추천 경로를 만들지 못했습니다. 위치 권한과 인터넷 연결을 확인해 주세요.';
    setRouteStatus(panel.textContent,true);
  }
}

async function driveRoute(index){
  const lot=lots[index];
  setRouteStatus(`${lot.name}까지 실제 운전 경로를 준비 중입니다…`);
  setCardRoute(index,'운전 경로 계산 중…');
  try{
    const start=await getUserLocation();
    const end={lat:lot.lat,lng:lot.lng};
    const route=await requestRoute(start,end,'auto');
    drawRoute(route,'#073e63',start,end);
    const text=`내 위치에서 실제 운전 ${route.detail.distance} · 약 ${route.detail.minutes}분`;
    setRouteStatus(text+' (실시간 교통 미반영)');
    setCardRoute(index,'🚗 '+text+' · 교통 미반영');
  }catch(error){
    setRouteStatus('운전 경로를 불러오지 못했습니다. 위치 권한과 인터넷 연결을 확인해 주세요.',true);
    setCardRoute(index,'운전 경로를 불러오지 못했습니다.');
  }
}

function saveParking(index){
  const lot=lots[index],saved={id:lot.id,time:new Date().toISOString()};
  localStorage.setItem('waveParkingSaved',JSON.stringify(saved));
  renderParkedBanner();
  setRouteStatus(`${lot.name}을 내 차 위치로 저장했습니다.`);
}

function clearParking(){localStorage.removeItem('waveParkingSaved');renderParkedBanner()}

async function returnToCar(){
  const saved=JSON.parse(localStorage.getItem('waveParkingSaved')||'null');
  const index=lots.findIndex(lot=>lot.id===saved?.id);
  if(index<0)return;
  const lot=lots[index];
  setRouteStatus('현재 위치에서 주차한 차까지 도보 경로를 계산 중입니다…');
  try{
    userLocation=null;
    const start=await getUserLocation(),end={lat:lot.lat,lng:lot.lng};
    const route=await requestRoute(start,end,'pedestrian');
    drawRoute(route,'#147057',start,end);
    setRouteStatus(`내 차까지 실제 도보 ${route.detail.distance} · 약 ${route.detail.minutes}분`);
  }catch(error){setRouteStatus('내 차로 돌아가는 경로를 불러오지 못했습니다.',true)}
}

function renderParkedBanner(){
  const banner=document.getElementById('parkedBanner');
  const saved=JSON.parse(localStorage.getItem('waveParkingSaved')||'null');
  const lot=lots.find(item=>item.id===saved?.id);
  if(!lot){banner.classList.add('hidden');banner.innerHTML='';return}
  const time=new Date(saved.time).toLocaleString('ko-KR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'});
  banner.innerHTML=`<div><b>🚗 ${lot.name}에 주차했어요</b><p>${lot.address} · 저장 ${time}</p></div><div class="parked-actions"><button class="return" onclick="returnToCar()">내 차로 돌아가기</button><button class="clear" onclick="clearParking()">기록 삭제</button></div>`;
  banner.classList.remove('hidden');
}

function filteredLots(){
  const search=document.getElementById('search').value.trim().toLowerCase();
  const feeFilter=document.getElementById('feeFilter').value;
  const sort=document.getElementById('sort').value;
  let rows=lots.map((lot,index)=>({lot,index})).filter(({lot})=>selectedBeach==='전체'||lot.beach===selectedBeach).filter(({lot})=>!search||`${lot.name} ${lot.address} ${lot.beach}`.toLowerCase().includes(search)).filter(({lot})=>feeFilter==='all'||(feeFilter==='free'&&lot.per10===0)||(feeFilter==='known'&&lot.per10!==null));
  if(sort==='price')rows.sort((a,b)=>(estimatedFee(a.lot)??Infinity)-(estimatedFee(b.lot)??Infinity));
  if(sort==='name')rows.sort((a,b)=>a.lot.name.localeCompare(b.lot.name,'ko'));
  if(sort==='beach')rows.sort((a,b)=>a.lot.beach.localeCompare(b.lot.beach,'ko')||a.lot.name.localeCompare(b.lot.name,'ko'));
  return rows;
}

function updateMarkerVisibility(rows){
  const visible=new Set(rows.map(({lot})=>lot.id));
  markers.forEach((marker,id)=>marker.setStyle({opacity:visible.has(id)?1:0,fillOpacity:visible.has(id)?1:0}));
}

function renderFilters(){
  const container=document.getElementById('beachFilters');
  container.innerHTML=['전체',...Object.keys(beaches)].map(name=>`<button type="button" class="${name===selectedBeach?'active':''}" onclick="selectBeach('${name}')">${name}${name==='전체'?'':'해수욕장'}</button>`).join('');
}

function selectBeach(name){selectedBeach=name;renderFilters();renderLots()}

function toggleCompare(index,checked){
  if(checked&&selectedCompare.size>=3){alert('비교는 최대 3곳까지 선택할 수 있어요.');renderLots();return}
  checked?selectedCompare.add(index):selectedCompare.delete(index);
  document.getElementById('compareButton').textContent=`선택 비교 (${selectedCompare.size})`;
  if(!selectedCompare.size)document.getElementById('comparison').classList.add('hidden');
}

function renderLots(){
  const rows=filteredLots();
  updateMarkerVisibility(rows);
  document.getElementById('resultCount').textContent=`${rows.length}곳 표시`;
  const knownFees=rows.map(({lot})=>estimatedFee(lot)).filter(value=>value!==null);
  const minFee=knownFees.length?Math.min(...knownFees):null;
  const closestIds=closestLotIds(rows);
  const closestLabel=userLocation?'내 위치에서 가장 가까움':'해변에서 가장 가까움';
  document.getElementById('parkingList').innerHTML=rows.length?rows.map(({lot,index})=>{
    const fee=estimatedFee(lot),isLowest=fee!==null&&fee===minFee,isClosest=closestIds.has(lot.id);
    const schedule=feeSchedule(lot),rate=currentRate(lot),status=operatingStatus(lot);
    return `<article class="parking-card">
      <div class="card-top"><div class="card-title"><h3>${lot.name}</h3><p>${lot.address}</p></div><span class="beach-tag">${lot.beach}</span></div>
      <div class="badges">${isClosest?`<span class="badge near">${closestLabel}</span>`:''}${isLowest?'<span class="badge fee">가장 저렴함</span>':''}<span class="badge ${status.className}">${status.label}</span><span class="badge unavailable">빈자리 실시간 미제공</span></div>
      <div class="fee-schedule"><div class="fee-schedule-title">일반·성수기·주말 요금 <span>현재: ${rate.basis}</span></div><div><span>일반 평일</span><b>${schedule.regular}</b></div><div><span>성수기</span><b>${schedule.peak}</b></div><div><span>주말·공휴일</span><b>${schedule.weekend}</b></div></div>
      <div class="metrics"><div class="metric"><span>현재 적용 요금</span><b>${rate.text}</b></div><div class="metric"><span>${document.getElementById('duration').value}시간 예상</span><b>${fee===null?'계산 불가':won(fee)}</b></div><div class="metric"><span>운영시간</span><b>${status.hours}</b></div><div class="metric"><span>현재 상태</span><b>${status.label}</b></div><div class="metric"><span>전체 주차면</span><b>${lot.capacity===null?'정보 없음':lot.capacity+'면'}</b></div><div class="metric"><span>실시간 빈자리</span><b>미제공</b></div></div>
      <div class="route-result" data-route-result="${index}">경로 버튼을 눌러 실제 거리와 시간을 확인하세요.</div>
      <div class="card-actions"><button class="card-action walk" onclick="walkRoute(${index})">해변 도보 경로</button><button class="card-action drive" onclick="driveRoute(${index})">내 위치에서 운전</button><button class="card-action save" onclick="saveParking(${index})">여기에 주차 저장</button><label class="card-action compare compare-check"><input type="checkbox" ${selectedCompare.has(index)?'checked':''} onchange="toggleCompare(${index},this.checked)"> 비교 선택</label></div>
    </article>`;
  }).join(''):'<div class="empty-state">조건에 맞는 주차장이 없습니다.</div>';
}

function showComparison(){
  const panel=document.getElementById('comparison');
  if(!selectedCompare.size){panel.classList.add('hidden');return}
  const selected=[...selectedCompare].map(index=>({lot:lots[index],index}));
  const row=(label,value)=>`<tr><th>${label}</th>${value.map(item=>`<td>${item}</td>`).join('')}</tr>`;
  panel.innerHTML=`<h3>선택한 주차장 비교</h3><table><tbody>${row('주차장',selected.map(({lot})=>lot.name))}${row('해수욕장',selected.map(({lot})=>lot.beach))}${row('일반 평일',selected.map(({lot})=>feeSchedule(lot).regular))}${row('성수기',selected.map(({lot})=>feeSchedule(lot).peak))}${row('주말·공휴일',selected.map(({lot})=>feeSchedule(lot).weekend))}${row('현재 적용',selected.map(({lot})=>`${currentRate(lot).basis} · ${currentRate(lot).text}`))}${row(`${document.getElementById('duration').value}시간 예상`,selected.map(({lot})=>{const fee=estimatedFee(lot);return fee===null?'계산 불가':won(fee)}))}${row('운영시간',selected.map(({lot})=>operatingStatus(lot).hours))}${row('현재 상태',selected.map(({lot})=>operatingStatus(lot).label))}${row('전체 주차면',selected.map(({lot})=>lot.capacity===null?'정보 없음':lot.capacity+'면'))}${row('실시간 빈자리',selected.map(()=>'미제공'))}</tbody></table>`;
  panel.classList.remove('hidden');
  panel.scrollIntoView({behavior:'smooth',block:'nearest'});
}

function refreshFees(){
  document.getElementById('durationLabel').textContent=document.getElementById('duration').value+'시간';
  renderLots();
  if(!document.getElementById('comparison').classList.contains('hidden'))showComparison();
  markers.forEach((marker,id)=>{const lot=lots.find(item=>item.id===id);marker.setPopupContent(popupHtml(lot))});
}

document.getElementById('duration').addEventListener('input',refreshFees);
document.getElementById('search').addEventListener('input',renderLots);
document.getElementById('sort').addEventListener('change',renderLots);
document.getElementById('feeFilter').addEventListener('change',renderLots);
renderFilters();
renderLots();
renderParkedBanner();
