const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('tr-TR')+' TL';
$('year').textContent=new Date().getFullYear();
const categories=['Web Tasarım','E-Ticaret','Bakım ve Destek'];
const plans=[
 [
 ['Ekonomik',1500,'Hazır şablon • Tek sayfa • Mobil uyum • İşletme bilgileri • WhatsApp ve arama • 1 revizyon • Domain ve hosting hariç'],
 ['Başlangıç',2500,'İşletmeye özel tek sayfa • Mobil uyum • Hizmet tanıtımları • Google Maps • WhatsApp ve arama • 2 revizyon'],
 ['Profesyonel',3500,'Gelişmiş tek sayfa • Hizmetler ve referanslar • Fotoğraf galerisi • Animasyonlar • Google Maps • 2 revizyon'],
 ['Kurumsal',5000,'5 sayfaya kadar • Markaya özel tasarım • Temel SEO • İletişim formu • Sosyal medya entegrasyonu • 3 revizyon'],
 ['Ürün Kataloğu',6000,'Ürün kategorileri • 20 ürüne kadar giriş • Ürün detayları • WhatsApp ile sipariş • Sepet sistemi • 3 revizyon']
 ],
 [
 ['Başlangıç',7000,'3 sayfaya kadar • 2 eklenti kurulumu'],
 ['Profesyonel',10000,'4–6 sayfa'],
 ['Gelişmiş',15000,'7 ve üzeri sayfa'],
 ['Premium',null,'Özel entegrasyonlar ve yüksek trafik']
 ],
 [
 ['Haftalık',500,'1 kontrol'],['Aylık',1750,'4 kontrol'],['3 aylık',4500,'12 kontrol'],
 ['6 aylık',8000,'Haftalık kontrol'],['Yıllık',14000,'Haftalık kontrol'],
 ['E-ticaret bakımı',null,'Mağazanın iş yüküne göre']
 ]
];
const extras=[
 ['Basit dijital tasarım',1000],['Ek sayfa',750,true],['Ek revizyon',350,true],
 ['Ek eklenti kurulumu',500,true],['10 ek ürün girişi',500,true],['Logo tasarımı',1500],
 ['İkinci dil desteği',2000],['Mevcut site yenileme',null]
];
let tab=0, site=null, care=null;
const price=n=>n===null?'Özel teklif':money(n);
$('categories').innerHTML=categories.map(name=>`<button>${name}</button>`).join('');
[...$('categories').children].forEach((button,i)=>button.onclick=()=>{tab=i;render()});
$('extras').innerHTML=extras.map(([label,n,multi],i)=>`
<label><input type="checkbox" id="x${i}">${label}
<b>${price(n)}${i===6?'+':''}</b>
${multi?`<select disabled id="q${i}" aria-label="${label} adedi">${Array.from({length:20},(_,j)=>'<option>'+(j+1)+'</option>').join('')}</select>`:''}</label>`).join('');
$('extras').onchange=update;
function render(){
 [...$('categories').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===tab));
 $('plans').innerHTML=plans[tab].map(([name,n,desc],i)=>`
 <button aria-pressed="false">${tab===0&&i===2?'<i>Önerilen Paket</i>':''}
 <b>${name}</b><strong>${price(n)}${tab===1&&n?'+':''}</strong>
 <span>${desc.replaceAll(' • ','\n')}</span><small></small></button>`).join('');
 [...$('plans').children].forEach((b,i)=>b.onclick=()=>{
  const plan=plans[tab][i];
  if(tab===2) care=care===plan?null:plan;
  else {
   site=site===plan?null:plan;
   if(plans[1].includes(site)&&care?.[1])care=plans[2][5];
   if(plans[0].includes(site)&&care===plans[2][5])care=null;
  }
  update();
 });
 $('scope').textContent=[
 'Mobil uyumlu paketlerimizden birini seçin. Bakım hizmetini ayrıca ekleyebilirsiniz.',
 'Fiyatlar başlangıç tutarlarıdır. Aynı şablonu kullanan ürünler ayrı sayfa sayılmaz. Özel entegrasyonlar ayrıca fiyatlandırılır.',
 'Bakım peşin ödenir. Standart paketlerde her 7 günde bir planlı kontrol yapılır. E-ticaret bakımı için özel teklif alın.'
 ][tab];
 update();
}
function update(){
 const shop=plans[1].includes(site);
 [...$('plans').children].forEach((b,i)=>{
  const active=plans[tab][i]===(tab===2?care:site);
  b.setAttribute('aria-pressed',active);
  b.disabled=tab===2&&!!site&&(shop?i!==5:i===5);
  b.querySelector('small').textContent=b.disabled?'Bu site için uygun değil':active?'✓ Seçildi · Kaldır':'Paketi seç →';
 });
 let sum=0,custom=false,minimum=false;
 const lines=[],terms=[];
 function add(label,n,start=false){
  if(n===null)custom=true;
  else {sum+=n; minimum ||= start}
  lines.push(label+' — '+price(n)+(start&&n?'+':''));
 }
 if(site){
  add(categories[shop?1:0]+' / '+site[0],site[1],shop);
  lines.push(site[2]);
  if(site!==plans[0][0])terms.push($('gift').innerText);
 }
 if(care){add('Bakım / '+care[0]+' ('+care[2]+')',care[1]);terms.push('Bakım peşin ödenir.')}
 extras.forEach(([label,n,multi],i)=>{
  const checked=$('x'+i).checked;
  if(multi)$('q'+i).disabled=!checked;
  if(!checked)return;
  const qty=multi?Number($('q'+i).value):1;
  add((multi?qty+' × ':'')+label,n===null?null:n*qty,i===6);
 });
 const total=sum?(minimum?'Başlangıç tutarı ':'')+money(sum)+(custom?' + özel teklif':''):custom?'Özel teklif':'0 TL';
 $('detail').textContent=lines.join('\n')||'Henüz seçim yapmadınız.';
 $('total').textContent=total;
 $('terms').textContent=terms.join('\n')+(custom?' Özel teklif kalemleri ayrıca hesaplanır.':'');
 $('copystatus').textContent='';
 const message=['Merhaba, ZALTA Digital üzerinden teklif almak istiyorum.',...lines,total,$('terms').textContent].join('\n');
 $('sendquote').href='https://wa.me/905520026914?text='+encodeURIComponent(message);
 $('copy').disabled=!lines.length;
 $('copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(message);$('copystatus').textContent='Teklif kopyalandı.'}
  catch{$('copystatus').textContent=message}
 };
}
$('clear').onclick=()=>{
 site=care=null;
 $('extras').querySelectorAll('input').forEach(x=>x.checked=false);
 $('extras').querySelectorAll('select').forEach(x=>x.selectedIndex=0);
 update();
};
render();
