const $=s=>document.querySelector(s);
document.querySelectorAll('.year').forEach(n=>n.textContent=new Date().getFullYear());
window.addEventListener('load',()=>setTimeout(()=>$('#preloader')?.classList.add('done'),650));
const menu=$('#mobileMenu'),nav=document.querySelector('.desktop-nav');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.service-row,.process-grid article,.gallery-grid figure,.studio-image,.studio-copy,.section-head,.manifesto-grid,.faq-list details').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
const photos=$('#photos');photos?.addEventListener('change',()=>{if(photos.files.length>5){alert('Escolha no máximo 5 fotos.');photos.value='';}$('#fileName').textContent=photos.files.length?`${photos.files.length} FOTO(S) SELECIONADA(S) — ANEXE NO WHATSAPP`:'＋ ADICIONAR FOTOS — ATÉ 5'});
$('#quoteForm')?.addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const required=['nome','telefone','veiculo','servico','descricao'];if(required.some(k=>!String(f.get(k)||'').trim())){$('#formStatus').textContent='Confira os campos obrigatórios.';return;}const msg=['Olá! Vim pelo site da LM AutoCar e gostaria de solicitar um orçamento.','',`Nome: ${f.get('nome')}`,`WhatsApp: ${f.get('telefone')}`,`Veículo: ${f.get('veiculo')}`,`Modelo / ano: ${f.get('modelo')||'Não informado'}`,`Serviço: ${f.get('servico')}`,`Descrição: ${f.get('descricao')}`,`Fotos selecionadas: ${photos?.files.length||0} (vou anexar na conversa)`].join('\n');$('#formStatus').textContent='Abrindo o WhatsApp...';window.open('https://wa.me/5511962670452?text='+encodeURIComponent(msg),'_blank','noopener,noreferrer')});
let map,marker;
const center=[-46.6333,-23.5505];
function initMap(){
 if(!window.maplibregl||!$('#cityMap')){const box=$('#cityMap');if(box)box.innerHTML='<div style="padding:30px;color:white">Não foi possível carregar o mapa. Verifique sua conexão.</div>';return;}
 map=new maplibregl.Map({container:'cityMap',style:'https://tiles.openfreemap.org/styles/liberty',center,zoom:14.1,pitch:62,bearing:-22,antialias:true,attributionControl:true});
 map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),'bottom-right');
 map.on('load',()=>{
  const layers=map.getStyle().layers||[];
  const labelLayer=layers.find(l=>l.type==='symbol'&&l.layout&&l.layout['text-field']);
  const firstSymbol=labelLayer?.id;
  try{map.addLayer({id:'lm-3d-buildings',source:'openmaptiles','source-layer':'building',type:'fill-extrusion',minzoom:13,paint:{'fill-extrusion-color':['interpolate',['linear'],['coalesce',['get','render_height'],0],0,'#777777',30,'#aaa9a5',100,'#dedbd4'],'fill-extrusion-height':['interpolate',['linear'],['zoom'],13,0,['coalesce',['get','render_height'],0]],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.82}},firstSymbol);}catch(err){console.warn('Camada 3D padrão do mapa será usada.',err)}
  const el=document.createElement('div');el.className='lm-marker';el.title='Ponto demonstrativo — endereço da loja a confirmar';
  marker=new maplibregl.Marker({element:el,anchor:'center'}).setLngLat(center).setPopup(new maplibregl.Popup({offset:22}).setHTML('<strong>LM AUTOCAR</strong><br><small>Ponto demonstrativo — endereço real ainda não informado.</small>')).addTo(map);
  setTimeout(()=>map.resize(),300);
 });
}
initMap();
$('#tiltMap')?.addEventListener('click',()=>{if(!map)return;const tilted=map.getPitch()<40;map.easeTo({pitch:tilted?63:25,bearing:tilted?-22:0,duration:1300})});
$('#resetMap')?.addEventListener('click',()=>map?.flyTo({center,zoom:14.1,pitch:62,bearing:-22,duration:1600}));
window.addEventListener('resize',()=>map?.resize());
