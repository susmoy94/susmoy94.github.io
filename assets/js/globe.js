// Research journey globe (CesiumJS). Loads Cesium only when the section scrolls into view.
(function(){
const box=document.getElementById('journeyGlobe');if(!box)return;
const CESIUM='https://cdn.jsdelivr.net/npm/cesium@1.120.0/Build/Cesium/';
const places=[
{"name": "Glasgow", "kind": "work", "lon": -4.2518, "lat": 55.8642, "events": [{"when": "2024-present", "note": "Research Associate, University of Glasgow"}, {"when": "Jun 2025", "note": "Talk: Formal Analysis of Resilience in Transport Systems with Bigraphs"}]},
{"name": "Bhopal", "kind": "study", "lon": 77.4126, "lat": 23.2599, "events": [{"when": "2018-2024", "note": "PhD in Computer Science, IISER Bhopal"}, {"when": "2020-2024", "note": "Seminars, EECS Research Symposium (Best Oral Presentation), Engineers' Day poster (Best Poster) and PhD thesis defence"}]},
{"name": "Kolkata", "kind": "study", "lon": 88.3639, "lat": 22.5726, "events": [{"when": "2017-2018", "note": "Research experience, Indian Statistical Institute"}, {"when": "2012-2017", "note": "BSc and MSc in Mathematics, Jadavpur University"}]},
{"name": "Sri City", "kind": "talk", "lon": 79.9864, "lat": 13.553, "events": [{"when": "Sep 2024", "note": "Talks at KREA University: Model Checking Meets Probability and Time; The Beauty of the Pigeonhole Principle"}]},
{"name": "Oslo", "kind": "talk", "lon": 10.7522, "lat": 59.9139, "events": [{"when": "Nov 2022", "note": "FACS 2022: Embeddings Between State and Action Based Probabilistic Logics (Best Paper Award)"}]},
{"name": "Lisbon", "kind": "talk", "lon": -9.1393, "lat": 38.7223, "events": [{"when": "Jun 2023", "note": "FORTE 2023: On the Use of Model and Logical Embeddings for Model Checking of Probabilistic Systems"}]},
{"name": "Eindhoven", "kind": "talk", "lon": 5.4697, "lat": 51.4416, "events": [{"when": "Nov 2023", "note": "DataMod 2023: Analysis of Social Group Interactions in Courtrooms using Markov Reward Models"}]},
{"name": "Ávila", "kind": "talk", "lon": -4.6812, "lat": 40.6566, "events": [{"when": "Apr 2024", "note": "SAC 2024: A Formal Framework of Model and Logical Embeddings for Verification of Stochastic Systems"}]},
{"name": "Aachen", "kind": "talk", "lon": 6.0839, "lat": 50.7753, "events": [{"when": "Oct 2024", "note": "Process Mining Meets Probabilistic Model Checking via Model and Logical Embeddings"}]},
{"name": "Stockholm", "kind": "talk", "lon": 18.0686, "lat": 59.3293, "events": [{"when": "Sep 2025", "note": "SRToITS at SAFECOMP 2025, KTH: Formal Analysis of Resilience in Transport Systems with Bigraphs"}]},
{"name": "Pisa", "kind": "talk", "lon": 10.4017, "lat": 43.7228, "events": [{"when": "Nov 2025", "note": "RSSRail 2025: Modelling Railway Networks with Bigraphs: Electrification, Failures, and Optimisation"}]},
{"name": "London", "kind": "talk", "lon": -0.1276, "lat": 51.5072, "events": [{"when": "Dec 2025", "note": "Bentley Systems: Verifiable Digital Twins: The Future of Safety-Critical Digital Twins"}]},
{"name": "East Midlands", "kind": "talk", "lon": -1.3281, "lat": 52.8311, "events": [{"when": "Apr 2026", "note": "DHL, East Midlands Airport: The Curious Case of Fast Last-Mile Deliveries"}]},
{"name": "Delhi", "kind": "visit", "lon": 77.209, "lat": 28.6139, "events": []},
{"name": "Mumbai", "kind": "visit", "lon": 72.8777, "lat": 19.076, "events": []},
{"name": "Bangalore", "kind": "visit", "lon": 77.5946, "lat": 12.9716, "events": []},
{"name": "Chennai", "below": true, "kind": "visit", "lon": 80.2707, "lat": 13.0827, "events": []},
{"name": "Paris", "kind": "visit", "lon": 2.3522, "lat": 48.8566, "events": []},
{"name": "Nice", "kind": "visit", "lon": 7.262, "lat": 43.7102, "events": []},
{"name": "Amsterdam", "kind": "visit", "lon": 4.9041, "lat": 52.3676, "events": []},
{"name": "Madrid", "kind": "visit", "lon": -3.7038, "lat": 40.4168, "events": []},
{"name": "Newcastle", "kind": "visit", "lon": -1.6178, "lat": 54.9783, "events": []},
{"name": "Birmingham", "kind": "visit", "lon": -1.8904, "lat": 52.4862, "events": []},
{"name": "Cranfield", "kind": "visit", "lon": -0.6306, "lat": 52.0686, "events": []}];
const colours={work:'#66e3ff',study:'#8dffbf',talk:'#ffd166',visit:'#d1a3ff'};
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function load(){
window.CESIUM_BASE_URL=CESIUM;
const css=document.createElement('link');css.rel='stylesheet';css.href=CESIUM+'Widgets/widgets.css';document.head.appendChild(css);
const s=document.createElement('script');s.src=CESIUM+'Cesium.js';s.onload=init;s.onerror=()=>{box.textContent='The globe could not be loaded.'};document.head.appendChild(s);}
function init(){
const C=window.Cesium;
const base=new C.ImageryLayer(new C.OpenStreetMapImageryProvider({url:'https://tile.openstreetmap.org/',maximumLevel:18}),{brightness:.55,contrast:1.1,saturation:.35,gamma:.9});
const v=new C.Viewer(box,{baseLayer:base,baseLayerPicker:false,geocoder:false,homeButton:false,sceneModePicker:false,navigationHelpButton:false,animation:false,timeline:false,fullscreenButton:false,infoBox:true,selectionIndicator:false});
v.scene.globe.baseColor=C.Color.fromCssColorString('#07111f');
v.scene.backgroundColor=C.Color.fromCssColorString('#07111f');
v.scene.screenSpaceCameraController.enableZoom=true;
const glasgow=places[0];
places.forEach(p=>{
const col=C.Color.fromCssColorString(colours[p.kind]);
v.entities.add({name:p.name,position:C.Cartesian3.fromDegrees(p.lon,p.lat),
point:{pixelSize:p.kind==='visit'?7:p.kind==='talk'?9:12,color:col,outlineColor:C.Color.BLACK,outlineWidth:1},
label:{text:p.name,font:'11px Inter, sans-serif',fillColor:C.Color.WHITE,showBackground:true,backgroundColor:C.Color.fromCssColorString('#07111f').withAlpha(.75),pixelOffset:new C.Cartesian2(0,p.below?18:-18),distanceDisplayCondition:new C.DistanceDisplayCondition(0,p.kind==='visit'?5.5e6:9e6)},
description:p.events.length?p.events.map(e=>`<p><strong>${esc(e.when)}</strong><br>${esc(e.note)}</p>`).join(''):'<p>Visited</p>'});
if(p.kind==='talk')v.entities.add({polyline:{positions:C.Cartesian3.fromDegreesArrayHeights([glasgow.lon,glasgow.lat,0,(glasgow.lon+p.lon)/2,(glasgow.lat+p.lat)/2,300000,p.lon,p.lat,0]),width:2,material:new C.PolylineGlowMaterialProperty({glowPower:.25,color:col.withAlpha(.8)})}});});
v.camera.setView({destination:C.Cartesian3.fromDegrees(25,42,1.4e7)});
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let spin=!reduce;v.screenSpaceEventHandler.setInputAction(()=>{spin=false},C.ScreenSpaceEventType.LEFT_DOWN);
v.clock.onTick.addEventListener(()=>{if(spin)v.scene.camera.rotate(C.Cartesian3.UNIT_Z,-0.0006)});
document.querySelectorAll('[data-fly]').forEach(b=>b.addEventListener('click',()=>{spin=false;const [lon,lat,h]=b.dataset.fly.split(',').map(Number);v.camera.flyTo({destination:C.Cartesian3.fromDegrees(lon,lat,h),duration:reduce?0:2})}));}
const o=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){o.disconnect();load()}},{rootMargin:'300px'});o.observe(box);
})();
