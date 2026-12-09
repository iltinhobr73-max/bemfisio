const c=window.CLINICA;
for(const [key,value] of Object.entries(c.cores))document.documentElement.style.setProperty('--'+key,value);
document.title=c.nome+' | '+c.subtitulo;
document.querySelectorAll('[data-text]').forEach(e=>e.textContent=c[e.dataset.text]||'');document.querySelectorAll('[data-photo]').forEach(e=>e.src=c.fotos[e.dataset.photo]);
if(c.logo){const img=document.createElement('img');img.src=c.logo;img.alt=c.nome;document.querySelector('.symbol').replaceWith(img)}
for(const s of c.especialidades){const el=document.createElement('article');el.className='service';for(const [tag,txt] of [['span',s.icone],['h3',s.nome],['p',s.texto]]){const n=document.createElement(tag);n.textContent=txt;el.append(n)}document.querySelector('#cards').append(el)}
const modal=document.querySelector('#modal');document.querySelectorAll('.demo').forEach(b=>b.addEventListener('click',()=>{if(c.demonstracao){const d=document.querySelector('#drawer');if(d.open)d.close();modal.showModal();}else if(c.whatsapp)window.open('https://wa.me/'+c.whatsapp,'_blank','noopener,noreferrer')}));document.querySelectorAll('.close,.close-bottom').forEach(b=>b.addEventListener('click',()=>modal.close()));modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});const menu=document.querySelector('.menu'),drawer=document.querySelector('#drawer');
menu.addEventListener('click',()=>{if(!drawer.open){drawer.showModal();menu.setAttribute('aria-expanded','true');document.body.classList.add('drawer-open')}});
drawer.querySelector('.drawer-close').addEventListener('click',()=>drawer.close());
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.close()));
drawer.addEventListener('click',e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}});
drawer.addEventListener('close',()=>{menu.setAttribute('aria-expanded','false');document.body.classList.remove('drawer-open')});
matchMedia('(min-width:761px)').addEventListener('change',e=>{if(e.matches&&drawer.open)drawer.close()});
if(c.instagram){const a=document.querySelector('#insta');a.href=c.instagram;a.hidden=false;a.target='_blank';a.rel='noopener noreferrer'}