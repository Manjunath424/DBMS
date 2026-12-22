const b=document.body;const saved=localStorage.getItem("theme");if(saved)b.dataset.theme=saved;
document.querySelectorAll(".themes button").forEach(x=>x.onclick=()=>{b.dataset.theme=x.dataset.t;localStorage.setItem("theme",x.dataset.t)});
const io=new IntersectionObserver(e=>e.forEach(i=>{if(i.isIntersecting)i.target.classList.add("show")}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(x=>io.observe(x));
document.getElementById("q").oninput=e=>{const v=e.target.value.toLowerCase();document.querySelectorAll(".card").forEach(c=>c.style.display=c.dataset.text.includes(v)?"":"none")};
onscroll=()=>{document.getElementById("bar").style.width=100*scrollY/(document.body.scrollHeight-innerHeight)+"%"};
