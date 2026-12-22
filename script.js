let cur=0;const L=document.getElementById('list'),S=document.getElementById('s'),T=document.getElementById('tabs');
DATA.mods.forEach((m,i)=>{const b=document.createElement('button');b.textContent=m.split('–')[0].trim();b.onclick=()=>{cur=i;render()};T.appendChild(b)});
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function render(){const q=S.value.toLowerCase();[...T.children].forEach((b,i)=>b.classList.toggle('on',i==cur));L.innerHTML='';let n=0;
DATA.q.forEach(([m,no,t,ls])=>{if(m!=cur)return;if(q&&!(t+ls.join(' ')).toLowerCase().includes(q))return;n++;
const c=document.createElement('div');c.className='card'+(q?' open':'');
c.innerHTML=`<h3><b>Q${no}</b>${esc(t)}</h3><div class="body">`+ls.map(l=>l.startsWith('SQL:')?`<pre>${esc(l.slice(4))}</pre>`:`<p>${esc(l)}</p>`).join('')+'</div>';
c.firstChild.onclick=()=>c.classList.toggle('open');L.appendChild(c)});
document.getElementById('cnt').textContent=n+' questions'}
S.oninput=render;document.getElementById('ex').onclick=()=>document.querySelectorAll('.card').forEach(c=>c.classList.add('open'));document.getElementById('co').onclick=()=>document.querySelectorAll('.card').forEach(c=>c.classList.remove('open'));render();