(()=>{"use strict";
const root=document.documentElement,theme=document.querySelector("[data-theme-toggle]");
function currentTheme(){try{return localStorage.getItem("ajun-theme")||"light"}catch{return "light"}}
function setTheme(value){root.dataset.theme=value;if(theme){theme.textContent=value==="dark"?"☀":"☾";theme.setAttribute("aria-label",value==="dark"?"Switch to light mode":"Switch to dark mode");theme.setAttribute("aria-pressed",String(value==="dark"))}}
setTheme(currentTheme());theme?.addEventListener("click",()=>{const next=root.dataset.theme==="dark"?"light":"dark";setTheme(next);try{localStorage.setItem("ajun-theme",next)}catch{}});
const menu=document.querySelector(".menu-button"),nav=document.querySelector(".navigation");
function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false")}
menu?.addEventListener("click",()=>{const open=nav?.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
const filters=[...document.querySelectorAll("[data-filter]")],cards=[...document.querySelectorAll("[data-category]")],count=document.getElementById("project-count");
function filter(category){filters.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.filter===category)));let n=0;cards.forEach(card=>{card.hidden=category!=="all"&&!card.dataset.category.split(" ").includes(category);if(!card.hidden)n++});if(count)count.textContent=n+(n===1?" project":" projects")}
filters.forEach(b=>b.addEventListener("click",()=>filter(b.dataset.filter)));
const dcir=[...document.querySelectorAll("[data-dcir]")],result=document.querySelector("#dcir-result");
function calculateDCIR(){if(!result)return;const [voltage,current]=dcir.map(el=>el.valueAsNumber);if(dcir.some(el=>!Number.isFinite(el.valueAsNumber)||!el.checkValidity())||current<=0){result.textContent="Enter valid values";return}result.textContent=(voltage/current).toLocaleString("en-IN",{maximumFractionDigits:3})+" mΩ"}
dcir.forEach(el=>el.addEventListener("input",calculateDCIR));calculateDCIR();
const can=document.querySelector("#can-id"),canout=document.querySelector("#can-result");
function decodeCAN(){if(!can||!canout)return;const raw=can.value.trim().replace(/^0x/i,"");if(!/^[0-9a-f]{1,8}$/i.test(raw)){canout.textContent="Invalid hex ID";return}const n=parseInt(raw,16);if(n>0x1fffffff){canout.textContent="Out of range";return}canout.textContent=n+" · "+(n<=0x7ff?"11-bit compatible":"29-bit extended")}
can?.addEventListener("input",decodeCAN);decodeCAN();
const lightbox=document.querySelector("#lightbox"),large=lightbox?.querySelector("img"),close=lightbox?.querySelector("button");
let opener=null;document.querySelectorAll("[data-zoom]").forEach(b=>b.addEventListener("click",()=>{if(!lightbox||!large)return;opener=b;const im=b.querySelector("img");large.src=im.src;large.alt=im.alt;lightbox.showModal()}));
close?.addEventListener("click",()=>lightbox.close());lightbox?.addEventListener("click",e=>{if(e.target===lightbox)lightbox.close()});lightbox?.addEventListener("close",()=>{if(large)large.removeAttribute("src");opener?.focus()});
const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
})();
