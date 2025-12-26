function book(){
const s=document.getElementById('service').value;
const t=document.getElementById('time').value;
const r=document.getElementById('result');
if(s&&t){r.innerHTML=`✅ <b>${s}</b><br>Час: <b>${t}</b>`;r.style.color='green';}
else{r.innerText='❌ Оберіть послугу та час';r.style.color='red';}}