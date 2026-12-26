
const pages=[...document.querySelectorAll('section')],m=document.querySelector('main');const ids=pages.map((p,j)=>{
 const h=p.querySelector('h1');
 if(h)p.insertBefore(h,p.querySelector('.body'));
 p.querySelector('footer span').textContent=(j+1)+' / '+pages.length;
 return p.dataset.key || 'slide-'+(j+1);
});
function current(){const h=location.hash.slice(1);return /^\d+$/.test(h)?Number(h)-1:Math.max(0,ids.indexOf(h))}
let i=0;
const el=id=>document.getElementById(id), frame=el('frame'), mobile=matchMedia('(max-width:800px)');
const groups=[];
pages.forEach((p,j)=>{if(!j||p.dataset.group!==pages[j-1].dataset.group)groups.push([p.dataset.group,j])});
const links=[];
groups.forEach(([name,start],g)=>{
 const box=document.createElement('details');
 box.innerHTML='<summary><span>'+String(g).padStart(2,'0')+'</span>'+name+'</summary>';
 el('contents').append(box);
 for(let j=start;j<(groups[g+1]?.[1]??pages.length);j++){
 const link=document.createElement('a');links.push(link);link.href='#'+ids[j];link.textContent=pages[j].querySelector('h1').textContent;
 link.onclick=e=>{e.preventDefault();show(j);if(mobile.matches)collapse(true)};box.append(link)}
});
function show(k){
 pages[i].className=''; links[i].removeAttribute('aria-current');links[i].parentElement.classList.remove('active');
 i=Math.max(0,Math.min(pages.length-1,k));pages[i].className='on';
 const l=links[i];l.setAttribute('aria-current','page');l.parentElement.open=true;l.parentElement.classList.add('active');
 el('title').textContent=l.textContent;el('count').textContent=(i+1)+' / '+pages.length;el('prev').disabled=i===0;el('next').disabled=i===pages.length-1;
 l.scrollIntoView({block:'nearest'});
 if(current()!==i||!location.hash)location.hash=ids[i]
}
function fit(){let w=frame.clientWidth,h=frame.clientHeight,f=Math.min(w/1440,h/810);m.style.transform='scale('+f+')';m.style.left=(w-1440*f)/2+'px';m.style.top=(h-810*f)/2+'px'}
function collapse(flag){document.body.classList.toggle('hide',flag);el('menu').setAttribute('aria-expanded',String(!flag));fit();if(!flag)links[i].scrollIntoView({block:'nearest'})}
el('menu').onclick=()=>collapse(!document.body.classList.contains('hide'));
el('prev').onclick=()=>show(i-1);el('next').onclick=()=>show(i+1);
el('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():frame.requestFullscreen();
new ResizeObserver(fit).observe(frame);mobile.onchange=()=>collapse(mobile.matches);
onhashchange=()=>show(current());show(current());collapse(mobile.matches);
let x,y;
frame.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
frame.addEventListener('touchend',e=>{let t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-y))show(i+(dx<0?1:-1))},{passive:true});
onkeydown=e=>{let k=e.key.toLowerCase();if(k=='f')el('full').click();if(k=='escape')collapse(true);if(k==' '&&e.target.closest('button,summary'))return;if(['arrowright','pagedown',' '].includes(k)){e.preventDefault();show(i+1)}if(['arrowleft','pageup'].includes(k))show(i-1);if(k=='home')show(0);if(k=='end')show(pages.length-1)}
